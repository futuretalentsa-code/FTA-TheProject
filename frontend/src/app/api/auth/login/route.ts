import { cookies } from "next/headers";
import { connectDatabase } from "@/lib/mongodb";
import User from "@/models/User";
import { signSession, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/session";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: { email?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!email || !password) {
    return Response.json({ error: "Email and password are required." }, { status: 400 });
  }

  await connectDatabase();
  const user = await User.findOne({ email, active: true });
  const ok = user ? await user.comparePassword(password) : false;

  // Same message either way — never reveal whether the email exists.
  if (!user || !ok) {
    return Response.json({ error: "Incorrect email or password." }, { status: 401 });
  }

  user.lastLoginAt = new Date();
  await user.save();

  const token = await signSession({
    sub: String(user._id),
    name: user.name,
    position: user.position,
    pwc: Boolean(user.forcePasswordChange),
  });

  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });

  return Response.json({ ok: true, forcePasswordChange: Boolean(user.forcePasswordChange) });
}
