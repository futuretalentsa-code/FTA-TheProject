import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { connectDatabase } from "@/lib/mongodb";
import User from "@/models/User";
import { signSession, SESSION_COOKIE, sessionCookieOptions } from "@/lib/session";
import { getClientIp, rateLimit, resetRateLimit, tooManyRequests } from "@/lib/rate-limit";

export const runtime = "nodejs";

// Two dashboard accounts with guessable addresses is a small, high-value target,
// so the throttle is per-address as well as per-source. bcrypt at cost 12 slows a
// guessing run down but does not stop it; this does.
const WINDOW_MS = 15 * 60 * 1000;
const IP_LIMIT = 10; // one source, any account
const EMAIL_LIMIT = 5; // one account, any source — the leg that spoofed IPs cannot dodge

// Cost-12 hash of a random throwaway value nobody knows. An unknown email must
// pay the same bcrypt bill as a wrong password: skipping the compare answers in
// ~1ms instead of ~100ms, and that gap is a yes/no oracle for whether an address
// has an account — the exact thing the identical 401 message exists to hide.
const DUMMY_HASH = "$2b$12$mXRwIsTXmoeEOIgD.LTcNO4ZGqWOtf2ESJwEzmNDP/E9Yja2iYn8K";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const ipLimit = rateLimit(`login:ip:${ip}`, IP_LIMIT, WINDOW_MS);
  if (!ipLimit.ok) {
    return tooManyRequests("Too many login attempts. Try again shortly.", ipLimit.retryAfter);
  }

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

  const emailLimit = rateLimit(`login:email:${email}`, EMAIL_LIMIT, WINDOW_MS);
  if (!emailLimit.ok) {
    return tooManyRequests("Too many login attempts. Try again shortly.", emailLimit.retryAfter);
  }

  await connectDatabase();
  const user = await User.findOne({ email, active: true });
  let ok = false;
  if (user) {
    ok = await user.comparePassword(password);
  } else {
    await bcrypt.compare(password, DUMMY_HASH); // burn the same cost; result unused
  }

  // Same message either way — never reveal whether the email exists.
  if (!user || !ok) {
    return Response.json({ error: "Incorrect email or password." }, { status: 401 });
  }

  // Correct credentials clear both counters, so a few typos followed by a success
  // never leave a legitimate admin one attempt away from being locked out.
  resetRateLimit(`login:ip:${ip}`);
  resetRateLimit(`login:email:${email}`);

  user.lastLoginAt = new Date();
  await user.save();

  const token = await signSession({
    sub: String(user._id),
    name: user.name,
    position: user.position,
    pwc: Boolean(user.forcePasswordChange),
    sst: Math.floor(Date.now() / 1000),
  });

  const store = await cookies();
  store.set(SESSION_COOKIE, token, sessionCookieOptions());

  return Response.json({ ok: true, forcePasswordChange: Boolean(user.forcePasswordChange) });
}
