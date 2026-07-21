"use server";

import { revalidatePath } from "next/cache";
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
