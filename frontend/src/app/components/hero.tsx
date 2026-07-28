"use client";

import Image from "next/image";
import Link from "next/link";
import mainSectionImage from "@/assets/images/mainsection.jpeg";
import { Reveal, useParallax } from "./parts";

/* Hero — full-bleed floodlit photo, oversized display type cropping against
   the bottom edge, a gold marker rail down the side. The photo drifts on a
   parallax while the type holds.

   Motion here uses the same reveal mechanism as the rest of the page: the
   VISIBLE state is the CSS default, and the hidden start state only exists
   under [data-proto-motion="on"] once the browser has confirmed motion. No JS,
   a headless capture, or reduced-motion all paint the finished hero — content
   is never gated on an animation clock advancing. */
export function Hero() {
  const photoRef = useParallax(0.16);

  return (
    <section
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
      style={{ paddingBottom: "clamp(2.5rem, 6vh, 5rem)" }}
      aria-label="Future Talents Academy"
    >
      {/* Photo layer — scaled a touch so parallax never exposes an edge */}
      <div
        // @ts-expect-error polymorphic ref
        ref={photoRef}
        className="absolute inset-0"
        style={{ scale: "1.12" }}
      >
        <Image
          src={mainSectionImage}
          alt="Future Talents Academy players and coaches celebrating with medals and trophies"
          priority
          sizes="100vw"
          className="h-full w-full object-cover"
          draggable={false}
        />
      </div>
      <div className="p-scrim p-scrim-hero" />

      {/* Left marker rail */}
      <div
        className="absolute left-0 top-0 hidden h-full items-center md:flex"
        style={{ paddingLeft: "calc(var(--p-gutter) - 0.5rem)", zIndex: "var(--z-media-overlay)" }}
      >
        <Reveal delay={900}>
          <div
            className="p-meta"
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              letterSpacing: "0.34em",
              color: "var(--p-cream-70)",
            }}
          >
            25°01′N&nbsp;&nbsp;55°15′E · Damac Hills
          </div>
        </Reveal>
      </div>

      <div
        className="relative mx-auto w-full"
        style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)", zIndex: "var(--z-media-overlay)" }}
      >
        <Reveal delay={120} className="mb-6 flex items-center gap-4">
          <span className="p-meta" style={{ color: "var(--p-gold)" }}>
            Est. Dubai — Ages 4–18
          </span>
          <span className="hidden h-px flex-1 sm:block" style={{ background: "var(--p-hairline)", maxWidth: 180 }} />
        </Reveal>

        <h1 className="p-display" style={{ maxWidth: "15ch" }}>
          <Reveal as="span" variant="mask" delay={40} className="block">
            Build your
          </Reveal>
          <Reveal as="span" variant="mask" delay={180} className="block">
            future.
          </Reveal>
          {/* em-based, so the gap scales with the clamped display size instead of
              opening up on mobile and vanishing on a wide screen. */}
          <Reveal
            as="span"
            variant="mask"
            delay={320}
            className="block"
            style={{ color: "var(--p-gold)", marginTop: "0.16em" }}
          >
            Talent ain't enough.
          </Reveal>
        </h1>

        <Reveal
          delay={560}
          className="mt-9 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between"
        >
          <p className="p-body" style={{ maxWidth: "42ch", color: "var(--p-cream-70)" }}>
            A structured football pathway for players aged 4 to 18 — certified coaching,
            real league competition, and a club that plays for more than the scoreline.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/book-trial" className="p-btn p-btn-primary">
              Book a free trial
            </Link>
            <a href="#pathway" className="p-btn">
              See the pathway
            </a>
          </div>
        </Reveal>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-6 right-0 hidden items-center gap-3 md:flex"
        style={{ paddingRight: "var(--p-gutter)", zIndex: "var(--z-media-overlay)" }}
      >
        <span className="p-meta">Scroll</span>
        <span className="relative block h-10 w-px overflow-hidden" style={{ background: "var(--p-hairline)" }}>
          <span
            className="absolute inset-x-0 top-0 h-3"
            style={{ background: "var(--p-gold)", animation: "p-scrollcue 2.2s var(--p-ease) infinite" }}
          />
        </span>
        <style>{`@keyframes p-scrollcue{0%{transform:translateY(-100%)}60%,100%{transform:translateY(400%)}}`}</style>
      </div>
    </section>
  );
}
