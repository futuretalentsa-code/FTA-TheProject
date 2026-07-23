"use server";

import { revalidatePath } from "next/cache";
import { isValidObjectId } from "mongoose";
import { connectDatabase } from "@/lib/mongodb";
import Registration, { type RegistrationStatus } from "@/models/Registration";
import { getSession } from "@/lib/auth";

const VALID: RegistrationStatus[] = ["new", "reviewing", "approved", "rejected", "archived"];

/** Change a registration's status. Bound to a <form> via hidden id + status inputs. */
export async function updateStatusAction(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Not authorized.");

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !VALID.includes(status as RegistrationStatus)) throw new Error("Invalid request.");

  await connectDatabase();
  await Registration.findByIdAndUpdate(id, { status });

  revalidatePath(`/admin/registrations/${id}`);
  revalidatePath("/admin/registrations");
  revalidatePath("/admin");
}

/**
 * Permanently remove a registration. Mainly for clearing out test submissions —
 * real ones should be moved to "archived" instead, which keeps the record.
 */
export async function deleteRegistrationAction(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Not authorized.");

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await connectDatabase();
  await Registration.findByIdAndDelete(id);

  revalidatePath("/admin/registrations");
  revalidatePath("/admin");
}

/**
 * Ids arriving from the client are untrusted. A malformed one would make the
 * whole $in query throw a CastError and take the good ids down with it, so they
 * are filtered to valid ObjectIds before the query is built.
 */
function readIds(formData: FormData) {
  return formData.getAll("ids").map(String).filter((id) => isValidObjectId(id));
}

/** Set the same status on many registrations at once. */
export async function bulkUpdateStatusAction(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Not authorized.");

  const ids = readIds(formData);
  const status = String(formData.get("status") ?? "");
  if (!ids.length) return;
  if (!VALID.includes(status as RegistrationStatus)) throw new Error("Invalid status.");

  await connectDatabase();
  await Registration.updateMany({ _id: { $in: ids } }, { status });

  revalidatePath("/admin/registrations");
  revalidatePath("/admin");
}

/** Permanently remove many registrations at once. See the single-delete note. */
export async function bulkDeleteRegistrationsAction(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Not authorized.");

  const ids = readIds(formData);
  if (!ids.length) return;

  await connectDatabase();
  await Registration.deleteMany({ _id: { $in: ids } });

  revalidatePath("/admin/registrations");
  revalidatePath("/admin");
}

/** Append an admin note (attributed to the signed-in user). */
export async function addNoteAction(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Not authorized.");

  const id = String(formData.get("id") ?? "");
  const text = String(formData.get("text") ?? "").trim();
  if (!id || !text) return;

  await connectDatabase();
  await Registration.findByIdAndUpdate(id, {
    $push: { notes: { author: session.sub, text } },
  });

  revalidatePath(`/admin/registrations/${id}`);
}
