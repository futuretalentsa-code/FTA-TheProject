import { connectDatabase } from "@/lib/mongodb";
import Registration, { type RegistrationStatus } from "@/models/Registration";
// Note authors are `ref: "User"`. Nothing else in the dashboard's read path
// touches the User model, so without this import the schema is unregistered on
// the connection and populate() throws. Passed to populate() explicitly below
// rather than imported for side effect alone, so bundling can never drop it.
import User from "@/models/User";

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

/** User input goes into a RegExp, so metacharacters must be defused first. */
function escapeRegex(input: string) {
  return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Newest-first list, optionally filtered by status and/or a free-text term.
 * The term is matched as a case-insensitive substring across the fields staff
 * actually search by — name, reference, email, phone, relationship.
 */
export async function listRegistrations(
  status?: RegistrationStatus,
  search?: string,
): Promise<RegistrationRow[]> {
  await connectDatabase();
  const query: Record<string, unknown> = {};
  if (status) query.status = status;

  const term = search?.trim();
  if (term) {
    const rx = new RegExp(escapeRegex(term), "i");
    query.$or = [
      { "player.fullName": rx },
      { reference: rx },
      { "guardian.email": rx },
      { "guardian.phone": rx },
      { "guardian.relationship": rx },
    ];
  }

  const docs = (await Registration.find(query).sort({ createdAt: -1 }).lean()) as LeanReg[];
  return docs.map(toRow);
}

export async function getRegistration(id: string): Promise<RegistrationDetail | null> {
  await connectDatabase();
  let doc: LeanReg | null;
  try {
    doc = (await Registration.findById(id)
      .populate({ path: "notes.author", select: "name", model: User })
      .lean()) as LeanReg | null;
  } catch (err) {
    // Only a malformed id means "no such registration". Anything else is a real
    // fault, and swallowing it here turns a broken query into a bogus 404.
    if ((err as { name?: string })?.name === "CastError") return null;
    throw err;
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
