import { Schema, model, models } from "mongoose";

// A sponsor / partner. `logoUrl` is optional — the UI shows a name-mark
// placeholder until the client provides real logos.
const sponsorSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    tier: { type: String, trim: true, default: "" }, // e.g. "Partner", "Sponsor"
    website: { type: String, trim: true, default: "" },
    logoUrl: { type: String, trim: true, default: "" },
    active: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

sponsorSchema.index({ order: 1, createdAt: 1 });

export default models.Sponsor || model("Sponsor", sponsorSchema);
