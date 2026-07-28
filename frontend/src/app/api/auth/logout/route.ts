import { cookies } from "next/headers";
import { SESSION_COOKIE, sessionCookieClearOptions } from "@/lib/session";

export const runtime = "nodejs";

export async function POST() {
  const store = await cookies();
  store.set(SESSION_COOKIE, "", sessionCookieClearOptions());
  return Response.json({ ok: true });
}
