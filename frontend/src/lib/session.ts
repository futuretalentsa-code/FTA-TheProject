import { SignJWT, jwtVerify, type JWTPayload } from "jose";

// Edge-safe: this module must NOT import next/headers or any Node-only API, so
// it can be used from proxy.ts (which runs on the Edge runtime) and route
// handlers alike. jose uses Web Crypto, which works in both.

// Fail loudly at import time, exactly as src/lib/mongodb.ts does for MONGODB_URI.
// Without this, a missing JWT_SECRET does not error: TextEncoder().encode(undefined)
// quietly yields the bytes of the string "undefined", every token gets signed with
// that as the HS256 key, and anyone who guesses it can forge an admin session. The
// 32-character floor exists because HS256's security is bounded by key length — a
// short human-chosen secret is brute-forceable offline from a single captured token.
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not configured — check frontend/.env.local (or the host's env panel)");
}

if (JWT_SECRET.length < 32) {
  throw new Error(
    "JWT_SECRET is too short (needs 32+ characters). Generate one with:\n" +
      `  node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`,
  );
}

const secret = new TextEncoder().encode(JWT_SECRET);

// `__Host-` in production: the browser then refuses the cookie unless it is
// Secure, Path=/, has no Domain attribute and arrives over HTTPS from this very
// host — which kills cookie planting from a subdomain or a MITM'd plain-HTTP
// response. Those attributes are exactly what sessionCookieOptions() sets in
// production. Not in development: the prefix rules reject the cookie outright
// on plain-HTTP localhost with `secure: false`.
export const SESSION_COOKIE =
  process.env.NODE_ENV === "production" ? "__Host-fta_admin_session" : "fta_admin_session";

// Two different clocks:
// - SESSION_IDLE is the token's own lifetime. It is short on purpose: while a
//   dashboard tab is open, a client heartbeat re-issues the token before this
//   elapses, so the session only survives as long as a tab keeps refreshing it.
//   Close the window and the refreshing stops, so the token dies within this
//   window — which is what makes "logged out when I close the window" hold even
//   on browsers that restore session cookies. Tune it against the heartbeat
//   interval in `session-heartbeat.tsx` (must be comfortably longer than it).
// - SESSION_MAX_AGE is an absolute ceiling, anchored to `sst` (session start).
//   A refresh never pushes a session past it, so even a tab left open all day
//   forces a fresh login after 8h.
export const SESSION_IDLE = 60 * 3; // 3 minutes, in seconds
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours, in seconds

/**
 * Cookie options for the session, shared by the login and change-password
 * routes so they can't diverge.
 *
 * Deliberately NO `maxAge` / `expires`: that makes it a *session cookie*, which
 * the browser discards when the window/browser closes — the behaviour we want.
 * The JWT still carries its own `SESSION_MAX_AGE` expiry (see `signSession`),
 * so a window left open is still capped at 8h. Caveat: browsers with session
 * restore ("continue where you left off", most mobile browsers) may preserve
 * session cookies across a reopen — this is best-effort, not a hard guarantee.
 */
export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
  };
}

/**
 * Options for expiring the session cookie (logout, retired sessions). A plain
 * `cookies().delete(name)` is not enough for a `__Host-` cookie: the deletion
 * is itself a Set-Cookie, and if it doesn't satisfy the same prefix rules
 * (Secure, Path=/) the browser rejects it and the cookie survives.
 */
export function sessionCookieClearOptions() {
  return { ...sessionCookieOptions(), maxAge: 0 };
}

export type AdminSession = {
  sub: string; // user id
  name: string;
  position: string; // "owner" | "head_coach" — label only, never a permission tier
  pwc: boolean; // password change still required
  sst: number; // session start (epoch seconds) — the absolute-cap anchor, preserved across refreshes
};

export async function signSession(session: AdminSession): Promise<string> {
  return new SignJWT(session as unknown as JWTPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_IDLE}s`)
    .sign(secret);
}

export async function verifySession(token: string): Promise<AdminSession | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    if (
      typeof payload.sub === "string" &&
      typeof payload.name === "string" &&
      typeof payload.position === "string"
    ) {
      return {
        sub: payload.sub,
        name: payload.name,
        position: payload.position,
        pwc: Boolean(payload.pwc),
        // Older tokens (issued before sst existed) default to 0, so the absolute
        // cap treats them as already past it — they verify until their own exp
        // but won't be refreshed, quietly retiring them after this deploy.
        sst: typeof payload.sst === "number" ? payload.sst : 0,
      };
    }
    return null;
  } catch {
    // Malformed / expired / bad signature — treat as no session.
    return null;
  }
}
