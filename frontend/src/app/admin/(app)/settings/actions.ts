"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { connectDatabase } from "@/lib/mongodb";
import Settings from "@/models/Settings";
import { getSession } from "@/lib/auth";
import { readText } from "@/lib/admin-fields";

export async function updateSettings(formData: FormData) {
  if (!(await getSession())) throw new Error("Not authorized.");

  // `website` stays a bare domain (the footer renders `https://${site}` and
  // prepending the scheme itself is what keeps that link https-only), and
  // `instagram` is a handle, not a URL — so both are plain capped text here.
  const data = {
    academyName: readText(formData, "academyName", 120),
    tagline: readText(formData, "tagline", 200),
    location: readText(formData, "location", 200),
    phonePrimary: readText(formData, "phonePrimary", 40),
    phoneSecondary: readText(formData, "phoneSecondary", 40),
    email: readText(formData, "email", 200),
    website: readText(formData, "website", 200),
    instagram: readText(formData, "instagram", 60),
  };

  await connectDatabase();
  await Settings.findOneAndUpdate({}, data, { upsert: true, setDefaultsOnInsert: true });

  revalidatePath("/admin/settings");
  redirect("/admin/settings?saved=1");
}
