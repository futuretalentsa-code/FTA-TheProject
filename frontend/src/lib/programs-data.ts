import { connectDatabase } from "@/lib/mongodb";
import Program from "@/models/Program";

export type ProgramView = {
  id: string;
  name: string;
  ageGroup: string;
  description: string;
  sessionsPerWeek: number;
  capacity: number;
  active: boolean;
  order: number;
};

type LeanProgram = {
  _id: unknown;
  name?: string;
  ageGroup?: string;
  description?: string;
  sessionsPerWeek?: number;
  capacity?: number;
  active?: boolean;
  order?: number;
};

function toView(p: LeanProgram): ProgramView {
  return {
    id: String(p._id),
    name: p.name ?? "",
    ageGroup: p.ageGroup ?? "",
    description: p.description ?? "",
    sessionsPerWeek: p.sessionsPerWeek ?? 0,
    capacity: p.capacity ?? 0,
    active: p.active ?? true,
    order: p.order ?? 0,
  };
}

export async function listPrograms(): Promise<ProgramView[]> {
  await connectDatabase();
  const docs = (await Program.find({}).sort({ order: 1, createdAt: 1 }).lean()) as LeanProgram[];
  return docs.map(toView);
}

export async function getProgram(id: string): Promise<ProgramView | null> {
  await connectDatabase();
  try {
    const doc = (await Program.findById(id).lean()) as LeanProgram | null;
    return doc ? toView(doc) : null;
  } catch {
    return null;
  }
}
