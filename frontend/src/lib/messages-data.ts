import { connectDatabase } from "@/lib/mongodb";
import ContactMessage, {
  CONTACT_MESSAGE_STATUSES,
  type ContactMessageStatus,
} from "@/models/ContactMessage";

export { CONTACT_MESSAGE_STATUSES };
export type { ContactMessageStatus };

export type MessageRow = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  status: ContactMessageStatus;
  createdAt: string;
};

// Mongoose lean docs are shaped loosely; a tiny local type keeps the mapping honest.
type LeanMessage = {
  _id: unknown;
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  status?: ContactMessageStatus;
  createdAt?: Date;
};

function toRow(m: LeanMessage): MessageRow {
  return {
    id: String(m._id),
    name: m.name ?? "",
    email: m.email ?? "",
    phone: m.phone ?? null,
    message: m.message ?? "",
    status: m.status ?? "new",
    createdAt: m.createdAt ? new Date(m.createdAt).toISOString() : "",
  };
}

/** Count of messages nobody has opened yet (the sidebar badge). */
export async function countUnreadMessages(): Promise<number> {
  await connectDatabase();
  return ContactMessage.countDocuments({ status: "new" });
}

/** User input goes into a RegExp, so metacharacters must be defused first. */
function escapeRegex(input: string) {
  return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Newest-first list, optionally filtered by status and/or a free-text term.
 * The body is searched too, since staff look for "summer camp" as often as for a name.
 */
export async function listMessages(
  status?: ContactMessageStatus,
  search?: string,
): Promise<MessageRow[]> {
  await connectDatabase();
  const query: Record<string, unknown> = {};
  if (status) query.status = status;

  const term = search?.trim();
  if (term) {
    const rx = new RegExp(escapeRegex(term), "i");
    query.$or = [{ name: rx }, { email: rx }, { phone: rx }, { message: rx }];
  }

  const docs = (await ContactMessage.find(query).sort({ createdAt: -1 }).lean()) as LeanMessage[];
  return docs.map(toRow);
}

export type MessagesOverview = {
  counts: Record<ContactMessageStatus, number>;
  total: number;
  newThisWeek: number;
  unanswered: MessageRow[]; // status "new", oldest first, the work queue
  recent: MessageRow[]; // latest few, any status
};

/** Dashboard summary for the Overview page. Mirrors registrations' getOverview. */
export async function getMessagesOverview(now: Date): Promise<MessagesOverview> {
  await connectDatabase();

  const grouped = (await ContactMessage.aggregate([
    { $group: { _id: "$status", n: { $sum: 1 } } },
  ])) as { _id: ContactMessageStatus; n: number }[];

  const counts = { new: 0, read: 0, replied: 0, archived: 0 } as Record<
    ContactMessageStatus,
    number
  >;
  let total = 0;
  for (const g of grouped) {
    if (g._id in counts) counts[g._id] = g.n;
    total += g.n;
  }

  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const newThisWeek = await ContactMessage.countDocuments({ createdAt: { $gte: weekAgo } });

  const unansweredDocs = (await ContactMessage.find({ status: "new" })
    .sort({ createdAt: 1 })
    .limit(3)
    .lean()) as LeanMessage[];
  const recentDocs = (await ContactMessage.find({})
    .sort({ createdAt: -1 })
    .limit(6)
    .lean()) as LeanMessage[];

  return {
    counts,
    total,
    newThisWeek,
    unanswered: unansweredDocs.map(toRow),
    recent: recentDocs.map(toRow),
  };
}

export async function getMessage(id: string): Promise<MessageRow | null> {
  await connectDatabase();
  try {
    const doc = (await ContactMessage.findById(id).lean()) as LeanMessage | null;
    return doc ? toRow(doc) : null;
  } catch (err) {
    // Only a malformed id means "no such message". Anything else is a real fault,
    // and swallowing it here turns a broken query into a bogus 404.
    if ((err as { name?: string })?.name === "CastError") return null;
    throw err;
  }
}
