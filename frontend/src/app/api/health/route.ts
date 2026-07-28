import { connectDatabase } from "@/lib/mongodb";
import { getClientIp, rateLimit, tooManyRequests } from "@/lib/rate-limit";

export const runtime = "nodejs";

// The only route that touched the DB with no throttle at all. The connection is
// cached, so a hit is cheap — but "cheap and unlimited" is exactly what a probe
// script leans on. Generous enough for any uptime monitor.
const WINDOW_MS = 60 * 1000;
const LIMIT = 30;

export async function GET(request: Request) {
  const limit = rateLimit(`health:${getClientIp(request)}`, LIMIT, WINDOW_MS);
  if (!limit.ok) {
    return tooManyRequests("Too many requests.", limit.retryAfter);
  }

  await connectDatabase();

  return Response.json({
    status: "ok",
    database: "connected",
  });
}
