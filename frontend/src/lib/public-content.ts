// Server-side bridge between the admin database and the public site. Each
// function reads from the DB and falls back to the hardcoded content when the
// DB is empty or unreachable, so the public site never breaks or goes blank.
import { connectDatabase } from "@/lib/mongodb";
import Sponsor from "@/models/Sponsor";
import Settings from "@/models/Settings";
import { sponsors as fallbackSponsors, contact as fallbackContact } from "@/app/components/content";
import type { ContactInfo, SponsorItem } from "@/app/components/public-data";

const fallback: SponsorItem[] = fallbackSponsors.map((s) => ({
  name: s.name,
  mark: s.mark,
  detail: s.detail,
}));

const contactFallback: ContactInfo = { ...fallbackContact };

/** Academy contact/identity info from Settings, falling back to hardcoded. */
export async function getPublicContact(): Promise<ContactInfo> {
  try {
    await connectDatabase();
    const s = (await Settings.findOne({}).lean()) as {
      phonePrimary?: string;
      phoneSecondary?: string;
      website?: string;
      instagram?: string;
      location?: string;
    } | null;
    if (!s) return contactFallback;
    return {
      phonePrimary: s.phonePrimary || contactFallback.phonePrimary,
      phoneSecondary: s.phoneSecondary || contactFallback.phoneSecondary,
      site: s.website || contactFallback.site,
      instagram: s.instagram || contactFallback.instagram,
      location: s.location || contactFallback.location,
    };
  } catch {
    return contactFallback;
  }
}

export async function getPublicSponsors(): Promise<SponsorItem[]> {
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
