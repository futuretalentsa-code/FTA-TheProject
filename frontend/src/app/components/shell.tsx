"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import "./prototype.css";
import { ProtoHeader } from "./header";
import { Footer } from "./footer";
import { ScrollProgress, SmoothScroll } from "./parts";
import { PublicDataProvider, type ContactInfo, type SponsorItem } from "./public-data";

/**
 * The shared shell for every public marketing page. [data-proto] is set ONLY here,
 * so the dark/gold marketing look never leaks into the dashboard. The pre-paint
 * motion gate lives in the root layout, not in this client component: React would
 * not run it early enough, and the <html> mutation would break hydration.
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
