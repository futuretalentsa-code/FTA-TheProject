import { connectDatabase } from "@/lib/mongodb";
import Sponsor from "@/models/Sponsor";

export type SponsorView = {
  id: string;
  name: string;
  tier: string;
  website: string;
  logoUrl: string;
  active: boolean;
  order: number;
};

type LeanSponsor = {
  _id: unknown;
  name?: string;
  tier?: string;
  website?: string;
  logoUrl?: string;
  active?: boolean;
  order?: number;
};

function toView(s: LeanSponsor): SponsorView {
  return {
    id: String(s._id),
    name: s.name ?? "",
    tier: s.tier ?? "",
    website: s.website ?? "",
    logoUrl: s.logoUrl ?? "",
    active: s.active ?? true,
    order: s.order ?? 0,
  };
}

export async function listSponsors(): Promise<SponsorView[]> {
  await connectDatabase();
  const docs = (await Sponsor.find({}).sort({ order: 1, createdAt: 1 }).lean()) as LeanSponsor[];
  return docs.map(toView);
}

export async function getSponsor(id: string): Promise<SponsorView | null> {
  await connectDatabase();
  try {
    const doc = (await Sponsor.findById(id).lean()) as LeanSponsor | null;
    return doc ? toView(doc) : null;
  } catch {
    return null;
  }
}
