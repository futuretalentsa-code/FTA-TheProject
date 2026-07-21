import type { Metadata } from "next";
import { getPublicContact } from "@/lib/public-content";
import { MarketingShell } from "../components/shell";
import { Reveal } from "../components/parts";
import { StaffCard } from "../components/staff-card";
import { staffData } from "../components/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Staff | Future Talents Academy",
  description:
    "Meet the certified leadership, technical staff, specialists, and support team at Future Talents Academy in Dubai.",
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8 flex items-center gap-5 sm:mb-10">
      <h2 className="p-meta shrink-0 text-fta-gold">{children}</h2>
      <span className="h-px flex-1 bg-gradient-to-r from-fta-gold/50 via-fta-gold/15 to-transparent" />
    </div>
  );
}

export default async function StaffPage() {
  const contact = await getPublicContact();

  return (
    <MarketingShell contact={contact}>
      <main className="bg-[#0b0a09] text-white">
        <section className="relative isolate overflow-hidden px-5 pb-20 pt-36 sm:px-6 sm:pb-28 sm:pt-44">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_22%,rgba(205,164,90,0.14),transparent_27%),repeating-linear-gradient(135deg,transparent_0,transparent_24px,rgba(255,255,255,0.015)_24px,rgba(255,255,255,0.015)_48px)]"
          />
          <div className="mx-auto max-w-[1400px]">
            <div className="p-rule mb-10 max-w-[460px]" />
            <Reveal
              as="h1"
              className="font-display text-[clamp(4.5rem,13vw,10rem)] font-bold uppercase leading-[0.82] tracking-[-0.04em] text-fta-gold"
              variant="mask"
            >
              The Staff
            </Reveal>
            <Reveal
              as="p"
              className="mt-9 max-w-[54ch] text-[clamp(1.05rem,1.8vw,1.35rem)] leading-[1.7] text-white/65"
              delay={100}
            >
              Certified staff working to a shared curriculum — the same faces,
              season after season.
            </Reveal>
          </div>
        </section>

        <section className="border-t border-white/10 bg-[#141210] px-5 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-[1400px]">
            <SectionHeading>Leadership</SectionHeading>
            <div className="mx-auto max-w-[900px]">
              {staffData.leadership.map((member) => (
                <StaffCard
                  key={member.role}
                  member={member}
                  variant="leadership"
                />
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-[1400px]">
            <SectionHeading>Technical Staff</SectionHeading>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {staffData.technical.map((member, index) => (
                <StaffCard
                  delay={index * 80}
                  key={member.role}
                  member={member}
                  variant="technical"
                />
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#141210] px-5 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-[1400px]">
            <SectionHeading>Specialists &amp; Support</SectionHeading>
            <div className="grid gap-6 lg:grid-cols-2">
              {staffData.specialists.map((member, index) => (
                <StaffCard
                  delay={index * 80}
                  key={member.role}
                  member={member}
                  variant="specialist"
                />
              ))}
            </div>
          </div>
        </section>
      </main>
    </MarketingShell>
  );
}
