"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

/**
 * Keeps the dashboard live: router.refresh() re-runs the route's server components
 * and merges fresh data without a navigation, so client state (scroll, an in-progress
 * bulk selection) survives. Paused on a hidden tab and fired once on re-focus.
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
        // router.refresh() is fire-and-forget; this guard is a one-tick debounce
        // against overlapping timers.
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
