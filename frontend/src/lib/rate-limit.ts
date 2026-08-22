/**
 * In-memory fixed-window rate limiter for the public API routes.
 *
 * Dependency-free and in-process: the app runs as a single persistent Node process
 * on Hostinger, so a Map is a correct store rather than a shortcut. Two consequences
 * before relying on it - a restart clears every counter, and running more than one
 * process gives each its own budget. Redis is the upgrade path.
 *
 * Not usable from the proxy, which runs in a separate runtime with its own memory.
 */

type Bucket = { count: number; resetAt: number };

// Same globalThis trick as mongodb.ts: dev hot reload re-evaluates this module on
// every edit, and a module-level Map would reset the counters each time.
const globalForRateLimit = globalThis as typeof globalThis & {
  rateLimitBuckets?: Map<string, Bucket>;
};

const buckets = globalForRateLimit.rateLimitBuckets ?? new Map<string, Bucket>();
globalForRateLimit.rateLimitBuckets = buckets;

// A limiter that grows without bound is itself a memory-exhaustion bug, and address
// rotation is exactly the traffic that would cause it.
const MAX_BUCKETS = 10_000;

function sweep(now: number) {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
  // Still oversized after dropping expired buckets means adversarial traffic, so
  // drop everything: some limits reset early, which beats an OOM.
  if (buckets.size > MAX_BUCKETS) buckets.clear();
}

export type RateLimitResult = {
  ok: boolean;
  /** Seconds until the window resets. Send as the `Retry-After` header on a 429. */
  retryAfter: number;
};

/** Count one hit against `key`; call once per request, before any real work. */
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
 * Cleared after a *successful* login, so an admin who mistypes a few times and then
 * gets it right is not left one attempt from lockout.
 */
export function resetRateLimit(key: string) {
  buckets.delete(key);
}

/**
 * Best-effort client address for keying limits.
 *
 * Proxies APPEND to `x-forwarded-for`, so the last entry is what the trusted proxy
 * saw and everything before it is client-supplied - free rate-bucket material. Hence
 * last, never first. Still best-effort, which is why every limit keyed on it is
 * paired with a key the caller cannot rotate (the login email, the route ceiling).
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
