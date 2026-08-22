import { cookies } from "next/headers";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  sessionCookieClearOptions,
  sessionCookieOptions,
  signSession,
  verifySession,
} from "@/lib/session";

/**
 * Keep-alive. The dashboard heartbeat POSTs here while a tab is open and each call
 * re-issues the short-lived token; stop calling and it lapses on its own, which is
 * the whole mechanism behind "logged out when I close the window". No DB, no bcrypt.
 * `sst` is preserved, so a refresh can never push past SESSION_MAX_AGE.
 */
export async function POST() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySession(token) : null;

  if (!session) {
    return Response.json({ ok: false }, { status: 401 });
  }

  const now = Math.floor(Date.now() / 1000);
  if (now - session.sst >= SESSION_MAX_AGE) {
    // Absolute cap reached: retire the session rather than extend it.
    store.set(SESSION_COOKIE, "", sessionCookieClearOptions());
    return Response.json({ ok: false }, { status: 401 });
  }

  const fresh = await signSession(session); // same sst, new SESSION_IDLE exp
  store.set(SESSION_COOKIE, fresh, sessionCookieOptions());
  return Response.json({ ok: true });
}
