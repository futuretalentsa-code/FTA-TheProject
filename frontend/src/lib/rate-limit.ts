/**
 * In-memory fixed-window rate limiter for the public API routes.
 *
 * Deliberately dependency-free and in-process: the app runs as a single
 * persistent Node process in Hostinger's Node.js App Manager, so a Map is a
 * correct store, not a shortcut. Two consequences to know before relying on it:
 * a restart clears every counter, and if the app is ever scaled to more than one
 * process each gets its own counters (an attacker would get N times the budget).
 * Moving to Redis/Atlas-backed counters is the upgrade path if that day comes.
 *
 * Not for the proxy: this counts per route handler, and the Edge proxy runs in a
 * separate runtime whose memory it does not share.
 */

type Bucket = { count: number; resetAt: number };

// Same globalThis trick as src/lib/mongodb.ts: Next's dev hot reload re-evaluates
// this module on every edit, and a module-level Map would reset the counters each
// time — making the limiter untestable in development.
const globalForRateLimit = globalThis as typeof globalThis & {
  rateLimitBuckets?: Map<string, Bucket>;
};

const buckets = globalForRateLimit.rateLimitBuckets ?? new Map<string, Bucket>();
globalForRateLimit.rateLimitBuckets = buckets;

// A limiter that grows without bound is itself a memory-exhaustion bug, and an
// attacker rotating source addresses is exactly the traffic that would do it.
// Expired buckets are swept whenever the map crosses this size.
const MAX_BUCKETS = 10_000;

function sweep(now: number) {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
  // Still oversized after dropping the expired ones — the traffic is adversarial,
  // so drop everything rather than let the map keep growing. Worst case some
  // in-flight limits reset early; that beats an OOM.
  if (buckets.size > MAX_BUCKETS) buckets.clear();
}

export type RateLimitResult = {
  ok: boolean;
  /** Seconds until the window resets. Send as the `Retry-After` header on a 429. */
  retryAfter: number;
};

/**
 * Count one hit against `key` and report whether it is still under `limit`
 * within `windowMs`. Call it once per request, before doing any real work.
 */
export function rateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();

  if (buckets.size > MAX_BUCKETS) sweep(now);

  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, retryAfter: 0 };
  }

  existing.count += 1;
  const retryAfter = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
  return { ok: existing.count <= limit, retryAfter };
}

/**
 * Forget a key's counter. Used after a *successful* login so an admin who
 * fat-fingers their password four times and then gets it right is not left
 * one attempt from being locked out of their own dashboard.
 */
export function resetRateLimit(key: string) {
  buckets.delete(key);
}

/**
 * Best-effort client address for keying limits.
 *
 * Behind Hostinger's reverse proxy the socket address is the proxy's, so the
 * client only appears in `x-forwarded-for`. Proxies APPEND to that header, so
 * the last entry is the address the trusted proxy actually saw — every entry
 * before it is client-supplied and can be rotated freely to mint fresh rate
 * buckets. Hence: last entry, never the first. Still best-effort (a caller not
 * behind the proxy controls the whole header), which is why limits keyed on it
 * are paired with a key the caller cannot rotate — the submitted email on
 * login, the per-route global ceiling on the public write endpoints.
 */
export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded.split(",");
    const last = parts[parts.length - 1]?.trim();
    if (last) return last;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/** Standard 429 with the header clients and crawlers actually honour. */
export function tooManyRequests(message: string, retryAfter: number) {
  return Response.json(
    { error: message },
    { status: 429, headers: { "Retry-After": String(retryAfter) } },
  );
}
