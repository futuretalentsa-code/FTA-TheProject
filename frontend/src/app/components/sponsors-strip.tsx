import Image, { type StaticImageData } from "next/image";
import faLogo from "@/assets/icons/FA.webp";
import fundingHorizonsLogo from "@/assets/icons/FH.png";
import nikeLogo from "@/assets/icons/nikelogo.jpg";
import { sponsors as hardcoded } from "./content";

type SponsorItem = { name: string; mark: string; detail: string; logoUrl?: string };

const sponsorLogos: Record<string, { image: StaticImageData; blendBackground?: boolean }> = {
  "First Access Properties": { image: faLogo, blendBackground: true },
  Nike: { image: nikeLogo, blendBackground: true },
  "Funding Horizons": { image: fundingHorizonsLogo },
};

function SponsorMark({ sponsor }: { sponsor: SponsorItem }) {
  if (sponsor.logoUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={sponsor.logoUrl} alt="" aria-hidden="true" className="p-sponsor-logo" />;
  }

  const localLogo = sponsorLogos[sponsor.name];
  if (localLogo) {
    return (
      <Image
        alt={`${sponsor.name} logo`}
        className={`p-sponsor-logo${localLogo.blendBackground ? " p-sponsor-logo-blend" : ""}`}
        placeholder="blur"
        sizes="224px"
        src={localLogo.image}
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
      <div className="flex min-w-max items-center gap-14 py-5 sm:gap-20 lg:min-w-0 lg:justify-around lg:gap-12">
        {sponsors.map((sponsor) => (
          <div
            aria-label={sponsor.name}
            className="group flex min-w-[190px] items-center justify-center py-5 text-[#d9b760] opacity-75 transition-all duration-500 ease-out hover:-translate-y-1 hover:opacity-100 focus-within:opacity-100"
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
