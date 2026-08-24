import type { Metadata } from "next";
import { MarketingShell } from "../components/shell";
import { getPublicContact } from "@/lib/public-content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
import { Reveal } from "../components/parts";

export const metadata: Metadata = {
  title: "Schedule 25/26 | Future Talents Academy",
  description:
    "Future Talents Academy term dates, camps, holidays, and training schedules for Downtown, Academic City HCT, and Studio City.",
};

type DateItem = {
  label: string;
  date: string;
};

type ScheduleRow = {
  ages: string;
  timing: string;
  days: string;
};

const dateSections: Array<{ title: string; items: DateItem[] }> = [
  {
    title: "Term Dates",
    items: [
      { label: "1st Term", date: "31 Aug to 11 Dec 2026" },
      { label: "2nd Term", date: "4 Jan to 2 Apr 2027" },
      { label: "3rd Term", date: "12 Apr to 2 Jul 2027" },
    ],
  },
  {
    title: "Breaks & Camps",
    items: [
      { label: "Mid-Term Break", date: "12 Oct to 18 Oct 2026" },
      { label: "Winter Break", date: "11 Dec to 31 Dec 2026" },
      { label: "Spring Break", date: "5 Apr to 11 Apr 2027" },
      { label: "Summer Camp", date: "5 Jul to 20 Aug 2027" },
    ],
  },
  {
    title: "Public Holidays",
    items: [
      { label: "UAE National Day", date: "2nd Dec 2025" },
      { label: "New Year", date: "1 Jan 2026" },
      { label: "Eid Al Fitr", date: "20 Mar 2026" },
      { label: "Eid Al Adha", date: "29 May 2026" },
    ],
  },
];

/* One row per training day, because ScheduleRow.days holds a single day and the
   grid paints one pill from it — a group that trains three days is three rows
   sharing an age band and a time, not one row with a comma list.

   The client gave start times only. End times are DERIVED on a one-hour session,
   so they are the one part of this table that is an assumption rather than
   supplied data; the previous schedule ran its older groups for 90 minutes, so
   confirm the senior slots before this goes in front of parents. */
const downtownPrimary: ScheduleRow[] = [
  { ages: "4YO-13YO", timing: "5PM", days: "MONDAY" },
  { ages: "4YO-13YO", timing: "5PM", days: "WEDNESDAY" },
  { ages: "4YO-13YO", timing: "5PM", days: "FRIDAY" },
];

const downtownSecondary: ScheduleRow[] = [
  { ages: "14YO-16YO", timing: "6PM", days: "MONDAY" },
  { ages: "14YO-16YO", timing: "6PM", days: "WEDNESDAY" },
  { ages: "14YO-16YO", timing: "6PM", days: "FRIDAY" },
];

const academicCity: ScheduleRow[] = [
  { ages: "4YO-13YO", timing: "5PM", days: "TUESDAY" },
  { ages: "4YO-13YO", timing: "5PM", days: "THURSDAY" },
  { ages: "14YO-17YO", timing: "7:30PM", days: "TUESDAY" },
  { ages: "14YO-17YO", timing: "7:30PM", days: "THURSDAY" },
];

const studioCity: ScheduleRow[] = [
  { ages: "4YO-12YO", timing: "5:30PM", days: "TUESDAY" },
  { ages: "4YO-12YO", timing: "5:30PM", days: "THURSDAY" },
];

function DividerLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 sm:gap-7">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/20" />
      <h2 className="shrink-0 font-display text-[12px] font-semibold uppercase tracking-[0.22em] text-white/50 sm:text-[13px]">
        {children}
      </h2>
      <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
    </div>
  );
}

function DatePills({ items }: { items: DateItem[] }) {
  return (
    <div
      className={`relative isolate z-10 mt-7 grid gap-3 overflow-visible ${
        items.length === 4
          ? "sm:grid-cols-2 xl:grid-cols-4"
          : "md:grid-cols-3"
      }`}
    >
      {items.map((item, index) => (
        <div className="group relative z-0 hover:z-50" key={item.label}>
          <Reveal delay={index * 70}>
            <div className="relative flex min-h-[94px] flex-col items-center justify-center rounded-full border border-white/10 bg-fta-sidebar-bg px-6 py-5 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] backdrop-blur-md transition-all duration-300 group-hover:scale-[1.0] group-hover:border-fta-gold group-hover:shadow-xl">
              <span className="font-display text-[17px] font-bold uppercase tracking-[0.06em] text-white">
                {item.label}
              </span>
              <span className="mt-1.5 text-[12px] font-medium uppercase tracking-[0.08em] text-white/50">
                {item.date}
              </span>
            </div>
          </Reveal>
        </div>
      ))}
    </div>
  );
}

function LocationHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-5 sm:gap-8">
      <span className="h-px flex-1 bg-white/30" />
      <h2 className="shrink-0 font-display text-[clamp(1.7rem,5vw,3.2rem)] font-bold uppercase tracking-[0.08em] text-white">
        {children}
      </h2>
      <span className="h-px flex-1 bg-white/30" />
    </div>
  );
}

const scheduleColumns = ["Ages", "Timing", "Days"] as const;

function ScheduleGrid({ rows }: { rows: ScheduleRow[] }) {
  return (
    <div>
      <div className="mb-3 hidden grid-cols-3 gap-3 px-2 sm:grid">
        {scheduleColumns.map((column) => (
          <span
            className="text-center font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45"
            key={column}
          >
            {column}
          </span>
        ))}
      </div>

      <div className="space-y-4">
        {rows.map((row, rowIndex) => (
          <Reveal delay={rowIndex * 65} key={`${row.ages}-${row.days}`}>
            <div className="grid gap-2.5 sm:grid-cols-3 sm:gap-3">
              {([row.ages, row.timing, row.days] as const).map(
                (value, columnIndex) => (
                  <div
                    className="flex min-h-11 items-center justify-center rounded-full bg-white px-4 py-2.5 text-center font-display text-[13px] font-bold uppercase tracking-[0.045em] text-black shadow-[0_10px_28px_rgba(0,0,0,0.18)] transition-all duration-500 ease-out hover:scale-[1.025] hover:bg-fta-gold"
                    key={scheduleColumns[columnIndex]}
                  >
                    <span className="mr-2 text-[9px] tracking-[0.14em] text-black/40 sm:hidden">
                      {scheduleColumns[columnIndex]}
                    </span>
                    {value}
                  </div>
                ),
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default async function SchedulePage() {
  const contact = await getPublicContact();
  return (
    <MarketingShell contact={contact}>
      <main className="bg-[#0b0a09]">
        <section className="relative isolate overflow-hidden border-b border-white/10 px-5 pb-20 pt-[calc(76px+5rem)] sm:px-6 sm:pb-28 sm:pt-[calc(76px+7rem)]">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_18%,rgba(205,164,90,0.17),transparent_32%),repeating-linear-gradient(135deg,transparent_0,transparent_22px,rgba(255,255,255,0.015)_22px,rgba(255,255,255,0.015)_44px)]" />
          <div className="mx-auto max-w-[1200px] text-center">
            <span className="p-meta text-fta-gold">Future Talents Academy</span>
            <Reveal
              as="h1"
              className="mt-5 font-display text-[clamp(4rem,13vw,10rem)] font-bold uppercase leading-[0.78] tracking-[-0.035em] text-white"
              variant="mask"
            >
              FTA Schedule
            </Reveal>
            <Reveal
              as="p"
              className="mt-8 font-display text-[clamp(1.5rem,4vw,3rem)] font-light tracking-[0.35em] text-white/55"
            >
              26 / 27
            </Reveal>
          </div>
        </section>

        <section className="bg-[#141210] py-20 sm:py-28">
          <div className="mx-auto max-w-[1200px] space-y-14 px-5 sm:space-y-16 sm:px-6">
            {dateSections.map((section) => (
              <div key={section.title}>
                <DividerLabel>{section.title}</DividerLabel>
                <DatePills items={section.items} />
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-white/10 bg-[#090807] py-20 sm:py-28">
          <div className="mx-auto max-w-[1280px] space-y-24 px-5 sm:px-6 lg:space-y-32">
            <section aria-labelledby="downtown-heading">
              <div id="downtown-heading">
                <LocationHeading>Downtown</LocationHeading>
              </div>
              <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-8">
                <ScheduleGrid rows={downtownPrimary} />
                <ScheduleGrid rows={downtownSecondary} />
              </div>
            </section>

            <section aria-labelledby="academic-city-heading">
              <div id="academic-city-heading">
                <LocationHeading>Academic City HCT</LocationHeading>
              </div>
              <div className="mx-auto mt-12 max-w-[880px]">
                <ScheduleGrid rows={academicCity} />
              </div>
            </section>

            <section aria-labelledby="studio-city-heading">
              <div id="studio-city-heading">
                <LocationHeading>Studio City</LocationHeading>
              </div>
              <div className="mx-auto mt-12 max-w-[880px]">
                <ScheduleGrid rows={studioCity} />
              </div>
            </section>
          </div>
        </section>
      </main>
    </MarketingShell>
  );
}
