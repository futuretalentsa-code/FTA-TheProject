import type { Metadata } from "next";
import { MarketingShell } from "../components/shell";
import { getPublicContact } from "@/lib/public-content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
import { TrialForm } from "../components/trial-form";
import { Reveal } from "../components/parts";

export const metadata: Metadata = {
  title: "Book a Trial | Future Talents Academy",
  description:
    "Register for a football trial with Future Talents Academy in Damac Hills, Dubai.",
};

export default async function BookTrialPage() {
  const contact = await getPublicContact();
  return (
    <MarketingShell contact={contact}>
      <main>
        <section
          style={{
            paddingTop: "calc(76px + clamp(2.5rem, 7vw, 5rem))",
            paddingBottom: "clamp(2.5rem, 6vw, 4rem)",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}>
            <div className="p-rule" style={{ maxWidth: 340, marginBottom: "1.5rem" }} />
            <span className="p-meta" style={{ color: "var(--p-gold)" }}>
              Future Talents Academy · Dubai
            </span>
            <Reveal as="h1" variant="mask" className="p-display" style={{ marginTop: "1rem", maxWidth: "11ch" }}>
              Book a trial
            </Reveal>
            <p className="p-body" style={{ marginTop: "1.5rem", maxWidth: "52ch" }}>
              Take the first step in your player&apos;s football journey. Complete the form
              below and our academy team will help arrange the right trial session.
            </p>
          </div>
        </section>

        <section style={{ paddingBottom: "var(--p-bay)" }}>
          <div className="mx-auto" style={{ maxWidth: 900, paddingInline: "var(--p-gutter)" }}>
            <TrialForm />
          </div>
        </section>
      </main>
    </MarketingShell>
  );
}
