import { connectDatabase } from "@/lib/mongodb";
import Coach from "@/models/Coach";

export type CoachView = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  published: boolean;
  order: number;
};

type LeanCoach = {
  _id: unknown;
  name?: string;
  role?: string;
  bio?: string;
  photoUrl?: string;
  published?: boolean;
  order?: number;
};

function toView(c: LeanCoach): CoachView {
  return {
    id: String(c._id),
    name: c.name ?? "",
    role: c.role ?? "",
    bio: c.bio ?? "",
    photoUrl: c.photoUrl ?? "",
    published: c.published ?? true,
    order: c.order ?? 0,
  };
}

export async function listCoaches(): Promise<CoachView[]> {
  await connectDatabase();
  const docs = (await Coach.find({}).sort({ order: 1, createdAt: 1 }).lean()) as LeanCoach[];
  return docs.map(toView);
}

export async function getCoach(id: string): Promise<CoachView | null> {
  await connectDatabase();
  try {
    const doc = (await Coach.findById(id).lean()) as LeanCoach | null;
    return doc ? toView(doc) : null;
  } catch {
    return null;
  }
}
