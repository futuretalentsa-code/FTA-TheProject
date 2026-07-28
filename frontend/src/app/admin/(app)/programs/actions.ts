"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { connectDatabase } from "@/lib/mongodb";
import Program from "@/models/Program";
import { getSession } from "@/lib/auth";
import { readText } from "@/lib/admin-fields";

function parse(formData: FormData) {
  return {
    name: readText(formData, "name", 120),
    ageGroup: readText(formData, "ageGroup", 60),
    description: readText(formData, "description", 2000),
    sessionsPerWeek: Math.max(0, Math.min(14, Number(formData.get("sessionsPerWeek")) || 0)),
    capacity: Math.max(0, Number(formData.get("capacity")) || 0),
    active: formData.get("active") === "on",
    order: Number(formData.get("order")) || 0,
  };
}

export async function createProgram(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Not authorized.");
  const data = parse(formData);
  if (!data.name || !data.ageGroup) throw new Error("Name and age group are required.");

  await connectDatabase();
  await Program.create(data);
  revalidatePath("/admin/programs");
  redirect("/admin/programs");
}

export async function updateProgram(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Not authorized.");
  const id = String(formData.get("id") ?? "");
  const data = parse(formData);
  if (!id || !data.name || !data.ageGroup) throw new Error("Invalid request.");

  await connectDatabase();
  await Program.findByIdAndUpdate(id, data);
  revalidatePath("/admin/programs");
  redirect("/admin/programs");
}

export async function deleteProgram(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Not authorized.");
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await connectDatabase();
  await Program.findByIdAndDelete(id);
  revalidatePath("/admin/programs");
}
