"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { connectDatabase } from "@/lib/mongodb";
import Settings from "@/models/Settings";
import { getSession } from "@/lib/auth";

export async function updateSettings(formData: FormData) {
  if (!(await getSession())) throw new Error("Not authorized.");

  const data = {
    academyName: String(formData.get("academyName") ?? "").trim(),
    tagline: String(formData.get("tagline") ?? "").trim(),
    location: String(formData.get("location") ?? "").trim(),
    phonePrimary: String(formData.get("phonePrimary") ?? "").trim(),
    phoneSecondary: String(formData.get("phoneSecondary") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    website: String(formData.get("website") ?? "").trim(),
    instagram: String(formData.get("instagram") ?? "").trim(),
  };

  await connectDatabase();
  await Settings.findOneAndUpdate({}, data, { upsert: true, setDefaultsOnInsert: true });

  revalidatePath("/admin/settings");
  redirect("/admin/settings?saved=1");
}
