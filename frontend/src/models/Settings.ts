import { Schema, model, models } from "mongoose";

// Singleton — one document total, found/created via getSettings() below.
// Never construct this model directly with `new Settings(...)`.
const settingsSchema = new Schema(
  {
    key: { type: String, default: "singleton", unique: true },

    academy: {
      name: { type: String, default: "Future Talents Academy" },
      description: String,
      logoUrl: String,
      faviconUrl: String,
      timezone: { type: String, default: "Asia/Dubai" },
    },
    contact: {
      email: String,
      phones: { type: [String], default: [] },
      whatsapp: String,
      venueName: String,
      address: String,
      mapUrl: String,
    },
    social: {
      instagram: String,
      tiktok: String,
      facebook: String,
      youtube: String,
    },
    registration: {
      open: { type: Boolean, default: true },
      closedMessage: String,
      notificationEmails: { type: [String], default: [] },
      defaultStatus: { type: String, default: "new" },
      consentVersion: { type: String, default: "1.0" },
    },
    payment: {
      bankLinkUrl: String,
      instructions: String,
      defaultCurrency: { type: String, default: "AED" },
    },
    website: {
      ctaText: { type: String, default: "Book a Trial" },
      trialPhone: String,
      footerDescription: String,
    },

    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

const SettingsModel = models.Settings || model("Settings", settingsSchema);

export async function getSettings() {
  const existing = await SettingsModel.findOne({ key: "singleton" });
  if (existing) return existing;
  return SettingsModel.create({ key: "singleton" });
}

export default SettingsModel;
