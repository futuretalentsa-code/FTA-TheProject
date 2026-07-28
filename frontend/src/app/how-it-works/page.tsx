import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "../components/shell";
import { getPublicContact } from "@/lib/public-content";
import { Img, Reveal } from "../components/parts";
import { photos } from "../components/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "How Trials Work | Future Talents Academy",
  description:
    "How a trial at Future Talents Academy works — from your registration, to the call, to the session itself, and what happens after it. Plus how to register.",
};

/* The four stages between sending a registration and joining a group. */
const stages = [
  {
    step: "01",
    title: "You register",
    body:
      "Everything starts with the trial form. You tell us who the player is, their age, their experience, and how to reach you. It takes a few minutes and there is nothing to pay at this point.",
  },
  {
    step: "02",
    title: "We read it",
    body:
      "Every registration is read by the academy team — not filtered by a machine. We look at the player's age and experience to work out which group and which session would actually suit them.",
  },
  {
    step: "03",
    title: "We call you",
    body:
      "We phone or message you on the number you gave us to arrange a trial session: a date, a time, and what to bring. The trial is the real thing — your player trains with the group that fits their age.",
  },
  {
    step: "04",
    title: "The coaches decide",
    body:
      "Our coaches watch the session and make a call. Either your player joins a group straight away, or we tell you exactly what needs work first — and how we would get them there.",
  },
] as const;

/* The two honest outcomes of a trial. Neither one is a door closing. */
const outcomes = [
  {
    label: "Outcome A",
    title: "You're in",
    body:
      "If the coaches see the level they are looking for, your player is offered a place in the group that matches their age and ability. We confirm the schedule, the kit, and the fees, and training starts.",
  },
  {
    label: "Outcome B",
    title: "We build you up",
    body:
      "If they are not there yet, that is not a rejection. The coaches tell you what is missing — technique, fitness, confidence, game understanding — and where we would place your player to develop it. Plenty of our players joined this way.",
  },
] as const;

/* Registering, reduced to what the parent actually has to do. */
const howToRegister = [
  {
    step: "01",
    title: "Open the trial form",
    body: "One page, no account to create.",
  },
  {
    step: "02",
    title: "Fill in the player and guardian details",
    body:
      "Player name, date of birth, and experience; your name, relationship, phone, and email so we can reach you.",
  },
  {
    step: "03",
    title: "Send it and wait for our call",
    body:
      "You'll see a confirmation on screen. The academy team takes it from there and contacts you to book the session.",
  },
] as const;

