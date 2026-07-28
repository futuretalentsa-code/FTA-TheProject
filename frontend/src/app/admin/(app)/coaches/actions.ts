"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { connectDatabase } from "@/lib/mongodb";
import Coach from "@/models/Coach";
import { getSession } from "@/lib/auth";
import { readHttpsUrl, readText } from "@/lib/admin-fields";

function parse(formData: FormData) {
  return {
    name: readText(formData, "name", 120),
    role: readText(formData, "role", 120),
    bio: readText(formData, "bio", 2000),
    photoUrl: readHttpsUrl(formData, "photoUrl"),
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
