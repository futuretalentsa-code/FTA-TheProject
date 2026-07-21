import { connectDatabase } from "@/lib/mongodb";
import Registration, { type RegistrationStatus } from "@/models/Registration";

export const REGISTRATION_STATUSES: RegistrationStatus[] = [
  "new",
  "reviewing",
  "approved",
  "rejected",
  "archived",
];

export type RegistrationRow = {
  id: string;
  reference: string;
  player: { fullName: string; age: number; dob: string };
  guardian: { relationship: string; email: string; phone: string };
  previousTeam: { played: boolean; teamName: string | null };
  status: RegistrationStatus;
  createdAt: string;
};

export type NoteView = { author: string; text: string; createdAt: string };
export type RegistrationDetail = RegistrationRow & { notes: NoteView[] };

// Mongoose lean docs are shaped loosely; a tiny local type keeps the mapping honest.
type LeanReg = {
  _id: unknown;
  reference?: string;
  player?: { fullName?: string; age?: number; dob?: Date };
  guardian?: { relationship?: string; email?: string; phone?: string };
  previousTeam?: { played?: boolean; teamName?: string };
  status?: RegistrationStatus;
  createdAt?: Date;
  notes?: { author?: { name?: string } | unknown; text?: string; createdAt?: Date }[];
};

function toRow(r: LeanReg): RegistrationRow {
  return {
    id: String(r._id),
    reference: r.reference ?? "",
    player: {
      fullName: r.player?.fullName ?? "",
      age: r.player?.age ?? 0,
      dob: r.player?.dob ? new Date(r.player.dob).toISOString() : "",
    },
    guardian: {
      relationship: r.guardian?.relationship ?? "",
      email: r.guardian?.email ?? "",
      phone: r.guardian?.phone ?? "",
    },
    previousTeam: {
      played: Boolean(r.previousTeam?.played),
      teamName: r.previousTeam?.teamName ?? null,
    },
    status: r.status ?? "new",
    createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : "",
  };
}

/** Count of registrations still needing a first review (the sidebar badge). */
export async function countNew(): Promise<number> {
  await connectDatabase();
  return Registration.countDocuments({ status: "new" });
}

/** Newest-first list, optionally filtered by status. */
export async function listRegistrations(status?: RegistrationStatus): Promise<RegistrationRow[]> {
  await connectDatabase();
  const query = status ? { status } : {};
  const docs = (await Registration.find(query).sort({ createdAt: -1 }).lean()) as LeanReg[];
  return docs.map(toRow);
}

export async function getRegistration(id: string): Promise<RegistrationDetail | null> {
  await connectDatabase();
  let doc: LeanReg | null;
  try {
    doc = (await Registration.findById(id).populate("notes.author", "name").lean()) as LeanReg | null;
  } catch {
    return null; // invalid ObjectId
  }
  if (!doc) return null;
  const notes: NoteView[] = (doc.notes ?? []).map((n) => ({
    author:
      n.author && typeof n.author === "object" && "name" in n.author
        ? String((n.author as { name?: string }).name ?? "")
        : "",
    text: n.text ?? "",
    createdAt: n.createdAt ? new Date(n.createdAt).toISOString() : "",
  }));
  return { ...toRow(doc), notes };
}

export type Overview = {
  counts: Record<RegistrationStatus, number>;
  total: number;
  newThisWeek: number;
  pending: RegistrationRow[]; // status "new", oldest first — the work queue
  recent: RegistrationRow[]; // latest few, any status
};

export async function getOverview(now: Date): Promise<Overview> {
  await connectDatabase();

  const grouped = (await Registration.aggregate([
    { $group: { _id: "$status", n: { $sum: 1 } } },
  ])) as { _id: RegistrationStatus; n: number }[];

  const counts = { new: 0, reviewing: 0, approved: 0, rejected: 0, archived: 0 } as Record<
    RegistrationStatus,
    number
  >;
  let total = 0;
  for (const g of grouped) {
    if (g._id in counts) counts[g._id] = g.n;
    total += g.n;
  }

  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const newThisWeek = await Registration.countDocuments({ createdAt: { $gte: weekAgo } });

  const pendingDocs = (await Registration.find({ status: "new" })
    .sort({ createdAt: 1 })
    .limit(5)
    .lean()) as LeanReg[];
  const recentDocs = (await Registration.find({})
    .sort({ createdAt: -1 })
    .limit(6)
    .lean()) as LeanReg[];

  return {
    counts,
    total,
    newThisWeek,
    pending: pendingDocs.map(toRow),
    recent: recentDocs.map(toRow),
  };
}