export default async function HowItWorksPage() {
  const contact = await getPublicContact();

  return (
    <MarketingShell contact={contact}>
      <main>
        {/* --- Intro ------------------------------------------------------ */}
        <section
          style={{
            paddingTop: "calc(76px + clamp(2.5rem, 7vw, 5rem))",
            paddingBottom: "clamp(2.5rem, 6vw, 4rem)",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}>
            <div className="p-rule" style={{ maxWidth: 340, marginBottom: "1.5rem" }} />
            <span className="p-meta" style={{ color: "var(--p-gold)" }}>
              Trials · Ages 4–18 · Damac Hills, Dubai
            </span>
            <Reveal as="h1" variant="mask" className="p-display" style={{ marginTop: "1rem", maxWidth: "12ch" }}>
              How it works
            </Reveal>
            <p className="p-body" style={{ marginTop: "1.5rem", maxWidth: "58ch" }}>
              You don&apos;t sign up for a place at Future Talents Academy — you sign up for a
              trial. Here is exactly what happens between the moment you send the form and the
              moment your player walks onto the pitch, with nothing hidden in between.
            </p>
          </div>
        </section>

        {/* --- The four stages -------------------------------------------- */}
        <section style={{ background: "var(--p-ink-raised)", paddingBlock: "var(--p-bay)" }}>
          <div className="mx-auto" style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}>
            <Reveal as="h2" variant="mask" className="p-h2" style={{ maxWidth: "18ch" }}>
              From your form to the pitch
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16">
              {stages.map((stage, i) => (
                <Reveal key={stage.step} delay={i * 80}>
                  <article
                    className="flex h-full flex-col gap-4 p-7 sm:p-9"
                    style={{
                      background: "var(--p-ink)",
                      border: "1px solid var(--p-hairline)",
                      borderRadius: 16,
                    }}
                  >
                    <span className="p-numeral" style={{ color: "var(--p-gold)", fontSize: "2rem", lineHeight: 1 }}>
                      {stage.step}
                    </span>
                    <h3 className="p-h3">{stage.title}</h3>
                    <p className="p-body" style={{ fontSize: "1rem" }}>
                      {stage.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* --- After the trial -------------------------------------------- */}
        <section style={{ paddingBlock: "var(--p-bay)" }}>
          <div className="mx-auto" style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}>
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
              <Reveal variant="mask">
                <figure className="p-media p-media-hover relative h-full min-h-[340px]">
                  <div className="p-media-tone h-full">
                    <Img
                      photo={photos.touchline}
                      sizes="(max-width: 1024px) 100vw, 46vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-scrim p-scrim-card" />
                  <figcaption
                    className="p-meta absolute bottom-6 left-6"
                    style={{ zIndex: "var(--z-media-overlay)", color: "var(--p-cream)" }}
                  >
                    Every trial ends with an honest answer
                  </figcaption>
                </figure>
              </Reveal>

              <div className="flex flex-col gap-8">
                <Reveal as="h2" variant="mask" className="p-h2" style={{ maxWidth: "16ch" }}>
                  After the trial
                </Reveal>
                <Reveal as="p" className="p-body" style={{ maxWidth: "52ch" }}>
                  There are only two ways a trial ends, and we tell you which one it is. We
                  don&apos;t leave families guessing.
                </Reveal>

                <div className="grid gap-5">
                  {outcomes.map((outcome, i) => (
                    <Reveal key={outcome.title} delay={i * 90}>
                      <article
                        className="flex flex-col gap-3 p-7"
                        style={{
                          background: "var(--p-ink-raised)",
                          borderLeft: "2px solid var(--p-gold)",
                          borderRadius: 12,
                        }}
                      >
                        <span className="p-meta" style={{ color: "var(--p-gold)" }}>
                          {outcome.label}
                        </span>
                        <h3 className="p-h3">{outcome.title}</h3>
                        <p className="p-body" style={{ fontSize: "1rem" }}>
                          {outcome.body}
                        </p>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- How to register + CTA --------------------------------------- */}
        <section style={{ background: "var(--p-ink-raised)", paddingBlock: "var(--p-bay)" }}>
          <div className="mx-auto" style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}>
            <div className="p-rule" style={{ maxWidth: 260, marginBottom: "1.5rem" }} />
            <Reveal as="h2" variant="mask" className="p-h2" style={{ maxWidth: "16ch" }}>
              How to register
            </Reveal>

            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {howToRegister.map((item, i) => (
                <Reveal as="li" key={item.step} delay={i * 80}>
                  <div className="flex h-full flex-col gap-3">
                    <span className="p-numeral" style={{ color: "var(--p-gold)", fontSize: "1.6rem", lineHeight: 1 }}>
                      {item.step}
                    </span>
                    <div className="h-px w-16" style={{ background: "var(--p-gold)" }} />
                    <h3 className="p-h3" style={{ fontSize: "1.15rem" }}>
                      {item.title}
                    </h3>
                    <p className="p-body" style={{ fontSize: "0.98rem" }}>
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <div className="mt-14 flex flex-wrap items-center gap-4">
              <Link href="/book-trial" className="p-btn p-btn-primary">
                Go to the trial form
              </Link>
              <Link href="/contact" className="p-btn">
                Still have a question?
              </Link>
            </div>
          </div>
        </section>
      </main>
    </MarketingShell>
  );
}
