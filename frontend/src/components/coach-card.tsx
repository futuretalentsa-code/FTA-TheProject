import Image from "next/image";

export type CoachProfile = {
  name: string;
  role: string;
  bio: string;
  flag: string;
  imageUrl: string;
};

type CoachCardProps = {
  coach: CoachProfile;
  variant: "featured" | "standard" | "compact";
};

function CoachFlag({ flag }: { flag: string }) {
  return (
    <span
      aria-label="Country flag"
      className="inline-flex min-h-8 min-w-8 items-center justify-center rounded-full border border-white/10 bg-black/25 px-2 text-[11px] font-bold uppercase tracking-[0.08em] text-white/45"
      role="img"
    >
      {flag}
    </span>
  );
}

function CoachPortrait({
  coach,
  sizes,
}: {
  coach: CoachProfile;
  sizes: string;
}) {
  return (
    <Image
      alt={`${coach.name}, ${coach.role}`}
      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      fill
      sizes={sizes}
      src={coach.imageUrl}
    />
  );
}

export function CoachCard({ coach, variant }: CoachCardProps) {
  if (variant === "featured") {
    return (
      <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border-2 border-gold bg-[#0f0e0c] shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
        <div className="relative aspect-[4/5] min-h-[340px] overflow-hidden border-b border-gold/40">
          <CoachPortrait coach={coach} sizes="(min-width: 1024px) 35vw, 100vw" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0f0e0c] to-transparent" />
          <div className="absolute left-5 top-5">
            <CoachFlag flag={coach.flag} />
          </div>
        </div>
        <div className="flex flex-1 flex-col p-7 sm:p-8">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            {coach.role}
          </span>
          <h3 className="mt-2 font-display text-[clamp(28px,4vw,40px)] font-bold uppercase leading-none">
            {coach.name}
          </h3>
          <p className="mt-5 text-[14.5px] leading-[1.75] text-white/60">
            {coach.bio}
          </p>
        </div>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className="group grid overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0f0e0c] transition-colors duration-300 hover:border-gold/40 sm:grid-cols-[150px_1fr]">
        <div className="relative min-h-[220px] overflow-hidden sm:min-h-full">
          <CoachPortrait coach={coach} sizes="(min-width: 640px) 150px, 100vw" />
        </div>
        <div className="flex flex-col justify-center p-6">
          <div className="flex items-center gap-3">
            <CoachFlag flag={coach.flag} />
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
              {coach.role}
            </span>
          </div>
          <h3 className="mt-4 font-display text-[22px] font-bold uppercase leading-none">
            {coach.name}
          </h3>
          <p className="mt-3 text-[13.5px] leading-[1.65] text-white/55">
            {coach.bio}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article className="group grid overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0f0e0c] transition-colors duration-300 hover:border-gold/35 sm:grid-cols-[minmax(0,1.15fr)_minmax(210px,0.85fr)]">
      <div className="flex flex-col justify-center p-7 sm:p-8 lg:p-9">
        <div className="flex items-center gap-3">
          <CoachFlag flag={coach.flag} />
          <span className="font-display text-xs font-semibold uppercase tracking-[0.17em] text-gold">
            {coach.role}
          </span>
        </div>
        <h3 className="mt-5 font-display text-[clamp(26px,3.5vw,36px)] font-bold uppercase leading-none">
          {coach.name}
        </h3>
        <p className="mt-5 border-l-2 border-gold/70 pl-5 text-[14px] leading-[1.7] text-white/60">
          {coach.bio}
        </p>
      </div>
      <div className="relative order-first min-h-[300px] overflow-hidden sm:order-last sm:min-h-full">
        <CoachPortrait coach={coach} sizes="(min-width: 1024px) 30vw, 100vw" />
        <div className="absolute inset-y-0 left-0 hidden w-20 bg-gradient-to-r from-[#0f0e0c] to-transparent sm:block" />
      </div>
    </article>
  );
}
