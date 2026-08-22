import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import faLogo from "@/assets/icons/FA.webp";
import fundingHorizonsLogo from "@/assets/icons/FH.png";
import ludottLogo from "@/assets/icons/ludottlogo.png";
import nikeLogo from "@/assets/icons/nikelogo.jpg";
import psStudioLogo from "@/assets/icons/psstudioLogo.png";
import togaLogo from "@/assets/icons/toga.webp";
import { sponsors as hardcoded } from "./content";

type SponsorItem = { name: string; mark: string; detail: string; logoUrl?: string };

type SponsorArt = {
  image: StaticImageData;
  /** Multiplier bringing this file's artwork to the strip's shared optical size. */
  scale: number;
  /** File ships its mark on a solid dark rectangle instead of transparency. */
  darkField?: boolean;
  /** File ships black ink, which the strip's `lighten` blend would erase. */
  invert?: boolean;
};

/** Width of one sponsor cell at its widest; keep in sync with `.p-sponsor-item`. */
const CELL_WIDTH = 184;

/**
 * Artwork for the sponsors we ship locally, keyed by the `name` in `content.ts`.
 *
 * `scale` is what makes the six read as one set: each file wraps its mark in a
 * different amount of dead canvas, so `object-fit: contain` sizes the *canvas*
 * uniformly and leaves the marks ranging from 118x66 down to 47x12. These sizes
 * the artwork instead.
 *
 * Not one formula. Normalising every mark to equal optical area was tried and it
 * shrinks the three stacked lockups (Funding Horizons, First Access, PS Studio)
 * until their smallest tier is illegible, so single-line marks are sized to a
 * ~37px cap height and the stacked ones are allowed to run taller.
 *
 * Overshooting clips the mark rather than shrinking it - Ludott. lost its final
 * full stop on phones at 3.2. The cell is narrowest at 1.81:1, so a scale only
 * stays inside it while scale <= 1.81 * canvasHeight / artworkWidth. The values
 * below sit under that, and describe the specific file: re-derive them if an
 * asset is ever replaced.
 */
const sponsorLogos: Record<string, SponsorArt> = {
  "Funding Horizons": { image: fundingHorizonsLogo, scale: 1 },
  "First Access Properties": { image: faLogo, scale: 2.1, darkField: true },
  toga: { image: togaLogo, scale: 1.3 },
  "Ludott.": { image: ludottLogo, scale: 3, darkField: true },
  Nike: { image: nikeLogo, scale: 1.25, darkField: true },
  "PS Studio": { image: psStudioLogo, scale: 2.9, invert: true },
};

function SponsorMark({ sponsor }: { sponsor: SponsorItem }) {
  if (sponsor.logoUrl) {
    return (
      <span className="p-sponsor-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={sponsor.logoUrl} alt="" aria-hidden="true" className="p-sponsor-logo" />
      </span>
    );
  }

  const art = sponsorLogos[sponsor.name];
  if (art) {
    return (
      <span className="p-sponsor-frame">
        <Image
          alt={`${sponsor.name} logo`}
          className={`p-sponsor-logo${art.darkField ? " p-sponsor-logo-blend" : ""}${
            art.invert ? " p-sponsor-logo-invert" : ""
          }`}
          placeholder="blur"
          // The scale is a paint-time transform, so the mark is drawn larger
          // than its cell and needs the matching resolution requested here.
          sizes={`${Math.ceil(CELL_WIDTH * art.scale)}px`}
          src={art.image}
          style={{ "--p-logo-scale": art.scale } as CSSProperties}
        />
      </span>
    );
  }

  // Short marks render big; longer names render as a smaller wordmark.
  const isShort = sponsor.mark.length <= 5 && !sponsor.mark.includes(" ");
  return (
    <span aria-hidden="true" className="p-sponsor-wordmark flex items-center gap-3">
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
    </span>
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
    // The max-widths are what keep the wrap tidy: uncapped, six 184px cells break
    // unevenly through the middle sizes, which reads as an accident. Capping the
    // row forces 2+2+2 on phones and 3+3 from tablet up, releasing to a single
    // row of six at xl. Re-check these caps if a seventh sponsor is added.
    <div
      aria-label="Future Talents Academy sponsors"
      className={`mx-auto flex max-w-[26rem] flex-wrap items-center justify-center gap-x-6 gap-y-10 sm:max-w-[44rem] sm:gap-x-10 xl:max-w-none xl:gap-x-14 ${className}`}
      role="list"
    >
      {sponsors.map((sponsor) => (
        <div aria-label={sponsor.name} className="p-sponsor-item" key={sponsor.name} role="listitem">
          <SponsorMark sponsor={sponsor} />
        </div>
      ))}
    </div>
  );
}
