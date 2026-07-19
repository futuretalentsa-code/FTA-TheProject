import { Schema, model, models } from "mongoose";

const sponsorSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    logo: { url: String, alt: String },
    websiteUrl: { type: String, required: true },
    tier: { type: String, enum: ["gold", "silver", "bronze"], required: true },
    description: { type: String, default: "" },
    startDate: Date,
    endDate: Date,
    active: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default models.Sponsor || model("Sponsor", sponsorSchema);
