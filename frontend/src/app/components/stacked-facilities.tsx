"use client";

import { useRef } from "react";
import { gsap, useGSAP, useScrollTriggerSync } from "./gsap-scroll";
import { Img } from "./parts";
import { facilities } from "./content";

/* ==========================================================================
   Facilities, stacked in place.

   Four full-bleed photographs that would otherwise be four screens of column.
   The section pins and each panel slides up over the one before it, so the
   whole set is seen through a single window.

   Same safety rule as the rail: the stacked layout and the hidden start states
   are applied by GSAP, not by CSS or inline style. If GSAP never runs the
   panels are simply four images in normal flow — longer, but never blank.
   Panels are eagerly loaded on purpose; a lazy <img> parked 100% below the
   viewport does not start fetching until it is animated in, which shows up as
   an empty panel sliding into frame.
   ========================================================================== */

export function StackedFacilities() {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);

  useScrollTriggerSync();

  useGSAP(
    () => {
      const view = viewport.current;
      if (!view) return;

      const panels = gsap.utils.toArray<HTMLElement>(".p-stack-panel", view);
      if (panels.length < 2) return;

      const mm = gsap.matchMedia();

      // Desktop only, for the same reason as the rail — see horizontal-programs.
      // Phones get the four panels as a plain column.
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        view.dataset.pinned = "true";

        // Everything after the first panel starts parked below the window.
        // Set here rather than in CSS so this state cannot outlive the
        // animation that clears it.
        const incoming = panels.slice(1);
        gsap.set(incoming, { yPercent: 100, opacity: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: view,
            start: "top top",
            end: () => `+=${incoming.length * window.innerHeight}`,
            scrub: true,
            pin: true,
            pinType: "transform",
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        for (const panel of incoming) {
          tl.to(panel, { yPercent: 0, opacity: 1 });
        }

        return () => {
          delete view.dataset.pinned;
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} style={{ background: "var(--p-ink)" }}>
      <div
        className="mx-auto flex flex-col gap-6"
        style={{
          maxWidth: "var(--p-max)",
          paddingInline: "var(--p-gutter)",
          paddingBlock: "var(--p-bay-tight)",
        }}
      >
        <div className="p-rule" />
        <div className="flex items-baseline gap-5">
          <span
            className="p-numeral"
            style={{ fontSize: "clamp(1.6rem, 2.4vw, 2.2rem)", color: "var(--p-gold)" }}
          >
            04
          </span>
          <div className="flex flex-col gap-3">
            <span className="p-meta">The Facilities</span>
            <h2 className="p-h2" style={{ maxWidth: "18ch" }}>
              Where the work happens
            </h2>
          </div>
        </div>
      </div>

      <div className="p-stack-viewport" ref={viewport}>
        {facilities.map((item) => (
          <figure key={item.name} className="p-stack-panel p-media p-media-tone">
            <Img photo={item.photo} sizes="100vw" eager className="h-full w-full object-cover" />
            <div className="p-scrim p-scrim-band" />
            <figcaption
              className="absolute inset-x-0 bottom-0 mx-auto flex flex-col gap-3"
              style={{
                maxWidth: "var(--p-max)",
                paddingInline: "var(--p-gutter)",
                paddingBlock: "clamp(1.5rem, 4vw, 3rem)",
                zIndex: "var(--z-media-overlay)",
              }}
            >
              <span className="p-numeral" style={{ fontSize: "clamp(1.4rem, 2vw, 1.8rem)", color: "var(--p-gold)" }}>
                {item.index}
              </span>
              <h3 className="p-h2" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}>
                {item.name}
              </h3>
              <p className="p-body" style={{ maxWidth: "42ch", color: "var(--p-cream)", margin: 0 }}>
                {item.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
