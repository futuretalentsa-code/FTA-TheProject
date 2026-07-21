import { Schema, model, models } from "mongoose";

// Singleton — one document holds the academy's public contact/identity info.
// Read/written via findOneAndUpdate({}, …, { upsert: true }).
const settingsSchema = new Schema(
  {
    academyName: { type: String, trim: true, default: "Future Talents Academy" },
    tagline: { type: String, trim: true, default: "" },
    location: { type: String, trim: true, default: "" },
    phonePrimary: { type: String, trim: true, default: "" },
    phoneSecondary: { type: String, trim: true, default: "" },
    email: { type: String, trim: true, default: "" },
    website: { type: String, trim: true, default: "" },
    instagram: { type: String, trim: true, default: "" },
  },
  { timestamps: true },
);

export default models.Settings || model("Settings", settingsSchema);
