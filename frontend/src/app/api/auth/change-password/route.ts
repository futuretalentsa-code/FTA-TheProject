import { cookies } from "next/headers";
import { connectDatabase } from "@/lib/mongodb";
import User, { hashPassword } from "@/models/User";
import { getSession } from "@/lib/auth";
import { signSession, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/session";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Not signed in." }, { status: 401 });
  }

  let body: { newPassword?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";
  if (newPassword.length < 8) {
    return Response.json({ error: "Password must be at least 8 characters." }, { status: 400 });
  }

  await connectDatabase();
  const user = await User.findById(session.sub);
  if (!user) {
    return Response.json({ error: "Account not found." }, { status: 404 });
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
  });
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });

  return Response.json({ ok: true });
}
