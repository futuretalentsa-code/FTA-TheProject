type AmbassadorCardProps = {
  name: string;
  bio: string;
  initials: string;
  reverse?: boolean;
};

export function AmbassadorCard({
  name,
  bio,
  initials,
  reverse = false,
}: AmbassadorCardProps) {
  return (
    <article className="grid overflow-hidden rounded-[22px] border border-white/10 bg-[#151310] shadow-[0_24px_70px_rgba(0,0,0,0.28)] md:grid-cols-[minmax(280px,0.8fr)_minmax(320px,1.2fr)]">
      <div
        className={`relative flex min-h-[360px] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_35%,#3a3020_0%,#211c15_34%,#0f0e0c_72%)] md:min-h-[460px] ${
          reverse ? "md:order-2" : ""
        }`}
      >
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(135deg,transparent_0%,transparent_48%,rgba(205,164,90,0.22)_49%,transparent_50%)] [background-size:20px_20px]" />
        <span className="relative font-display text-[clamp(88px,16vw,170px)] font-bold leading-none text-white/[0.07]">
          {initials}
        </span>
        <span className="absolute bottom-6 left-6 rounded-full border border-white/15 bg-black/30 px-4 py-2 font-display text-[11px] font-medium uppercase tracking-[0.16em] text-white/55 backdrop-blur-sm">
          Ambassador portrait
        </span>
      </div>

      <div
        className={`flex flex-col justify-center px-7 py-10 sm:px-10 md:px-14 md:py-14 ${
          reverse ? "md:order-1" : ""
        }`}
      >
        <span className="mb-5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">
          Academy Ambassador
        </span>
        <h2 className="font-display text-[clamp(32px,5vw,54px)] font-bold uppercase leading-[0.98] text-[#f7f5f0]">
          {name}
        </h2>
        <div className="mt-8 border-l-[3px] border-gold pl-5 sm:pl-7">
          <p className="text-[15px] leading-[1.8] text-white/65 sm:text-base">
            {bio}
          </p>
        </div>
      </div>
    </article>
  );
}
