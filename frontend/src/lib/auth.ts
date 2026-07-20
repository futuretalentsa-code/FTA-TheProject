import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySession, type AdminSession } from "./session";

// Server-only helper (imports next/headers, so it must never reach the Edge
// proxy or the client). Reads and verifies the current admin session cookie.
export async function getSession(): Promise<AdminSession | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySession(token);
}
