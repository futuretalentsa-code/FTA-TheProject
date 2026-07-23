"use client";

/* ==========================================================================
   GSAP + ScrollTrigger setup, shared by every scroll-driven section.

   Two things every ScrollTrigger section on this site needs and would
   otherwise duplicate:

   1. Lenis. The marketing shell runs Lenis smooth scroll, which animates the
      real window scroll position. ScrollTrigger would still fire off the
      native scroll event, but a frame later than Lenis moved the page — which
      shows up as pinned sections lagging and shivering behind the content.
      Calling ScrollTrigger.update() synchronously from Lenis's own scroll
      callback puts them in the same frame.

   2. A refresh once images have loaded. Pin distances are measured from
      layout, and the marketing pages use lazy <img> with no intrinsic size,
      so a late-loading photo silently invalidates every measurement below it.
   ========================================================================== */

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type Lenis from "lenis";
import { onLenisReady } from "./parts";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// A phone's URL bar sliding away fires a resize, which would otherwise refresh
// every trigger mid-scroll and jolt whatever is pinned. The sections are sized
// in svh — the small-viewport unit, which does not change when the bar moves —
// so there is nothing to recompute anyway.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, useGSAP };

export function useScrollTriggerSync() {
  useEffect(() => {
    let bound: Lenis | null = null;
    const update = () => ScrollTrigger.update();

    const unsubscribe = onLenisReady((lenis) => {
      bound = lenis;
      lenis.on("scroll", update);
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      unsubscribe();
      bound?.off("scroll", update);
      window.removeEventListener("load", refresh);
    };
  }, []);
}
