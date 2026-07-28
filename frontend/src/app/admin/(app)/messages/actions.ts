"use server";

import { revalidatePath } from "next/cache";
import { connectDatabase } from "@/lib/mongodb";
import ContactMessage, {
  CONTACT_MESSAGE_STATUSES,
  type ContactMessageStatus,
} from "@/models/ContactMessage";
import { getSession } from "@/lib/auth";
import { readBulkIds } from "@/lib/bulk-ids";

/** Change a message's status. Bound to a <form> via hidden id + status inputs. */
export async function updateMessageStatusAction(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Not authorized.");

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !CONTACT_MESSAGE_STATUSES.includes(status as ContactMessageStatus))
    throw new Error("Invalid request.");

  await connectDatabase();
  await ContactMessage.findByIdAndUpdate(id, { status });

  revalidatePath(`/admin/messages/${id}`);
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}

/**
 * Permanently remove a message. Mainly for clearing spam and test submissions —
 * a real enquiry should be moved to "archived" instead, which keeps the record.
 */
export async function deleteMessageAction(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Not authorized.");

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await connectDatabase();
  await ContactMessage.findByIdAndDelete(id);

  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}

/** Set the same status on many messages at once. */
export async function bulkUpdateMessageStatusAction(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Not authorized.");

  const ids = readBulkIds(formData);
  const status = String(formData.get("status") ?? "");
  if (!ids.length) return;
  if (!CONTACT_MESSAGE_STATUSES.includes(status as ContactMessageStatus))
    throw new Error("Invalid status.");

  await connectDatabase();
  await ContactMessage.updateMany({ _id: { $in: ids } }, { status });

  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}

/** Permanently remove many messages at once. See the single-delete note. */
export async function bulkDeleteMessagesAction(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Not authorized.");

  const ids = readBulkIds(formData);
  if (!ids.length) return;

  await connectDatabase();
  await ContactMessage.deleteMany({ _id: { $in: ids } });

  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}
