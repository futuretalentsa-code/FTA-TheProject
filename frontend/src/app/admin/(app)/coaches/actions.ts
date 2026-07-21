"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { connectDatabase } from "@/lib/mongodb";
import Coach from "@/models/Coach";
import { getSession } from "@/lib/auth";

function parse(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    role: String(formData.get("role") ?? "").trim(),
    bio: String(formData.get("bio") ?? "").trim(),
    photoUrl: String(formData.get("photoUrl") ?? "").trim(),
    published: formData.get("published") === "on",
    order: Number(formData.get("order")) || 0,
  };
}

export async function createCoach(formData: FormData) {
  if (!(await getSession())) throw new Error("Not authorized.");
  const data = parse(formData);
  if (!data.name || !data.role) throw new Error("Name and role are required.");
  await connectDatabase();
  await Coach.create(data);
  revalidatePath("/admin/coaches");
  redirect("/admin/coaches");
}

export async function updateCoach(formData: FormData) {
  if (!(await getSession())) throw new Error("Not authorized.");
  const id = String(formData.get("id") ?? "");
  const data = parse(formData);
  if (!id || !data.name || !data.role) throw new Error("Invalid request.");
  await connectDatabase();
  await Coach.findByIdAndUpdate(id, data);
  revalidatePath("/admin/coaches");
  redirect("/admin/coaches");
}

export async function deleteCoach(formData: FormData) {
  if (!(await getSession())) throw new Error("Not authorized.");
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await connectDatabase();
  await Coach.findByIdAndDelete(id);
  revalidatePath("/admin/coaches");
}
