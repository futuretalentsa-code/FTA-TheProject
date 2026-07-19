import { AcademyHeader } from "@/components/academy-header";
import Image from "next/image";
import Link from "next/link";
import ftaLogo from "@/assets/icons/FTAlogo.jpg";
import instagramLogo from "@/assets/icons/instagram.png";
import twitterLogo from "@/assets/icons/twitter.png";
import { SponsorsStrip } from "@/components/sponsors-strip";
import { StaffCard, type StaffMember } from "@/components/staff-card";

const programs = [
  {
    age: "4–6",
    name: "Little Talents",
    description: "First touches, coordination, and the joy of the game.",
  },
  {
    age: "7–9",
    name: "Foundation",
    description: "Core technique and game understanding begin here.",
  },
  {
    age: "10–13",
    name: "Development",
    description: "Tactical growth and competitive league play.",
  },
  {
    age: "14–18",
    name: "Elite Pathway",
    description: "High-performance training for serious players.",
  },
] as const;

const staffData = {
  leadership: [
    {
      name: "[Founder Name]",
      role: "Founder & CEO",
      imageUrl: "/images/coaches/coach-placeholder.svg",
      bio: "Guides the academy's vision, culture, and long-term mission to create meaningful football pathways for young players in Dubai.",
    },
  ],
  technical: [
    {
      name: "[Head Coach Name]",
      role: "Head Coach",
      imageUrl: "/images/coaches/coach-placeholder.svg",
      bio: "Leads the academy's coaching methodology and ensures every age group follows a clear, progressive development pathway.",
    },
    {
      name: "[Coach Name]",
      role: "Senior Coach",
      imageUrl: "/images/coaches/coach-placeholder.svg",
      bio: "Builds technically confident players through purposeful sessions focused on decision-making, movement, and game understanding.",
    },
    {
      name: "[Coach Name]",
      role: "Foundation Coach",
      imageUrl: "/images/coaches/coach-placeholder.svg",
      bio: "Creates an energetic learning environment that develops strong fundamentals, confidence, and a lasting love of football.",
    },
    {
      name: "[Coach Name]",
      role: "Goalkeeping Coach",
      imageUrl: "/images/coaches/coach-placeholder.svg",
      bio: "Provides specialist training in positioning, handling, distribution, communication, and match-ready decision-making.",
    },
  ],
  specialists: [
    {
      name: "[Specialist Name]",
      role: "Baby Group Specialist",
      imageUrl: "/images/coaches/coach-placeholder.svg",
      bio: "Introduces our youngest players to movement and the ball through welcoming, age-appropriate sessions built around play.",
    },
    {
      name: "[Staff Name]",
      role: "Media Manager",
      imageUrl: "/images/coaches/coach-placeholder.svg",
      bio: "Captures academy life and shares the stories, milestones, and matchday moments that connect our football community.",
    },
    {
      name: "[Staff Name]",
      role: "Admin Assistant",
      imageUrl: "/images/coaches/coach-placeholder.svg",
      bio: "Supports players and families with registrations, schedules, communications, and the details that keep the academy moving.",
    },
    {
      name: "[Staff Name]",
      role: "Operations Coordinator",
      imageUrl: "/images/coaches/coach-placeholder.svg",
      bio: "Coordinates training logistics, matchday requirements, and academy operations across every program and age group.",
    },
  ],
} satisfies Record<"leadership" | "technical" | "specialists", StaffMember[]>;

const gallery = [
  "Portraits",
  "Camp 24/25",
  "DOFA League",
  "YFL League",
  "Beach Sessions",
  "Bare Foot",
] as const;

const testimonials = Array.from({ length: 3 }, () => ({
  quote: "[Placeholder — add a real parent testimonial here.]",
  name: "Academy Parent",
}));

const pillars = [
  {
    title: "Certified Coaches",
    description: "Qualified staff focused on technique and character.",
  },
  {
    title: "Structured Pathway",
    description: "Clear progression from first steps to elite level.",
  },
  {
    title: "Competitive Leagues",
    description: "Regular fixtures across Dubai and the region.",
  },
  {
    title: "Family Community",
    description: "A welcoming club atmosphere for players and parents.",
  },
] as const;

