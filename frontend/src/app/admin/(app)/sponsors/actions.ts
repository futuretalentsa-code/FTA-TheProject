"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { connectDatabase } from "@/lib/mongodb";
import Sponsor from "@/models/Sponsor";
import { getSession } from "@/lib/auth";
import { readHttpsUrl, readText } from "@/lib/admin-fields";

function parse(formData: FormData) {
  return {
    name: readText(formData, "name", 120),
    tier: readText(formData, "tier", 60),
    website: readHttpsUrl(formData, "website"),
    logoUrl: readHttpsUrl(formData, "logoUrl"),
    active: formData.get("active") === "on",
    order: Number(formData.get("order")) || 0,
  };
}

export async function createSponsor(formData: FormData) {
  if (!(await getSession())) throw new Error("Not authorized.");
  const data = parse(formData);
  if (!data.name) throw new Error("Name is required.");
  await connectDatabase();
  await Sponsor.create(data);
  revalidatePath("/admin/sponsors");
  redirect("/admin/sponsors");
}

export async function updateSponsor(formData: FormData) {
  if (!(await getSession())) throw new Error("Not authorized.");
  const id = String(formData.get("id") ?? "");
  const data = parse(formData);
  if (!id || !data.name) throw new Error("Invalid request.");
  await connectDatabase();
  await Sponsor.findByIdAndUpdate(id, data);
  revalidatePath("/admin/sponsors");
  redirect("/admin/sponsors");
}

export async function deleteSponsor(formData: FormData) {
  if (!(await getSession())) throw new Error("Not authorized.");
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await connectDatabase();
  await Sponsor.findByIdAndDelete(id);
  revalidatePath("/admin/sponsors");
}
