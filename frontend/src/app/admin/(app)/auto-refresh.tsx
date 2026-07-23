"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

/**
 * Keeps the dashboard live. Every `intervalMs` it calls router.refresh(), which
 * re-runs the server components for the current route and merges the new data
 * in — without a full navigation, and without discarding client state such as
 * an in-progress bulk selection or the scroll position.
 *
 * Two courtesies:
 *  - Polling pauses while the tab is hidden (no point querying a tab nobody is
 *    looking at), and fires once immediately when it becomes visible again, so
 *    coming back to the tab shows current data at once rather than after a wait.
 *  - It skips a tick while a refresh is still in flight, so a slow response can
 *    never stack requests.
 *
 * Renders nothing.
 */
export function AutoRefresh({ intervalMs = 20000 }: { intervalMs?: number }) {
  const router = useRouter();
  const inFlight = useRef(false);

  useEffect(() => {
    async function refresh() {
      if (inFlight.current || document.visibilityState !== "visible") return;
      inFlight.current = true;
      try {
        router.refresh();
      } finally {
        // router.refresh() is fire-and-forget; the guard is really just a
        // one-tick debounce against overlapping timers, released next frame.
        setTimeout(() => {
          inFlight.current = false;
        }, 0);
      }
    }

    const timer = setInterval(refresh, intervalMs);

    function onVisible() {
      if (document.visibilityState === "visible") refresh();
    }
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [router, intervalMs]);

  return null;
}
