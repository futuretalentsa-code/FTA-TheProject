// Server-side bridge between the admin database and the public site. Each
// function reads from the DB and falls back to the hardcoded content when the
// DB is empty or unreachable, so the public site never breaks or goes blank.
import { connectDatabase } from "@/lib/mongodb";
import Sponsor from "@/models/Sponsor";
import { sponsors as fallbackSponsors } from "@/app/components/content";

export type SponsorDisplay = {
  name: string;
  mark: string; // short display mark ("FA") or the name
  detail: string; // tier / descriptor
  logoUrl?: string;
};

const fallback: SponsorDisplay[] = fallbackSponsors.map((s) => ({
  name: s.name,
  mark: s.mark,
  detail: s.detail,
}));

export async function getPublicSponsors(): Promise<SponsorDisplay[]> {
  try {
    await connectDatabase();
    const docs = (await Sponsor.find({ active: true })
      .sort({ order: 1, createdAt: 1 })
      .lean()) as { name?: string; tier?: string; logoUrl?: string }[];

    if (docs.length === 0) return fallback;

    return docs.map((d) => ({
      name: d.name ?? "",
      mark: d.name ?? "",
      detail: d.tier ?? "",
      logoUrl: d.logoUrl || undefined,
    }));
  } catch {
    // DB unreachable — keep the site up with the hardcoded set.
    return fallback;
  }
}
