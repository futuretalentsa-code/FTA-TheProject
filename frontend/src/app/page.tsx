"use client";

import Link from "next/link";
import { MarketingShell } from "./prototype/shell";
import { Hero } from "./prototype/hero";
import { Img, Reveal } from "./prototype/parts";
import {
  coaches,
  commitments,
  contact,
  galleryItems,
  pathway,
  photos,
  sponsors,
  testimonials,
  tickerItems,
} from "./prototype/content";

/* ==========================================================================
   Public marketing homepage — the redesigned public site.

   The shared MarketingShell provides the [data-proto] styling scope, smooth
   scroll, sticky header and footer — the same shell every marketing page uses,
   and the only place [data-proto] is set. The dark/gold look never reaches the
   admin dashboard or any other route.
   ========================================================================== */

export default function Home() {
  return (
    <MarketingShell>
      <main>
        <Hero />
        <Ticker />
        <Academy />
        <Pathway />
        <EliteBand />
        <Coaches />
        <Venue />
        <Gallery />
        <Partners />
        <Testimonials />
        <ContactCTA />
      </main>
    </MarketingShell>
  );
}

/* -------------------------------------------------------------------------- */

function SectionHead({
  index,
  kicker,
  title,
  intro,
  dark = true,
}: {
  index: string;
  kicker: string;
  title: React.ReactNode;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className="flex flex-col gap-6">
      <div className="p-rule" />
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div className="flex items-baseline gap-5">
          <span
            className="p-numeral"
            style={{ fontSize: "clamp(1.6rem, 2.4vw, 2.2rem)", color: "var(--p-gold)" }}
          >
            {index}
          </span>
          <div className="flex flex-col gap-3">
            <span className="p-meta">{kicker}</span>
            <Reveal as="h2" variant="mask" className="p-h2" style={{ maxWidth: "18ch" }}>
              {title}
            </Reveal>
          </div>
        </div>
        {intro && (
          <p
            className="p-body"
            style={{ maxWidth: "38ch", color: dark ? "var(--p-cream-70)" : "#4a4436" }}
          >
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}

function Shell({
  id,
  children,
  bg = "var(--p-ink)",
  tight = false,
}: {
  id?: string;
  children: React.ReactNode;
  bg?: string;
  tight?: boolean;
}) {
  return (
    <section
      id={id}
      style={{
        background: bg,
        paddingBlock: tight ? "var(--p-bay-tight)" : "var(--p-bay)",
        scrollMarginTop: 90,
      }}
    >
      <div className="mx-auto" style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}>
        {children}
      </div>
    </section>
  );
}

/* --- Ticker ---------------------------------------------------------------- */

function Ticker() {
  const loop = [...tickerItems, ...tickerItems];
  return (
    <div
      className="p-ticker-wrap overflow-hidden"
      style={{ background: "var(--p-gold)", color: "var(--p-on-gold)", borderBlock: "1px solid rgb(18 16 12 / 14%)" }}
    >
      <div className="p-ticker" style={{ paddingBlock: "0.9rem" }}>
        {loop.map((item, i) => (
          <span
            key={i}
            className="p-h3 flex items-center whitespace-nowrap"
            style={{ paddingInline: "1.6rem", fontSize: "0.95rem", fontWeight: 600 }}
          >
            {item}
            <span className="p-numeral" style={{ marginLeft: "1.6rem", opacity: 0.4, fontSize: "0.7rem" }}>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* --- Academy (about) ------------------------------------------------------- */

function Academy() {
  return (
    <Shell id="academy">
      <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div className="flex flex-col gap-9">
          <SectionHead
            index="01"
            kicker="The Academy"
            title={<>More than a football academy</>}
          />
          <Reveal as="p" className="p-body" style={{ fontSize: "clamp(1.1rem, 1.5vw, 1.35rem)", color: "var(--p-cream)", lineHeight: 1.6 }}>
            We build confident, skillful players through structured coaching and a real
            community — where a child&apos;s development matters every bit as much as the
            result on matchday.
          </Reveal>

          <div className="mt-2 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {commitments.map((c, i) => (
              <Reveal key={c.title} delay={i * 80} className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span style={{ width: 7, height: 7, background: "var(--p-gold)" }} />
                  <h3 className="p-h3">{c.title}</h3>
                </div>
                <p className="p-body" style={{ fontSize: "0.95rem", paddingLeft: "1.25rem" }}>
                  {c.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal variant="mask" className="relative">
          <figure className="p-media p-media-hover relative h-full min-h-[420px]">
            <div className="p-media-tone h-full">
              <Img
                photo={photos.bootlace}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-scrim p-scrim-card" />
            <figcaption
              className="absolute bottom-0 left-0 flex items-end gap-4 p-6"
              style={{ zIndex: "var(--z-media-overlay)" }}
            >
              <span className="p-numeral" style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)", color: "var(--p-gold)" }}>
                12
              </span>
              <span className="p-meta" style={{ maxWidth: "16ch", lineHeight: 1.5, color: "var(--p-cream)" }}>
                years of a single, unbroken pathway
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </Shell>
  );
}

/* --- Pathway --------------------------------------------------------------- */

function Pathway() {
  return (
    <Shell id="pathway" bg="var(--p-ink-raised)">
      <SectionHead
        index="02"
        kicker="The Pathway"
        title={<>A stage for every age</>}
        intro="From first touches to elite competition — every group trains to an age-appropriate curriculum with a clear route to the next stage."
      />

      <div className="mt-16 flex flex-col">
        {pathway.map((stage) => (
          <Reveal
            key={stage.name}
            className="group grid items-stretch gap-6 border-t md:grid-cols-[7rem_1fr_1.1fr] md:gap-10"
            style={{ borderColor: "var(--p-hairline)", paddingBlock: "clamp(1.75rem, 3vw, 2.75rem)" }}
          >
            <div className="flex items-start gap-4 md:flex-col md:gap-3">
              <span className="p-numeral" style={{ fontSize: "clamp(2.5rem, 4vw, 3.4rem)" }}>
                {stage.step}
              </span>
              <span
                className="p-meta self-center rounded-full md:self-start"
                style={{
                  color: "var(--p-gold)",
                  border: "1px solid var(--p-gold-dim)",
                  padding: "0.3rem 0.7rem",
                }}
              >
                Ages {stage.age}
              </span>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="p-h2" style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}>
                {stage.name}
              </h3>
              <p className="p-body" style={{ maxWidth: "44ch" }}>
                {stage.summary}
              </p>
              <div className="mt-1 flex flex-wrap gap-x-6 gap-y-2">
                {stage.detail.map((d) => (
                  <span key={d} className="p-meta" style={{ color: "var(--p-cream-70)" }}>
                    {d}
                  </span>
                ))}
              </div>
            </div>

            <figure className="p-media p-media-hover relative min-h-[220px] overflow-hidden">
              <div className="p-media-tone h-full">
                <Img
                  photo={stage.photo}
                  sizes="(max-width: 768px) 100vw, 36vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-scrim p-scrim-card" style={{ opacity: 0.6 }} />
            </figure>
          </Reveal>
        ))}
        <div style={{ borderTop: "1px solid var(--p-hairline)" }} />
      </div>
    </Shell>
  );
}

/* --- Elite full-bleed band ------------------------------------------------- */

function EliteBand() {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: "72vh" }}>
      <div className="absolute inset-0">
        <div className="p-media-tone h-full">
          <Img photo={photos.keeperDive} sizes="100vw" className="h-full w-full object-cover" />
        </div>
      </div>
      <div className="p-scrim p-scrim-band" />
      <div
        className="relative mx-auto flex h-full min-h-[72vh] flex-col justify-center gap-8"
        style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)", paddingBlock: "var(--p-bay)", zIndex: "var(--z-media-overlay)" }}
      >
        <div className="p-rule" style={{ maxWidth: 320 }} />
        <Reveal as="h2" variant="mask" className="p-display" style={{ fontSize: "clamp(2.6rem, 8vw, 5rem)", maxWidth: "13ch" }}>
          Where potential
          <br />
          meets the <span style={{ color: "var(--p-gold)" }}>pressure.</span>
        </Reveal>
        <Reveal as="p" className="p-body" style={{ fontSize: "clamp(1.05rem, 1.5vw, 1.25rem)", color: "var(--p-cream)", maxWidth: "46ch" }}>
          The Elite Pathway trains the players who want the next level — conditioning,
          video analysis, and scouted fixtures against the strongest sides in the region.
        </Reveal>
        <div>
          <Link href="/book-trial" className="p-btn p-btn-primary">
            Ask about trials
          </Link>
        </div>
      </div>
    </section>
  );
}

/* --- Coaches --------------------------------------------------------------- */

function Coaches() {
  return (
    <Shell id="coaches">
      <SectionHead
        index="03"
        kicker="The Staff"
        title={<>Coaches who know every player by name</>}
        intro="Certified staff working to a shared curriculum — the same faces, season after season."
      />
      <div
        className="mt-16 grid gap-x-6 gap-y-12"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}
      >
        {coaches.map((coach, i) => (
          <Reveal key={coach.role} delay={i * 90} className="p-media-hover group flex flex-col gap-5">
            <figure className="p-media relative overflow-hidden" style={{ aspectRatio: "3 / 4" }}>
              <div className="p-media-tone h-full">
                <Img
                  photo={coach.photo}
                  sizes="(max-width: 640px) 100vw, 22vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-scrim p-scrim-card" />
              <span
                className="p-numeral absolute left-4 top-4"
                style={{ fontSize: "1.4rem", color: "var(--p-cream)", zIndex: "var(--z-media-overlay)", opacity: 0.55 }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </figure>
            <div className="flex flex-col gap-1.5">
              <h3 className="p-h3">{coach.name}</h3>
              <span className="p-meta" style={{ color: "var(--p-gold)" }}>
                {coach.role}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </Shell>
  );
}

/* --- Venue ----------------------------------------------------------------- */

function Venue() {
  return (
    <Shell id="venue" bg="var(--p-ink-raised)">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal variant="mask" className="order-2 lg:order-1">
          <figure className="p-media p-media-hover relative h-full min-h-[400px]">
            <div className="p-media-tone h-full">
              <Img photo={photos.venue} sizes="(max-width: 1024px) 100vw, 48vw" className="h-full w-full object-cover" />
            </div>
            <div className="p-scrim p-scrim-card" />
            <figcaption
              className="p-meta absolute bottom-6 left-6"
              style={{ zIndex: "var(--z-media-overlay)", color: "var(--p-cream)" }}
            >
              Floodlit · Full-size grass · Matchday-ready
            </figcaption>
          </figure>
        </Reveal>

        <div className="order-1 flex flex-col gap-9 lg:order-2">
          <SectionHead index="04" kicker="The Venue" title={<>Damac Hills, Dubai</>} />
          <Reveal as="p" className="p-body" style={{ fontSize: "1.1rem", color: "var(--p-cream)", lineHeight: 1.65 }}>
            Full-size grass and floodlit pitches, changing facilities and easy parking —
            purpose-built for training, matchdays and holiday camps.
          </Reveal>
          <div className="flex flex-col divide-y" style={{ borderColor: "var(--p-hairline)" }}>
            {[
              ["Location", contact.location],
              ["Call", `${contact.phonePrimary} · ${contact.phoneSecondary}`],
              ["Online", contact.site],
            ].map(([label, value]) => (
              <Reveal key={label} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-8" style={{ borderTop: "1px solid var(--p-hairline)" }}>
                <span className="p-meta" style={{ minWidth: 90 }}>
                  {label}
                </span>
                <span className="p-body" style={{ fontSize: "1rem", color: "var(--p-cream)", margin: 0 }}>
                  {value}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* --- Gallery --------------------------------------------------------------- */

function Gallery() {
  return (
    <Shell id="gallery">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead index="05" kicker="From the Pitch" title={<>Life at the academy</>} />
      </div>
      <a
        href={`https://instagram.com/${contact.instagram}`}
        target="_blank"
        rel="noopener noreferrer"
        className="p-link mt-6 inline-flex"
      >
        @{contact.instagram}
        <span className="p-arrow">→</span>
      </a>

      <div
        className="mt-14 grid auto-rows-[220px] gap-4"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}
      >
        {galleryItems.map((item, i) => (
          <Reveal
            key={i}
            delay={(i % 3) * 80}
            className="p-media p-media-hover group relative"
            style={{
              gridColumn: item.span === "wide" ? "span 2" : undefined,
              gridRow: item.span === "tall" ? "span 2" : undefined,
            }}
          >
            <div className="p-media-tone h-full">
              <Img
                photo={item.photo}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-scrim p-scrim-card" />
            <span
              className="p-meta absolute bottom-4 left-4"
              style={{ zIndex: "var(--z-media-overlay)", color: "var(--p-cream)" }}
            >
              {item.caption}
            </span>
          </Reveal>
        ))}
      </div>
    </Shell>
  );
}

/* --- Partners / Sponsors --------------------------------------------------- */

function Partners() {
  return (
    <Shell id="partners" bg="var(--p-ink-raised)">
      <SectionHead
        index="06"
        kicker="Our Partners"
        title={<>Backed by the community</>}
        intro="Local partners and sponsors who help make the academy possible — alongside football ambassadors who inspire our players."
      />
      <div
        className="mt-14 grid gap-px overflow-hidden"
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          background: "var(--p-hairline)",
          border: "1px solid var(--p-hairline)",
        }}
      >
        {sponsors.map((sponsor, i) => (
          <Reveal
            key={sponsor.name}
            delay={(i % 3) * 80}
            className="flex flex-col items-center justify-center gap-1"
            style={{ background: "var(--p-ink-raised)", minHeight: 132, padding: "1.5rem" }}
            aria-label={sponsor.name}
          >
            <span
              className="p-h3"
              style={{
                color: "var(--p-cream)",
                fontSize: sponsor.name === "Adidas" ? "1.5rem" : "1.35rem",
                fontStyle: sponsor.name === "Adidas" ? "italic" : "normal",
                textTransform: sponsor.name === "Adidas" ? "lowercase" : "uppercase",
              }}
            >
              {sponsor.mark}
            </span>
            {sponsor.detail && (
              <span className="p-meta" style={{ color: "var(--p-cream-50)", fontSize: "0.6rem" }}>
                {sponsor.detail}
              </span>
            )}
          </Reveal>
        ))}
      </div>
      <div className="mt-8">
        <Link href="/partners" className="p-link">
          Meet our sponsors &amp; ambassadors
          <span className="p-arrow">→</span>
        </Link>
      </div>
    </Shell>
  );
}

/* --- Testimonials ---------------------------------------------------------- */

function Testimonials() {
  return (
    <Shell bg="var(--p-ink-raised)" tight>
      <div className="p-rule mb-12" style={{ maxWidth: 420 }} />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {testimonials.map((t, i) => (
          <Reveal key={i} delay={i * 120} className="flex flex-col gap-6">
            <span className="p-numeral" style={{ fontSize: "3rem", color: "var(--p-gold)", lineHeight: 0.6 }}>
              &ldquo;
            </span>
            <p
              className="p-h3"
              style={{ fontFamily: "var(--font-manrope)", fontWeight: 400, textTransform: "none", fontSize: "clamp(1.2rem, 2vw, 1.6rem)", lineHeight: 1.45, letterSpacing: "-0.01em", color: "var(--p-cream)" }}
            >
              {t.quote}
            </p>
            <div className="mt-auto flex items-center gap-3">
              <span className="h-8 w-px" style={{ background: "var(--p-gold)" }} />
              <div className="flex flex-col">
                <span className="p-h3" style={{ fontSize: "0.95rem" }}>
                  {t.name}
                </span>
                <span className="p-meta">{t.meta}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Shell>
  );
}

/* --- Contact CTA ----------------------------------------------------------- */

function ContactCTA() {
  return (
    <section
      id="contact"
      style={{ background: "var(--p-gold)", color: "var(--p-on-gold)", paddingBlock: "var(--p-bay)", scrollMarginTop: 90 }}
    >
      <div className="mx-auto" style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}>
        <div className="flex flex-col items-start gap-9">
          <div className="flex w-full items-center gap-4">
            <span style={{ width: 7, height: 7, background: "var(--p-on-gold)" }} />
            <span className="p-meta" style={{ color: "rgb(18 16 12 / 65%)" }}>
              Book a trial
            </span>
            <span className="h-px flex-1" style={{ background: "rgb(18 16 12 / 22%)" }} />
          </div>
          <Reveal
            as="h2"
            variant="mask"
            className="p-display"
            style={{ fontSize: "clamp(2.8rem, 8.5vw, 5.5rem)", maxWidth: "14ch" }}
          >
            Ready to join the academy?
          </Reveal>
          <p className="p-body" style={{ color: "rgb(18 16 12 / 78%)", maxWidth: "46ch", fontSize: "1.1rem" }}>
            Book a free trial session and see why families across Dubai choose Future
            Talents. One session on the pitch tells you everything.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/book-trial" className="p-btn p-btn-on-gold">
              Book a free trial
            </Link>
            <a href={`tel:${contact.phonePrimary.replace(/\s/g, "")}`} className="p-btn p-btn-ghost-dark">
              Call {contact.phonePrimary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
