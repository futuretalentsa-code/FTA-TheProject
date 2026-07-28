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
 * Keep-alive endpoint. The dashboard heartbeat POSTs here on an interval while a
 * tab is open; each call re-issues the short-lived session token with a fresh
 * SESSION_IDLE window. Stop calling (window closed) and the token lapses on its
 * own — that is the whole mechanism behind "logged out when I close the window".
 *
 * No DB, no bcrypt — just verify the current cookie and re-sign it. `sst` (the
 * original session start) is preserved, so this can never push a session past
 * the SESSION_MAX_AGE ceiling. A missing/expired/too-old session gets 401 and no
 * new cookie, and the client redirects to login.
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
    // Absolute cap reached — retire the session rather than extend it.
    store.set(SESSION_COOKIE, "", sessionCookieClearOptions());
    return Response.json({ ok: false }, { status: 401 });
  }

  const fresh = await signSession(session); // same sst, new SESSION_IDLE exp
  store.set(SESSION_COOKIE, fresh, sessionCookieOptions());
  return Response.json({ ok: true });
}
