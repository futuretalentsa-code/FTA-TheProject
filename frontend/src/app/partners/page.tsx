import type { Metadata } from "next";
import { MarketingShell } from "../components/shell";
import { Reveal } from "../components/parts";
import { ambassadors } from "../components/content";
import { AmbassadorCard } from "../components/ambassador-card";
import { SponsorsStrip } from "../components/sponsors-strip";
import { getPublicSponsors, getPublicContact } from "@/lib/public-content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sponsors & Ambassadors | Future Talents Academy",
  description:
    "Meet the sponsors and football ambassadors supporting Future Talents Academy in Dubai.",
};

export default async function PartnersPage() {
  const [sponsors, contact] = await Promise.all([getPublicSponsors(), getPublicContact()]);
  return (
    <MarketingShell contact={contact}>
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

            <SponsorsStrip className="mt-12" sponsors={sponsors} />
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

            <div className="mt-14 grid gap-7">
              {ambassadors.map((ambassador, index) => (
                <AmbassadorCard
                  ambassador={ambassador}
                  delay={index * 100}
                  key={ambassador.name}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
    </MarketingShell>
  );
}
