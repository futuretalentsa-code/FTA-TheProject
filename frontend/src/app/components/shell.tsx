"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import "./prototype.css";
import { ProtoHeader } from "./header";
import { Footer } from "./footer";
import { ScrollProgress, SmoothScroll } from "./parts";
import { PublicDataProvider, type ContactInfo, type SponsorItem } from "./public-data";

/**
 * The shared shell for every public marketing page: the [data-proto] styling
 * scope, smooth scroll + progress bar, the sticky header, and the footer. The
 * [data-proto] attribute lives ONLY here, so the dark/gold marketing look never
 * leaks into the admin dashboard or any other route.
 *
 * The pre-paint motion gate that sets [data-proto-motion] lives in the root
 * layout (app/layout.tsx) — it must not be a script inside this client
 * component, or React won't run it and the <html> mutation breaks hydration.
 */
export function MarketingShell({
  children,
  contact,
  sponsors,
}: {
  children: ReactNode;
  contact?: ContactInfo;
  sponsors?: SponsorItem[];
}) {
  // Tells the head script's failsafe that React is live and the reveals now
  // have something to un-hide them. See the motionGate comment in layout.tsx.
  useEffect(() => {
    document.documentElement.setAttribute("data-proto-ready", "");
    return () => document.documentElement.removeAttribute("data-proto-ready");
  }, []);

  return (
    <PublicDataProvider contact={contact} sponsors={sponsors}>
      <div data-proto id="top">
        <SmoothScroll />
        <ScrollProgress />
        <ProtoHeader />
        {children}
        <Footer />
      </div>
    </PublicDataProvider>
  );
}
