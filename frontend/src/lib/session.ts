import { SignJWT, jwtVerify, type JWTPayload } from "jose";

// Edge-safe: must NOT import next/headers or any Node-only API, so proxy.ts
// (Edge runtime) and the route handlers can both use it.

// Fail loudly at import, as mongodb.ts does for MONGODB_URI. Unguarded, a missing
// secret does not error: TextEncoder().encode(undefined) yields the bytes of the
// string "undefined" and every token is signed with a guessable key. The 32-char
// floor is because HS256's strength is bounded by key length.
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not configured. Check frontend/.env.local (or the host's env panel)");
}

if (JWT_SECRET.length < 32) {
  throw new Error(
    "JWT_SECRET is too short (needs 32+ characters). Generate one with:\n" +
      `  node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`,
  );
}

const secret = new TextEncoder().encode(JWT_SECRET);

// `__Host-` in production makes the browser refuse the cookie unless it is Secure,
// Path=/, Domain-less and served over HTTPS from this very host, which kills cookie
// planting from a subdomain or a MITM'd response. Not in development: those same
// rules reject the cookie on plain-HTTP localhost.
export const SESSION_COOKIE =
  process.env.NODE_ENV === "production" ? "__Host-fta_admin_session" : "fta_admin_session";

// Two clocks. SESSION_IDLE is the token's own lifetime, short on purpose: a client
// heartbeat re-issues the token while a tab is open, so closing the window stops the
// refreshes and the session dies within this window - which is what makes "logged out
// when I close the browser" hold even where session cookies are restored. Keep it
// comfortably longer than the interval in session-heartbeat.tsx. SESSION_MAX_AGE is
// an absolute ceiling anchored to `sst`; a refresh never pushes past it.
export const SESSION_IDLE = 60 * 3; // 3 minutes, in seconds
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours, in seconds

/**
 * Shared by the login and change-password routes so they cannot diverge.
 *
 * Deliberately no `maxAge`/`expires`: that makes it a session cookie the browser
 * drops when the window closes. Best-effort only - browsers with session restore
 * may keep it, which is what the short token lifetime above covers.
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
 * Expiring the cookie (logout, retired sessions). A plain cookies().delete() is not
 * enough for a `__Host-` cookie: the deletion is itself a Set-Cookie, and one that
 * fails the prefix rules is rejected, leaving the cookie alive.
 */
export function sessionCookieClearOptions() {
  return { ...sessionCookieOptions(), maxAge: 0 };
}

export type AdminSession = {
  sub: string; // user id
  name: string;
  position: string; // "owner" | "head_coach"; label only, never a permission tier
  pwc: boolean; // password change still required
  sst: number; // session start (epoch seconds), the absolute-cap anchor, preserved across refreshes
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
        // Tokens issued before `sst` existed default to 0, so the absolute cap
        // treats them as already past it: they verify but are never refreshed.
        sst: typeof payload.sst === "number" ? payload.sst : 0,
      };
    }
    return null;
  } catch {
    // Malformed, expired or badly signed: treat as no session.
    return null;
  }
}
