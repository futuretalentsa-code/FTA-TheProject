"use client";

import type { ReactNode } from "react";
import "./prototype.css";
import { ProtoHeader } from "./header";
import { Footer } from "./footer";
import { ScrollProgress, SmoothScroll } from "./parts";

/* Motion gate: before paint, mark the document motion-capable ONLY when the
   client actually wants motion. That arms the hidden reveal start-states in
   prototype.css. Without it (no-JS, reduced-motion, headless) everything paints
   in its final, visible state — content is never gated on an animation. The
   script is emitted into the SSR HTML, so it runs on first parse. */
const motionGate = `(function(){try{
  if(!window.matchMedia||!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.documentElement.setAttribute('data-proto-motion','on');
  }
}catch(e){}})();`;

/**
 * The shared shell for every public marketing page: the [data-proto] styling
 * scope, smooth scroll + progress bar, the sticky header, and the footer. The
 * [data-proto] attribute lives ONLY here, so the dark/gold marketing look never
 * leaks into the admin dashboard or any other route.
 */
export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <div data-proto id="top">
      <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      <SmoothScroll />
      <ScrollProgress />
      <ProtoHeader />
      {children}
      <Footer />
    </div>
  );
}
