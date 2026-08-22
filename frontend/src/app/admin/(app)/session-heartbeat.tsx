"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * Keeps the session alive only while a dashboard tab is genuinely open.
 *
 * POSTs /api/auth/refresh to re-issue the short-lived token. The interval must stay
 * comfortably below SESSION_IDLE so a backgrounded tab, where browsers throttle
 * timers, still refreshes in time - hence pinging regardless of visibility, since
 * switching tabs must not log you out. Close the window and the pings stop, the
 * token lapses, and the proxy sends the next request to /admin/login. A 401 here
 * short-circuits there so a returning tab never sits on a logged-out page.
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
        // Transient network error; the next tick retries. A real outage past
        // SESSION_IDLE lapses the session, which is acceptable.
      }
    }

    // Slide immediately so a tab restored inside the idle window is extended at
    // once, and one restored past it is bounced to login now.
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
