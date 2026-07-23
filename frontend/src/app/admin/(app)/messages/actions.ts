"use server";

import { revalidatePath } from "next/cache";
import { connectDatabase } from "@/lib/mongodb";
import ContactMessage, {
  CONTACT_MESSAGE_STATUSES,
  type ContactMessageStatus,
} from "@/models/ContactMessage";
import { getSession } from "@/lib/auth";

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
}
