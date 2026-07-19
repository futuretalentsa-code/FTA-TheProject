const sponsors = [
  { name: "First Access Properties", mark: "FA", detail: "Properties" },
  { name: "YAY Food", mark: "YAY", detail: "Food" },
  { name: "YAY Portal", mark: "YAY", detail: "Portal" },
  { name: "YAY Drive", mark: "YAY", detail: "Drive" },
  { name: "Adidas", mark: "adidas", detail: "" },
] as const;

export function SponsorsStrip() {
  return (
    <div
      aria-label="Future Talents Academy sponsors"
      className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0"
      role="list"
    >
      {sponsors.map((sponsor) => (
        <div
          aria-label={sponsor.name}
          className="group flex min-h-[116px] min-w-[210px] snap-center items-center justify-center rounded-2xl border border-white/10 bg-[#151310] px-6 py-7 text-center shadow-[0_18px_45px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-1 hover:border-[#cda45a]/60 hover:bg-[#1b1813] lg:min-w-0"
          key={sponsor.name}
          role="listitem"
        >
          <div className="flex flex-col items-center gap-1.5" aria-hidden="true">
            <span
              className={`font-display font-bold leading-none tracking-[-0.03em] text-[#f7f5f0] transition-colors group-hover:text-gold ${
                sponsor.name === "Adidas"
                  ? "text-[30px] lowercase italic"
                  : sponsor.mark === "YAY"
                    ? "text-[34px] tracking-[-0.08em]"
                    : "text-[32px]"
              }`}
            >
              {sponsor.mark}
            </span>
            {sponsor.detail && (
              <span className="font-display text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
                {sponsor.detail}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
