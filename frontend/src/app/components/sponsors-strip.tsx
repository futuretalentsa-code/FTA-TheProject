import Image from "next/image";
import adidasLogo from "@/assets/icons/adidas.png";
import { sponsors as hardcoded } from "./content";

type SponsorItem = { name: string; mark: string; detail: string; logoUrl?: string };

// Hand-tuned colors for the known sponsors; anything else falls back to gold.
const sponsorColors: Record<string, string> = {
  "First Access Properties": "text-[#d9b760]",
  "YAY Food": "text-[#ef9144]",
  "YAY Portal": "text-[#68b8f7]",
  "YAY Drive": "text-[#65c58c]",
  Adidas: "text-[#f7f5f0]",
};

function SponsorMark({ sponsor }: { sponsor: SponsorItem }) {
  if (sponsor.logoUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={sponsor.logoUrl} alt="" aria-hidden="true" className="h-12 w-auto object-contain" />;
  }

  if (sponsor.name === "Adidas") {
    return (
      <Image
        alt=""
        aria-hidden="true"
        className="h-auto w-[112px] brightness-0 invert"
        height={512}
        src={adidasLogo}
        width={512}
      />
    );
  }

  // Short marks (FA, YAY) render big; longer names render as a smaller wordmark.
  const isShort = sponsor.mark.length <= 5 && !sponsor.mark.includes(" ");
  return (
    <div aria-hidden="true" className="flex items-center gap-3">
      <span
        className={`font-display font-bold leading-none tracking-[-0.04em] ${
          isShort ? "text-[clamp(1.8rem,3vw,2.7rem)]" : "max-w-[16ch] text-[clamp(1rem,1.6vw,1.35rem)]"
        }`}
      >
        {sponsor.mark}
      </span>
      {sponsor.detail && (
        <span className="max-w-[9ch] font-display text-[10px] font-semibold uppercase leading-[1.15] tracking-[0.18em]">
          {sponsor.detail}
        </span>
      )}
    </div>
  );
}

const defaults: SponsorItem[] = hardcoded.map((s) => ({ name: s.name, mark: s.mark, detail: s.detail }));

export function SponsorsStrip({
  className = "",
  sponsors = defaults,
}: {
  className?: string;
  sponsors?: SponsorItem[];
}) {
  return (
    <div
      aria-label="Future Talents Academy sponsors"
      className={`overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}
      role="list"
    >
      <div className="flex min-w-max items-center gap-14 py-5 sm:gap-20 lg:min-w-0 lg:justify-between lg:gap-8">
        {sponsors.map((sponsor) => (
          <div
            aria-label={sponsor.name}
            className={`group flex min-w-[150px] items-center justify-center py-5 grayscale opacity-50 transition-all duration-500 ease-out hover:-translate-y-1 hover:grayscale-0 hover:opacity-100 focus-within:grayscale-0 focus-within:opacity-100 ${
              sponsorColors[sponsor.name] ?? "text-[#d9b760]"
            }`}
            key={sponsor.name}
            role="listitem"
          >
            <SponsorMark sponsor={sponsor} />
          </div>
        ))}
      </div>
    </div>
  );
}
