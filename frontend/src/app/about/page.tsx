import type { Metadata } from "next";
import { MarketingShell } from "../components/shell";
import { getPublicContact } from "@/lib/public-content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
import { Img, Reveal } from "../components/parts";
import { photos, type Photo } from "../components/content";

export const metadata: Metadata = {
  title: "Who We Are | Future Talents Academy",
  description:
    "Learn about Future Talents Academy's mission, values, and youth football development program in Dubai.",
};

function ImagePlaceholder({
  label,
  photo,
  className = "",
}: {
  label: string;
  photo?: Photo;
  className?: string;
}) {
  return (
    <div
      aria-label={label}
      className={`group relative overflow-hidden rounded-[14px] border border-white/10 bg-[#201e1a] ${className}`}
      role="img"
    >
      {photo ? (
        <Img
          className="absolute inset-0 h-full w-full object-cover grayscale-[0.15] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
          photo={photo}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      ) : (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_0%,transparent_46%,rgba(205,164,90,0.12)_47%,transparent_48%),repeating-linear-gradient(135deg,#201e1a_0,#201e1a_18px,#28251f_18px,#28251f_36px)] transition-transform duration-700 ease-out group-hover:scale-105" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
      <span className="absolute bottom-5 left-5 border-l-2 border-fta-gold pl-3 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">
        {label}
      </span>
    </div>
  );
}

function SectionHeading({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-12 flex items-end gap-4 border-b border-white/10 pb-5 sm:mb-16">
      <span className="font-display text-4xl font-bold leading-none text-fta-gold/70">
        {number}
      </span>
      <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-bold uppercase leading-none text-fta-gold">
        {children}
      </h2>
    </div>
  );
}

const values = [
  "Commitment",
  "Desire",
  "Integrity",
  "Responsibility",
  "Honor",
  "Teamwork",
] as const;

export default async function AboutPage() {
  const contact = await getPublicContact();
  return (
    <MarketingShell contact={contact}>
      <main className="bg-[#0b0a09] text-white">
        <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden px-5 pb-20 pt-32 sm:px-6 sm:pt-40">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(205,164,90,0.12),transparent_34%),repeating-linear-gradient(135deg,transparent_0,transparent_22px,rgba(255,255,255,0.015)_22px,rgba(255,255,255,0.015)_44px)]" />
          <div className="absolute inset-x-5 top-1/2 -z-10 hidden h-px bg-white/10 md:block" />
          <div className="mx-auto grid w-full max-w-[1400px] items-center gap-8 md:grid-cols-[minmax(180px,0.8fr)_minmax(320px,1.4fr)_minmax(180px,0.8fr)] md:gap-5">
            <Reveal className="hidden aspect-[4/5] md:block" variant="mask">
              <ImagePlaceholder
                label="Academy in action"
                photo={photos.aboutAction}
                className="h-full"
              />
            </Reveal>

            <div className="relative z-10 flex flex-col items-center text-center">
              <span className="p-meta text-fta-gold">Football Academy</span>
              <Reveal
                as="h1"
                className="mt-5 font-display text-[clamp(3.7rem,10vw,9rem)] font-bold uppercase leading-[0.8] tracking-[-0.04em] text-white"
                variant="mask"
              >
                Future Talents Academy
              </Reveal>
              <p className="mt-9 max-w-[32ch] font-display text-[clamp(1rem,2vw,1.35rem)] font-semibold uppercase leading-[1.15] tracking-[0.08em] text-white/70">
                Unleashing the future of football developing talents, on and off
                the pitch.
              </p>
            </div>

            <Reveal className="aspect-[4/5]" variant="mask">
              <ImagePlaceholder
                label="Players developing"
                photo={photos.aboutDeveloping}
                className="h-full"
              />
            </Reveal>
          </div>
        </section>

        <section className="bg-[#141210] px-5 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-[1200px]">
            <SectionHeading number="01">Our Profile</SectionHeading>
            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
              <Reveal className="aspect-[16/10] lg:aspect-[4/3]" variant="mask">
                <ImagePlaceholder
                  label="Our academy profile"
                  photo={photos.aboutProfile}
                  className="h-full"
                />
              </Reveal>
              <div className="flex flex-col gap-7">
                <Reveal as="p" className="p-body text-white/70">
                  Future Talents Academy is a sports academy committed to
                  uncovering and unleashing the athletic talent of our youth and
                  homegrown population in Dubai, U.A.E. The academy was formed to
                  give these individuals the power and access to a legitimately
                  playing professionally and an advanced level of coaching
                  available.
                </Reveal>
                <Reveal as="p" className="p-body text-white/70">
                  Our method embraces the concept of playing barefoot, a training
                  without footwear to unearth the true potentials of a player in
                  a competitive but ultimately enjoyable learning environment
                  and encourage our players to express the pitch with natural
                  real flair.
                </Reveal>
                <div className="h-px w-28 bg-fta-gold" />
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-[1200px]">
            <SectionHeading number="02">
              Talent Identification and Development Program
            </SectionHeading>
            <Reveal className="aspect-[16/6] min-h-[220px]" variant="mask">
              <ImagePlaceholder
                label="Talent development session"
                photo={photos.aboutTalentDev}
                className="h-full"
              />
            </Reveal>

            <div className="relative isolate z-10 mx-auto mt-16 max-w-[900px] overflow-visible">
              <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 hidden h-px w-[80%] -translate-x-1/2 -translate-y-1/2 bg-fta-gold/25 md:block" />
              <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 hidden h-[80%] w-px -translate-x-1/2 -translate-y-1/2 bg-fta-gold/25 md:block" />
              <div className="relative isolate z-10 grid gap-4 overflow-visible sm:grid-cols-2 md:grid-cols-3">
                {values.map((value, index) => (
                  <div className="group relative z-0 hover:z-50" key={value}>
                    <Reveal delay={index * 70}>
                      <div className="relative flex min-h-[132px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-fta-sidebar-bg px-5 text-center backdrop-blur-sm transition-all duration-300 group-hover:scale-[1.0] group-hover:border-fta-gold group-hover:shadow-xl">
                        <span className="mb-3 flex size-8 items-center justify-center rounded-full border border-fta-gold/50 font-display text-sm font-bold text-fta-gold transition-all duration-500 ease-out group-hover:bg-fta-gold group-hover:text-black">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-[16px] font-semibold uppercase tracking-[0.08em] text-white">
                          {value}
                        </span>
                      </div>
                    </Reveal>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#141210] px-5 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-[1200px]">
            <SectionHeading number="03">The Academy Program</SectionHeading>
            <Reveal as="p" className="p-body mb-16 max-w-[72ch] text-white/70">
              Future Talents Academy is divided into three (3) ability groups
              that offer both tactical and technical training in game based
              coaching. The program is tailor made for children aged 4 to 18
              years old.
            </Reveal>

            <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
              <div className="border-b border-fta-gold/25 p-7 sm:p-10">
                <span className="p-meta text-fta-gold">Group 01 · Ages 3-7</span>
                <h3 className="mt-3 font-display text-[clamp(2rem,5vw,3.8rem)] font-bold uppercase leading-none text-white">
                  Developmental / Happy Feet
                </h3>
              </div>
              <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-2 lg:gap-14">
                <div className="flex flex-col gap-6">
                  <p className="p-body text-white/70">
                    Our academy offers a kick start program called Happy Feet
                    which aimed the 3-5 age group. It is the perfect warm up
                    training for the Developmental program starting at these
                    ages. The focus of the Happy Feet program is object
                    manipulation and familiarity, hand-eye coordination, basic
                    balance and stability. Also encouraging the players to play
                    in barefoot.
                  </p>
                  <div className="h-px w-20 bg-fta-gold" />
                </div>
                <div className="flex flex-col gap-6">
                  <ImagePlaceholder
                    label="Happy Feet training"
                    photo={photos.aboutHappyFeet}
                    className="aspect-[16/8]"
                  />
                  <p className="p-body text-white/70">
                    The Developmentale stage is the next level up and is suitable
                    for children aged 4-7 years of age. At this stage, students
                    are taught a variety of drills and practices that develop a
                    child&apos;s fundamental fine motor skills, such as balance,
                    agility, coordination,
                  </p>
                  <p className="text-sm leading-7 text-white/35">
                    [Additional developmental program details to be added.]
                  </p>
                </div>
              </div>
            </article>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {[
                ["Group 02", "Ability group details", "Program information coming soon."],
                ["Group 03", "Advanced development", "Program information coming soon."],
              ].map(([group, title, text]) => (
                <article
                  className="rounded-2xl border border-white/10 bg-black/20 p-7 sm:p-9"
                  key={group}
                >
                  <span className="p-meta text-fta-gold">{group}</span>
                  <h3 className="mt-3 font-display text-2xl font-bold uppercase text-white">
                    {title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/40">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </MarketingShell>
  );
}
