import { connectDatabase } from "@/lib/mongodb";
import Settings from "@/models/Settings";

export type SettingsView = {
  academyName: string;
  tagline: string;
  location: string;
  phonePrimary: string;
  phoneSecondary: string;
  email: string;
  website: string;
  instagram: string;
};

const DEFAULTS: SettingsView = {
  academyName: "Future Talents Academy",
  tagline: "",
  location: "",
  phonePrimary: "",
  phoneSecondary: "",
  email: "",
  website: "",
  instagram: "",
};

export async function getSettings(): Promise<SettingsView> {
  await connectDatabase();
  const doc = (await Settings.findOne({}).lean()) as Partial<SettingsView> | null;
  return { ...DEFAULTS, ...(doc ?? {}) };
}