const tickerItems = [
  "DOFA League",
  "YFL League",
  "Camp 24/25",
  "Beach Sessions",
  "Bare Foot Challenge",
  "Street Foot Challenge",
  "Talents in Action",
] as const;

function MediaPlaceholder({
  children,
  variant = "dark",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={`${variant === "light" ? "placeholder-light" : "placeholder-dark"
        } flex items-center justify-center text-center ${className}`}
    >
      <span
        className={`px-4 font-mono text-[11px] leading-5 ${variant === "light" ? "text-[#8a7f66]" : "text-white/35"
          }`}
      >
        {children}
      </span>
    </div>
  );
}

function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div
      className={`font-display text-[13px] font-medium uppercase ${light ? "text-[#a3812f]" : "text-gold"
        }`}
    >
      {children}
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  const size = compact ? "size-[42px]" : "size-[46px]";

  return (
    <div className="flex items-center gap-3">
      <Image
        alt="Future Talents Academy logo"
        className={`${size} shrink-0 rounded-full object-cover`}
        src={ftaLogo}
      />
      <span className="font-display text-sm font-semibold uppercase leading-[1.15]">
        Future Talents
        <br />
        <span className="text-[10px] text-gold">Academy</span>
      </span>
    </div>
  );
}

export default function Home() {
  const tickerLoop = [...tickerItems, ...tickerItems];

  return (
    <main className="relative min-h-screen bg-[#0e0d0c] text-[#f7f5f0]">
      <AcademyHeader />

      <section
        id="home"
        className="hero-stripes relative flex min-h-[88vh] scroll-mt-[74px] items-end"
      >
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="px-6 text-center font-mono text-xs text-white/35">
            [ hero photo — players training on the pitch, Damac Hills ]
          </span>
        </div>
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto flex w-full max-w-[1320px] flex-col gap-[22px] px-6 pb-[72px]">
          <SectionLabel>Dubai, UAE · Damac Hills</SectionLabel>
          <h1 className="max-w-[16ch] font-display text-[clamp(42px,8vw,104px)] font-bold uppercase leading-[0.98]">
            Build Your Game.
            <br />
            Build Your Future.
          </h1>
          <p className="max-w-[52ch] text-[clamp(15px,1.6vw,19px)] leading-[1.6] text-white/80">
            A structured football pathway for players aged 4–18 — certified
            coaching, competitive leagues, and a community that plays for more
            than the scoreline.
          </p>
          <div className="mt-2 flex flex-wrap gap-3.5">
            <Link
              className="button button-gold button-large"
              href="/book-trial"
            >
              Book a Trial
            </Link>
            <a className="button button-large button-outline" href="#programs">
              View Programs
            </a>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-black/10 bg-gold py-3.5 text-[#161310]">
        <div className="ticker-track flex w-max">
          {tickerLoop.map((item, index) => (
            <span
              className="flex items-center gap-[22px] whitespace-nowrap px-[22px] font-display text-[15px] font-semibold uppercase"
              key={`${item}-${index}`}
            >
              {item} <span className="opacity-50">★</span>
            </span>
          ))}
        </div>
      </div>

      <section
        id="about"
        className="scroll-mt-[74px] bg-[#f4efe4] px-6 py-[100px] text-[#181511]"
      >
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 min-[880px]:grid-cols-[minmax(280px,1fr)_minmax(300px,1.1fr)] min-[880px]:gap-16">
          <MediaPlaceholder
            variant="light"
            className="aspect-[4/5] rounded-[14px]"
          >
            [ coach guiding young players, warm candid shot ]
          </MediaPlaceholder>
          <div className="flex flex-col gap-[22px]">
            <SectionLabel light>Why Future Talents</SectionLabel>
            <h2 className="font-display text-[clamp(30px,4vw,46px)] font-bold uppercase leading-[1.05]">
              More than a football academy
            </h2>
            <p className="max-w-[56ch] text-base leading-[1.7] text-[#4a4436]">
              We build confident, skillful players through structured coaching
              and a genuine community — where every child&apos;s development
              matters as much as the result on matchday.
            </p>
            <div className="mt-2.5 grid gap-5 sm:grid-cols-2">
              {pillars.map((pillar) => (
                <div className="flex items-start gap-3" key={pillar.title}>
                  <span className="mt-[7px] size-[9px] shrink-0 rounded-full bg-[#a3812f]" />
                  <p className="text-[14.5px] leading-[1.5] text-[#2a2620]">
                    <strong className="font-extrabold">{pillar.title}</strong>
                    <br />
                    <span className="text-[#6b6252]">{pillar.description}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="programs"
        className="scroll-mt-[74px] bg-[#0e0d0c] px-6 py-[100px]"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-[52px] flex flex-wrap items-end justify-between gap-5">
            <div className="flex flex-col gap-3.5">
              <SectionLabel>Programs</SectionLabel>
              <h2 className="font-display text-[clamp(30px,4vw,46px)] font-bold uppercase">
                A pathway for every age
              </h2>
            </div>
            <p className="max-w-[40ch] text-[14.5px] leading-[1.6] text-white/60">
              From first touches to elite competition — every group trains with
              age-appropriate coaching and clear progression.
            </p>
          </div>
          <div className="program-grid grid gap-6">
            {programs.map((program) => (
              <article
                className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#171512]"
                key={program.name}
              >
                <MediaPlaceholder className="aspect-[16/11]">
                  [ {program.name} session photo ]
                </MediaPlaceholder>
                <div className="flex flex-1 flex-col gap-2.5 p-6">
                  <span className="self-start rounded-full bg-gold/15 px-3 py-[5px] font-display text-xs font-semibold uppercase text-gold">
                    Ages {program.age}
                  </span>
                  <h3 className="mt-1 font-display text-[21px] font-semibold uppercase">
                    {program.name}
                  </h3>
                  <p className="text-sm leading-[1.6] text-white/60">
                    {program.description}
                  </p>
                  <a
                    className="mt-auto inline-flex pt-1.5 text-[13px] font-bold text-gold transition-colors hover:text-[#e0b563]"
                    href="#contact"
                  >
                    Learn more →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="coaches"
        className="scroll-mt-[74px] bg-[#141210] px-6 py-[100px]"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-16 flex flex-col gap-3.5">
            <SectionLabel>Our Coaches</SectionLabel>
            <h2 className="max-w-[20ch] font-display text-[clamp(30px,4vw,46px)] font-bold uppercase">
              Certified staff who care about every player
            </h2>
            <p className="max-w-[56ch] text-[14.5px] leading-[1.7] text-white/55">
              Meet the leadership, technical team, and specialist staff working
              together to create an outstanding academy experience.
            </p>
          </div>

          <div>
            <div className="mb-7 flex items-center gap-4">
              <h3 className="shrink-0 font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-gold">
                Leadership
              </h3>
              <span className="h-px w-full bg-gradient-to-r from-gold/35 to-transparent" />
            </div>
            <div className="mx-auto max-w-[620px]">
              {staffData.leadership.map((member) => (
                <StaffCard
                  key={member.role}
                  member={member}
                  variant="featured"
                />
              ))}
            </div>
          </div>

          <div className="mt-20">
            <div className="mb-7 flex items-center gap-4">
              <h3 className="shrink-0 font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-gold">
                Technical Staff
              </h3>
              <span className="h-px w-full bg-gradient-to-r from-gold/35 to-transparent" />
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {staffData.technical.map((member) => (
                <StaffCard key={member.role} member={member} />
              ))}
            </div>
          </div>

          <div className="mt-20">
            <div className="mb-7 flex items-center gap-4">
              <h3 className="shrink-0 font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-gold">
                Specialists &amp; Support
              </h3>
              <span className="h-px w-full bg-gradient-to-r from-gold/35 to-transparent" />
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {staffData.specialists.map((member) => (
                <StaffCard
                  key={member.role}
                  member={member}
                  variant="support"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="facilities"
        className="scroll-mt-[74px] bg-[#0e0d0c] px-6 py-[100px]"
      >
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 min-[880px]:grid-cols-2 min-[880px]:gap-16">
          <div className="flex flex-col gap-[22px]">
            <SectionLabel>Our Venue</SectionLabel>
            <h2 className="font-display text-[clamp(30px,4vw,46px)] font-bold uppercase leading-[1.05]">
              Damac Hills, Dubai
            </h2>
            <p className="max-w-[50ch] text-base leading-[1.7] text-white/65">
              Full-size grass and floodlit pitches, changing facilities, and
              easy parking — purpose-built for training sessions, matchdays and
              holiday camps.
            </p>
            <div className="mt-2 flex flex-col gap-3 text-[14.5px] text-white/80">
              <div>📍 Damac Hills, Dubai, United Arab Emirates</div>
              <div>📞 +971 55 141 6261 · +971 52 722 1443</div>
              <div>🌐 www.futuretalents.ae</div>
            </div>
          </div>
          <MediaPlaceholder className="aspect-[4/3] rounded-[14px]">
            [ venue photo or map — Damac Hills pitch ]
          </MediaPlaceholder>
        </div>
      </section>

      <section
        id="gallery"
        className="scroll-mt-[74px] bg-[#141210] px-6 py-[100px]"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-11 flex flex-wrap items-end justify-between gap-5">
            <div className="flex flex-col gap-3.5">
              <SectionLabel>From the Pitch</SectionLabel>
              <h2 className="font-display text-[clamp(30px,4vw,46px)] font-bold uppercase">
                Life at the academy
              </h2>
            </div>
            <a
              className="inline-flex text-sm font-bold text-gold transition-colors hover:text-[#e0b563]"
              href="https://instagram.com/futuretalents.academy"
              rel="noopener noreferrer"
              target="_blank"
            >
              @futuretalents.academy →
            </a>
          </div>
          <div className="gallery-grid grid gap-4">
            {gallery.map((item) => (
              <div
                className="placeholder-dark flex aspect-[4/5] items-end rounded-xl p-3.5"
                key={item}
              >
                <span className="rounded-md bg-black/45 px-2.5 py-1.5 font-display text-[13px] font-semibold uppercase">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="partners"
        className="scroll-mt-[74px] border-y border-white/[0.08] bg-black px-6 py-[88px]"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div className="flex flex-col gap-3.5">
              <SectionLabel>Our Sponsors</SectionLabel>
              <h2 className="font-display text-[clamp(30px,4vw,46px)] font-bold uppercase">
                Partners in our mission
              </h2>
            </div>
            <Link
              className="text-sm font-bold text-gold transition-colors hover:text-[#e0b563]"
              href="/partners"
            >
              Meet our ambassadors →
            </Link>
          </div>
          <SponsorsStrip />
        </div>
      </section>

      <section className="bg-[#f4efe4] px-6 py-[100px] text-[#181511]">
        <div className="mx-auto max-w-[1320px]">
          <div className="mx-auto mb-[52px] flex max-w-[46ch] flex-col items-center gap-3.5 text-center">
            <SectionLabel light>Testimonials</SectionLabel>
            <h2 className="font-display text-[clamp(30px,4vw,42px)] font-bold uppercase">
              What parents say
            </h2>
          </div>
          <div className="testimonial-grid grid gap-6">
            {testimonials.map((testimonial, index) => (
              <article
                className="flex flex-col gap-4 rounded-2xl bg-white p-[30px] shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
                key={index}
              >
                <span className="font-display text-[32px] leading-none text-[#a3812f]">
                  “
                </span>
                <p className="text-[15px] leading-[1.65] text-[#3a3529]">
                  {testimonial.quote}
                </p>
                <div className="mt-auto text-[13.5px] font-bold">
                  {testimonial.name}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-[74px] bg-gold px-6 py-[88px] text-[#161310]"
      >
        <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-[22px] text-center">
          <h2 className="font-display text-[clamp(30px,5vw,54px)] font-bold uppercase leading-[1.05]">
            Ready to join the academy?
          </h2>
          <p className="max-w-[44ch] text-base leading-[1.6] text-[#161310]/75">
            Book a free trial session and see why families across Dubai choose
            Future Talents Academy.
          </p>
          <div className="mt-1.5 flex flex-wrap justify-center gap-3.5">
            <Link
              className="button button-cta bg-[#000000] !text-[#f7f5f0] hover:bg-[#25201a] "
              href="/book-trial"
            >
              Book a Trial
            </Link>
            <a
              className="button button-cta border-[1.5px] border-[#161310]/40 bg-transparent text-[#141311] hover:border-[#161310]"
              href="https://instagram.com/futuretalents.academy"
              rel="noopener noreferrer"
              target="_blank"
            >
              @futuretalents.academy
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#0b0a09] px-6 pb-8 pt-16">
        <div className="mx-auto grid max-w-[1320px] gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(220px,1.3fr)_repeat(2,minmax(160px,1fr))_minmax(220px,1.2fr)]">
          <div className="flex flex-col gap-4">
            <Brand compact />
            <p className="max-w-[32ch] text-[13.5px] leading-[1.6] text-white/50">
              Developing skillful, confident footballers in Dubai — one session
              at a time.
            </p>
            <div className="mt-1.5 flex gap-2.5">
              <a
                aria-label="Future Talents Academy on Instagram"
                className="social-link"
                href="https://instagram.com/futuretalents.academy"
                rel="noopener noreferrer"
                target="_blank"
              >
                <Image
                  alt=""
                  className="size-5 object-contain"
                  src={instagramLogo}
                />
              </a>
              <a
                aria-label="Future Talents Academy on Twitter"
                className="social-link"
                href="#home"
              >
                <Image
                  alt=""
                  className="size-5 object-contain"
                  src={twitterLogo}
                />
              </a>
            </div>
          </div>
          <FooterLinks
            heading="Explore"
            links={[
              ["Programs", "#programs"],
              ["Coaches", "#coaches"],
              ["Facilities", "#facilities"],
              ["Gallery", "#gallery"],
              ["Partners", "/partners"],
            ]}
          />
          <FooterLinks
            heading="Academy"
            links={[
              ["About Us", "#about"],
              ["Book a Trial", "/book-trial"],
              ["Contact", "#contact"],
            ]}
          />
          <div className="flex flex-col gap-3 text-sm text-white/75">
            <h3 className="mb-1.5 font-display text-xs font-semibold uppercase text-white/40">
              Contact
            </h3>
            <address className="not-italic leading-[1.7]">
              Damac Hills, Dubai, UAE
              <br />
              <a href="tel:+971551416261">+971 55 141 6261</a>
              <br />
              <a href="tel:+971527221443">+971 52 722 1443</a>
              <br />
              <a href="https://www.futuretalents.ae">www.futuretalents.ae</a>
            </address>
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-[1320px] flex-wrap justify-between gap-3 border-t border-white/[0.08] pt-6 text-[12.5px] text-white/40">
          <span>© 2026 Future Talents Academy. All rights reserved.</span>
          <span>Dubai, United Arab Emirates</span>
        </div>
      </footer>
    </main>
  );
}

function FooterLinks({
  heading,
  links,
}: {
  heading: string;
  links: ReadonlyArray<readonly [string, string]>;
}) {
  return (
    <nav className="flex flex-col gap-3 text-sm text-white/75" aria-label={heading}>
      <h3 className="mb-1.5 font-display text-xs font-semibold uppercase text-white/40">
        {heading}
      </h3>
      {links.map(([label, href]) => (
        <a className="transition-colors hover:text-gold" href={href} key={label}>
          {label}
        </a>
      ))}
    </nav>
  );
}
