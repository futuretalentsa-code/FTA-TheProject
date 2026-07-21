import { SignJWT, jwtVerify, type JWTPayload } from "jose";

// Edge-safe: this module must NOT import next/headers or any Node-only API, so
// it can be used from proxy.ts (which runs on the Edge runtime) and route
// handlers alike. jose uses Web Crypto, which works in both.
const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export const SESSION_COOKIE = "fta_admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours, in seconds

export type AdminSession = {
  sub: string; // user id
  name: string;
  position: string; // "owner" | "head_coach" — label only, never a permission tier
  pwc: boolean; // password change still required
};

export async function signSession(session: AdminSession): Promise<string> {
  return new SignJWT(session as unknown as JWTPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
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
      };
    }
    return null;
  } catch {
    // Malformed / expired / bad signature — treat as no session.
    return null;
  }
}
