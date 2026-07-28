"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import developmentImage from "@/assets/images/Development.png";
import eliteImage from "@/assets/images/Elite.png";
import foundationImage from "@/assets/images/Foundation.png";
import littleTalentImage from "@/assets/images/littleTalent.png";
import { gsap, useGSAP, useScrollTriggerSync } from "./gsap-scroll";
import { pathway } from "./content";

const pathwayImages = [
  littleTalentImage,
  foundationImage,
  developmentImage,
  eliteImage,
];

/* ==========================================================================
   The pathway, read sideways.

   The vertical version of this section was four full-width rows — roughly
   three screens of scrolling for four cards. Here the viewport pins and the
   rail of cards travels left instead, so the same content occupies one
   composed screen.

   The layout is NOT pinned by default. `data-pinned` is written by GSAP once
   the pinned animation is actually running, and the stylesheet keys the
   full-height/overflow-hidden layout off that attribute. Without JS, without
   GSAP, on mobile, or under reduced motion the rail stays a plain horizontal
   swipe strip with every card reachable — the section can never end up with
   content it is holding off-screen and no way to move it.
   ========================================================================== */

export function HorizontalPrograms() {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useScrollTriggerSync();

  useGSAP(
    () => {
      const view = viewport.current;
      const track = rail.current;
      const bar = progress.current;
      if (!view || !track) return;

      const mm = gsap.matchMedia();

      // Desktop only. A JS-driven pin cannot hold against iOS momentum
      // scrolling, which runs on the compositor and delivers scroll events too
      // late to keep the transform in step — the section just slides past and
      // the scrub never advances. Phones get the swipe strip instead, which is
      // the layout this component renders by default.
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        view.dataset.pinned = "true";

        // Read live rather than captured: invalidateOnRefresh re-runs these on
        // every resize and after the image-load refresh, so a card that grows
        // when its photo arrives still gets scrolled all the way through.
        const distance = () => Math.max(0, track.scrollWidth - view.clientWidth);

        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: view,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 1,
            pin: true,
            pinType: "transform",
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (bar) bar.style.transform = `scaleX(${self.progress.toFixed(4)})`;
            },
          },
        });

        return () => {
          delete view.dataset.pinned;
          if (bar) bar.style.transform = "scaleX(0)";
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      id="pathway"
      ref={root}
      style={{ background: "var(--p-ink-raised)", scrollMarginTop: 90 }}
    >
      <div
        className="mx-auto flex flex-col gap-6"
        style={{
          maxWidth: "var(--p-max)",
          paddingInline: "var(--p-gutter)",
          paddingBlock: "var(--p-bay-tight)",
        }}
      >
        <div className="p-rule" />
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div className="flex items-baseline gap-5">
            <span
              className="p-numeral"
              style={{ fontSize: "clamp(1.6rem, 2.4vw, 2.2rem)", color: "var(--p-gold)" }}
            >
              02
            </span>
            <div className="flex flex-col gap-3">
              <span className="p-meta">The Pathway</span>
              <h2 className="p-h2" style={{ maxWidth: "18ch" }}>
                A stage for every age
              </h2>
            </div>
          </div>
          <p className="p-body" style={{ maxWidth: "38ch" }}>
            From first touches to elite competition — every group trains to an
            age-appropriate curriculum with a clear route to the next stage.
          </p>
        </div>
      </div>

      <div className="p-hrail-viewport" ref={viewport}>
        <div
          className="p-hrail-chrome mx-auto"
          style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}
        >
          <span className="p-meta">Ages 4 → 18</span>
          <span className="p-hrail-progress">
            <span ref={progress} />
          </span>
          <span className="p-meta">Scroll</span>
        </div>

        <div className="p-hrail-track" ref={rail}>
          {pathway.map((stage, index) => (
            <article key={stage.name} className="p-hrail-card">
              <figure className="p-media p-media-hover p-hrail-figure">
                <div className="p-media-tone h-full">
                  <Image
                    src={pathwayImages[index]}
                    alt={`${stage.name} pathway players`}
                    loading="eager"
                    sizes="(max-width: 768px) 78vw, 34vw"
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                </div>
                <div className="p-scrim p-scrim-card" />
                <figcaption
                  className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5"
                  style={{ zIndex: "var(--z-media-overlay)" }}
                >
                  <span
                    className="p-numeral"
                    style={{ fontSize: "clamp(2.4rem, 4vw, 3.2rem)", color: "var(--p-gold)" }}
                  >
                    {stage.step}
                  </span>
                  <span
                    className="p-meta rounded-full"
                    style={{
                      color: "var(--p-gold)",
                      border: "1px solid var(--p-gold-dim)",
                      padding: "0.3rem 0.7rem",
                    }}
                  >
                    Ages {stage.age}
                  </span>
                </figcaption>
              </figure>

              <div className="flex flex-col gap-3">
                <h3 className="p-h2" style={{ fontSize: "clamp(1.5rem, 2.4vw, 2rem)" }}>
                  {stage.name}
                </h3>
                <p className="p-body" style={{ fontSize: "0.95rem" }}>
                  {stage.summary}
                </p>
                <div className="mt-1 flex flex-wrap gap-x-5 gap-y-2">
                  {stage.detail.map((d) => (
                    <span key={d} className="p-meta" style={{ color: "var(--p-cream-70)" }}>
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}

          <article className="p-hrail-card p-hrail-card-end">
            <div className="p-rule" style={{ maxWidth: 200 }} />
            <h3 className="p-h2" style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)", maxWidth: "12ch" }}>
              Find the right stage
            </h3>
            <p className="p-body" style={{ fontSize: "0.95rem" }}>
              One free session on the pitch tells us — and you — exactly where a
              player fits.
            </p>
            <Link href="/book-trial" className="p-btn p-btn-primary self-start">
              Book a free trial
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
