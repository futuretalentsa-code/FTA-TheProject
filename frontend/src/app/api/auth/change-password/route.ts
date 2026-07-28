import { cookies } from "next/headers";
import { connectDatabase } from "@/lib/mongodb";
import User, { hashPassword } from "@/models/User";
import { getSession } from "@/lib/auth";
import { signSession, SESSION_COOKIE, sessionCookieOptions } from "@/lib/session";
import { rateLimit, tooManyRequests } from "@/lib/rate-limit";

export const runtime = "nodejs";

// Keyed on the session's user id rather than the IP: the endpoint now verifies a
// password, so it is a guessing surface, and the account is what needs protecting.
const WINDOW_MS = 15 * 60 * 1000;
const ATTEMPT_LIMIT = 10;

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Not signed in." }, { status: 401 });
  }

  const limit = rateLimit(`change-password:${session.sub}`, ATTEMPT_LIMIT, WINDOW_MS);
  if (!limit.ok) {
    return tooManyRequests("Too many attempts. Try again shortly.", limit.retryAfter);
  }

  let body: { currentPassword?: unknown; newPassword?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
  const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";

  if (!currentPassword) {
    return Response.json({ error: "Your current password is required." }, { status: 400 });
  }
  if (newPassword.length < 8) {
    return Response.json({ error: "Password must be at least 8 characters." }, { status: 400 });
  }
  // 72 is bcrypt's limit, not a style choice: it hashes only the first 72 bytes
  // and silently ignores the rest, so accepting more would store a credential
  // whose tail does nothing. Rejecting keeps what the admin typed and what
  // actually authenticates them the same string.
  if (newPassword.length > 72) {
    return Response.json({ error: "Password must be 72 characters or fewer." }, { status: 400 });
  }
  if (newPassword === currentPassword) {
    return Response.json(
      { error: "Choose a password different from your current one." },
      { status: 400 },
    );
  }

  await connectDatabase();
  const user = await User.findById(session.sub);
  if (!user) {
    return Response.json({ error: "Account not found." }, { status: 404 });
  }

  // Re-authenticate before rewriting the credential. A valid session alone is not
  // enough: an unattended open dashboard would otherwise be one request away from
  // permanent account takeover, since changing the password is what locks the real
  // owner out. On the forced first-login pass the admin typed this a moment ago.
  if (!(await user.comparePassword(currentPassword))) {
    return Response.json({ error: "Your current password is incorrect." }, { status: 400 });
  }

  user.passwordHash = await hashPassword(newPassword);
  user.forcePasswordChange = false;
  await user.save();

  // Re-issue the session so the "must change password" flag is cleared.
  const token = await signSession({
    sub: String(user._id),
    name: user.name,
    position: user.position,
    pwc: false,
    sst: Math.floor(Date.now() / 1000),
  });
  const store = await cookies();
  store.set(SESSION_COOKIE, token, sessionCookieOptions());

  return Response.json({ ok: true });
}
