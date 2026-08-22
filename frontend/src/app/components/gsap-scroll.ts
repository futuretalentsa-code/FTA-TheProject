"use client";

/* GSAP + ScrollTrigger setup, shared by every scroll-driven section.

   1. Lenis animates the real window scroll, so ScrollTrigger would fire off the
      native event a frame after Lenis moved the page - pinned sections shiver.
      Updating it from Lenis's own callback puts them in the same frame.
   2. A refresh once images have loaded: pin distances are measured from layout,
      so a late-loading photo invalidates every measurement below it. */

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type Lenis from "lenis";
import { onLenisReady } from "./parts";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// A phone's URL bar sliding away fires a resize, which would refresh every trigger
// mid-scroll and jolt whatever is pinned. The sections are sized in svh, which does
// not change when the bar moves, so there is nothing to recompute.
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
