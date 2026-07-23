"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * Keeps the session alive only while a dashboard tab is genuinely open.
 *
 * Every `intervalMs` it POSTs to /api/auth/refresh, which re-issues the
 * short-lived (SESSION_IDLE) session token. The interval must stay comfortably
 * below SESSION_IDLE so a tab that is merely backgrounded — where browsers
 * throttle timers — still refreshes in time; that is why it pings regardless of
 * visibility (switching tabs must NOT log you out) rather than pausing on hidden
 * like the data poller does.
 *
 * When the window closes the pings stop, the token lapses within SESSION_IDLE,
 * and the next request (this heartbeat, the data poller, or a navigation) is
 * unauthenticated — the middleware then sends the browser to /admin/login. A 401
 * here short-circuits straight to login so a returning tab doesn't sit on a
 * stale, already-logged-out page.
 *
 * Renders nothing.
 */
export function SessionHeartbeat({ intervalMs = 50000 }: { intervalMs?: number }) {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    async function beat() {
      try {
        const res = await fetch("/api/auth/refresh", {
          method: "POST",
          cache: "no-store",
        });
        if (res.status === 401 && !cancelled) {
          router.replace("/admin/login");
        }
      } catch {
        // Transient network error — leave the token to the next tick. A real
        // outage past SESSION_IDLE lapses the session, which is acceptable.
      }
    }

    // Slide immediately on mount so a tab restored just inside the idle window
    // is extended at once, and one restored past it is bounced to login now.
    beat();

    const timer = setInterval(beat, intervalMs);
    const onVisible = () => {
      if (document.visibilityState === "visible") beat();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      cancelled = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [router, intervalMs]);

  return null;
}
