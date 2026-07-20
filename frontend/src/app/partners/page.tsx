import type { Metadata } from "next";
import Link from "next/link";
import { AcademyHeader } from "@/components/academy-header";
import { AmbassadorCard } from "@/components/ambassador-card";
import { SponsorsStrip } from "@/components/sponsors-strip";

export const metadata: Metadata = {
  title: "Sponsors & Ambassadors | Future Talents Academy",
  description:
    "Meet the sponsors and football ambassadors supporting Future Talents Academy in Dubai.",
};

const ambassadors = [
  {
    name: "Madjid Bougherra",
    initials: "MB",
    bio: "One of the ambassadors of Future Talents Academy is the current football manager of Algeria A' National Team and a former professional football player of the same team with 70 international caps and, and he served as team's captain for the 2014 FIFA World Cup.",
  },
  {
    name: "Islam Slimani",
    initials: "IS",
    bio: "Islam Slimani, the ambassador for Future Talent Academy, is an active professional footballer currently playing for Coritiba in Brazil. With a storied career, he has been Algeria's all-time leading scorer, and his experience in top leagues such as the Premier League and Ligue 1 brings invaluable insights and inspiration to our young talents.",
  },
] as const;

export default function PartnersPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#0e0d0c] text-[#f7f5f0]">
      <AcademyHeader />

      <section className="relative overflow-hidden border-b border-white/10 px-6 py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(205,164,90,0.17),transparent_32%)]" />
        <div className="absolute -right-20 top-10 size-[360px] rounded-full border border-gold/10" />
        <div className="absolute -right-4 top-24 size-[230px] rounded-full border border-gold/10" />
        <div className="relative mx-auto max-w-[1320px]">
          <span className="font-display text-[13px] font-medium uppercase tracking-[0.16em] text-gold">
            The team behind the team
          </span>
          <h1 className="mt-5 max-w-[12ch] font-display text-[clamp(48px,9vw,112px)] font-bold uppercase leading-[0.9] tracking-[-0.025em]">
            Sponsors &amp; Ambassadors
          </h1>
          <p className="mt-8 max-w-[58ch] text-base leading-[1.75] text-white/60 sm:text-lg">
            Proudly supported by partners and football leaders who share our
            commitment to developing the next generation of talent.
          </p>
        </div>
      </section>

      <section id="sponsors" className="bg-black px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="font-display text-[13px] font-medium uppercase tracking-[0.16em] text-gold">
                Our Sponsors
              </span>
              <h2 className="mt-3 font-display text-[clamp(32px,5vw,52px)] font-bold uppercase leading-none">
                Partners in our mission
              </h2>
            </div>
            <p className="max-w-[42ch] text-sm leading-[1.7] text-white/50">
              Organizations helping us create more opportunities for young
              footballers to learn, compete, and grow.
            </p>
          </div>
          <SponsorsStrip />
        </div>
      </section>

      <section id="ambassadors" className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-12 text-center sm:mb-16">
            <span className="font-display text-[13px] font-medium uppercase tracking-[0.16em] text-gold">
              Our Ambassadors
            </span>
            <h2 className="mt-3 font-display text-[clamp(34px,6vw,62px)] font-bold uppercase leading-none">
              Experience that inspires
            </h2>
          </div>

          <div className="flex flex-col gap-8 sm:gap-12">
            {ambassadors.map((ambassador, index) => (
              <AmbassadorCard
                bio={ambassador.bio}
                initials={ambassador.initials}
                key={ambassador.name}
                name={ambassador.name}
                reverse={index % 2 === 1}
              />
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black px-6 py-8">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 text-sm text-white/45">
          <span>© 2026 Future Talents Academy</span>
          <Link className="font-semibold text-gold hover:text-[#e0b563]" href="/">
            Back to home →
          </Link>
        </div>
      </footer>
    </main>
  );
}
