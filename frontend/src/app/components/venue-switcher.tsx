"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "./gsap-scroll";
import { Img } from "./parts";
import { usePublicData } from "./public-data";
import { venues } from "./content";

/* The Venue section as a three-way switcher, sharing the numbered visual
   language of the Pathway rail: "01 <ground>", "02 ...", "03 ...".

   Click-driven, not scroll-driven. No ScrollTrigger and no Lenis involvement -
   the only thing animated is opacity/transform on the panel, so nothing here
   touches scroll position and nothing can fight the smooth-scroll loop.

   The panel renders complete without JS: the tween sets its hidden start state
   inline at the moment it runs (gsap.fromTo), never CSS. If the script fails,
   location 01 is simply on screen, which is the same rule the Reveal and the
   pinned rail follow. */

const OUT = { duration: 0.18, y: -14 };
const IN = { duration: 0.34, y: 16 };

// Checked at the moment of use, not cached: the OS setting can be toggled while
// the page is open, and both halves of the swap have to agree about it - gating
// only the exit tween leaves the entrance still fading under reduced motion.
function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function VenueSwitcher() {
  const { contact } = usePublicData();
  const [active, setActive] = useState(0);

  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // Every tween goes through this one handle so a new one can kill whatever is
  // still running: rapid clicking swaps target, it never stacks animations.
  const tween = useRef<gsap.core.Tween | null>(null);
  const firstRun = useRef(true);

  useGSAP(
    () => {
      // Entrance, re-run by the dependency below each time the content swaps.
      // Skipped on mount: nothing has moved yet, so there is nothing to reveal.
      const el = panel.current;
      if (el && !firstRun.current && !prefersReducedMotion()) {
        tween.current = gsap.fromTo(
          el,
          { opacity: 0, y: IN.y },
          { opacity: 1, y: 0, duration: IN.duration, ease: "power2.out", clearProps: "opacity,transform" },
        );
      }
      firstRun.current = false;

      // Also covers unmount, so a tween mid-flight never outlives the section.
      return () => {
        tween.current?.kill();
      };
    },
    { dependencies: [active], scope: root },
  );

  const select = (next: number) => {
    if (next === active) return;

    const el = panel.current;
    // No element, or motion turned down: swap straight over, no tween.
    if (!el || prefersReducedMotion()) {
      setActive(next);
      return;
    }

    tween.current?.kill();
    tween.current = gsap.to(el, {
      opacity: 0,
      y: OUT.y,
      duration: OUT.duration,
      ease: "power2.out",
      onComplete: () => setActive(next),
    });
  };

  // Arrow keys move focus and switch tab together (automatic activation), which
  // is the expected behaviour for tabs whose panels are already in the DOM.
  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = venues.length - 1;
    let next: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;

    if (next === null) return;
    event.preventDefault();
    tabRefs.current[next]?.focus();
    select(next);
  };

  const venue = venues[active];
  const phone = venue.phone ?? contact.phonePrimary;

  return (
    <section id="venue" style={{ background: "var(--p-ink-raised)", paddingBlock: "var(--p-bay)", scrollMarginTop: 90 }}>
      <div
        className="mx-auto flex flex-col gap-10"
        style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}
        ref={root}
      >
        <div className="flex flex-col gap-6">
          <div className="p-rule" />
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
            <div className="flex items-baseline gap-5">
              <span className="p-numeral" style={{ fontSize: "clamp(1.6rem, 2.4vw, 2.2rem)", color: "var(--p-gold)" }}>
                03
              </span>
              <div className="flex flex-col gap-3">
                <span className="p-meta">The Venues</span>
                <h2 className="p-h2" style={{ maxWidth: "18ch" }}>
                  Where we train
                </h2>
              </div>
            </div>
            <p className="p-body" style={{ maxWidth: "38ch" }}>
              We train across three grounds in Dubai. Pick one for its address,
              the number to call and directions on the map.
            </p>
          </div>
        </div>

        <div className="p-tabs" role="tablist" aria-label="Training locations">
          {venues.map((item, index) => (
            <button
              key={item.name}
              type="button"
              role="tab"
              id={`venue-tab-${index}`}
              aria-selected={index === active}
              aria-controls="venue-panel"
              // Roving tabindex: one stop for the whole set, arrows move within it.
              tabIndex={index === active ? 0 : -1}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              className="p-tab"
              onClick={() => select(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <span className="p-numeral p-tab-index">{item.step}</span>
              <span className="p-tab-name">{item.name}</span>
            </button>
          ))}
        </div>

        <div
          id="venue-panel"
          role="tabpanel"
          aria-labelledby={`venue-tab-${active}`}
          tabIndex={0}
          ref={panel}
          className="p-venue-panel grid gap-14 lg:grid-cols-2 lg:gap-20"
        >
          {/* Awaiting the client's photos: until one is set on the venue this is a
              plain black plate holding exactly the box a photo will occupy, so
              dropping the real files in later changes nothing but the pixels. */}
          <figure className="p-media p-media-hover p-venue-figure relative order-2 lg:order-1">
            {venue.photo ? (
              <div className="p-media-tone absolute inset-0">
                <Img
                  photo={venue.photo}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="p-venue-plate absolute inset-0" />
            )}
            <div className="p-scrim p-scrim-card" />
            <figcaption
              className="p-meta absolute bottom-6 left-6"
              style={{ zIndex: "var(--z-media-overlay)", color: "var(--p-cream)" }}
            >
              {venue.step} · {venue.name}
            </figcaption>
          </figure>

          <div className="order-1 flex flex-col gap-8 lg:order-2">
            <h3 className="p-h2" style={{ fontSize: "clamp(1.5rem, 2.4vw, 2rem)" }}>
              {venue.name}
            </h3>
            {venue.summary && (
              <p className="p-body" style={{ fontSize: "1.1rem", color: "var(--p-cream)", lineHeight: 1.65 }}>
                {venue.summary}
              </p>
            )}

            <div className="flex flex-col">
              <div
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-8"
                style={{ borderTop: "1px solid var(--p-hairline)" }}
              >
                <span className="p-meta" style={{ minWidth: 90 }}>
                  Address
                </span>
                <span className="p-body" style={{ fontSize: "1rem", color: "var(--p-cream)", margin: 0 }}>
                  {venue.address}
                </span>
              </div>
              <div
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-8"
                style={{ borderTop: "1px solid var(--p-hairline)" }}
              >
                <span className="p-meta" style={{ minWidth: 90 }}>
                  Call
                </span>
                <a
                  className="p-body"
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  style={{ fontSize: "1rem", color: "var(--p-cream)", margin: 0 }}
                >
                  {phone}
                </a>
              </div>
            </div>

            <a
              className="p-link self-start"
              href={venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Maps
              <span className="p-arrow">→</span>
            </a>

            {/* Facility badges render the moment the academy supplies the list;
                inventing what is on each ground would put claims on the site the
                client never made. */}
            {venue.badges && venue.badges.length > 0 && (
              <ul className="flex list-none flex-wrap gap-2.5 p-0">
                {venue.badges.map((badge) => (
                  <li key={badge} className="p-badge">
                    {badge}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
