import type { Metadata } from "next";
import { MarketingShell } from "../prototype/shell";
import { Reveal } from "../prototype/parts";
import { ambassadors, sponsors } from "../prototype/content";

export const metadata: Metadata = {
  title: "Sponsors & Ambassadors | Future Talents Academy",
  description:
    "Meet the sponsors and football ambassadors supporting Future Talents Academy in Dubai.",
};

export default function PartnersPage() {
  return (
    <MarketingShell>
      <main>
        {/* Hero */}
        <section
          style={{
            paddingTop: "calc(76px + clamp(2.5rem, 7vw, 5rem))",
            paddingBottom: "clamp(3rem, 7vw, 5.5rem)",
            borderBottom: "1px solid var(--p-hairline)",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}>
            <div className="p-rule" style={{ maxWidth: 340, marginBottom: "1.5rem" }} />
            <span className="p-meta" style={{ color: "var(--p-gold)" }}>
              The team behind the team
            </span>
            <Reveal as="h1" variant="mask" className="p-display" style={{ marginTop: "1rem", maxWidth: "12ch" }}>
              Sponsors &amp; ambassadors
            </Reveal>
            <p className="p-body" style={{ marginTop: "1.5rem", maxWidth: "56ch" }}>
              Proudly supported by partners and football leaders who share our commitment
              to developing the next generation of talent.
            </p>
          </div>
        </section>

        {/* Sponsors */}
        <section id="sponsors" style={{ background: "var(--p-ink-raised)", paddingBlock: "var(--p-bay)" }}>
          <div className="mx-auto" style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}>
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
              <div className="flex flex-col gap-3">
                <div className="p-rule" style={{ maxWidth: 260 }} />
                <span className="p-meta" style={{ color: "var(--p-gold)" }}>
                  Our sponsors
                </span>
                <h2 className="p-h2" style={{ maxWidth: "16ch" }}>
                  Partners in our mission
                </h2>
              </div>
              <p className="p-body" style={{ maxWidth: "40ch" }}>
                Organizations helping us create more opportunities for young footballers to
                learn, compete, and grow.
              </p>
            </div>

            <div
              className="mt-14 grid gap-px overflow-hidden"
              style={{
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                background: "var(--p-hairline)",
                border: "1px solid var(--p-hairline)",
              }}
            >
              {sponsors.map((sponsor, i) => (
                <Reveal
                  key={sponsor.name}
                  delay={(i % 3) * 80}
                  className="flex flex-col items-center justify-center gap-1.5"
                  style={{ background: "var(--p-ink-raised)", minHeight: 160, padding: "1.75rem" }}
                  aria-label={sponsor.name}
                >
                  <span
                    className="p-h3"
                    style={{
                      color: "var(--p-cream)",
                      fontSize: sponsor.name === "Adidas" ? "1.9rem" : "1.7rem",
                      fontStyle: sponsor.name === "Adidas" ? "italic" : "normal",
                      textTransform: sponsor.name === "Adidas" ? "lowercase" : "uppercase",
                    }}
                  >
                    {sponsor.mark}
                  </span>
                  {sponsor.detail && (
                    <span className="p-meta" style={{ color: "var(--p-cream-50)", fontSize: "0.62rem" }}>
                      {sponsor.detail}
                    </span>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Ambassadors */}
        <section id="ambassadors" style={{ paddingBlock: "var(--p-bay)" }}>
          <div className="mx-auto" style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}>
            <div className="flex flex-col gap-3">
              <div className="p-rule" style={{ maxWidth: 260 }} />
              <span className="p-meta" style={{ color: "var(--p-gold)" }}>
                Our ambassadors
              </span>
              <h2 className="p-h2" style={{ maxWidth: "16ch" }}>
                Experience that inspires
              </h2>
            </div>

            <div className="mt-16 flex flex-col">
              {ambassadors.map((amb) => (
                <Reveal
                  key={amb.name}
                  className="grid items-start gap-6 border-t md:grid-cols-[10rem_1fr] md:gap-12"
                  style={{ borderColor: "var(--p-hairline)", paddingBlock: "clamp(2rem, 4vw, 3.25rem)" }}
                >
                  <div
                    className="grid place-items-center"
                    style={{
                      width: 120,
                      height: 120,
                      border: "1px solid var(--p-gold-dim)",
                      background: "var(--p-ink-raised)",
                    }}
                  >
                    <span className="p-numeral" style={{ fontSize: "3rem", color: "var(--p-gold)" }}>
                      {amb.initials}
                    </span>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                      <span className="p-meta" style={{ color: "var(--p-gold)" }}>
                        {amb.role}
                      </span>
                      <h3 className="p-h2" style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}>
                        {amb.name}
                      </h3>
                    </div>
                    <p className="p-body" style={{ maxWidth: "62ch" }}>
                      {amb.bio}
                    </p>
                  </div>
                </Reveal>
              ))}
              <div style={{ borderTop: "1px solid var(--p-hairline)" }} />
            </div>
          </div>
        </section>
      </main>
    </MarketingShell>
  );
}
