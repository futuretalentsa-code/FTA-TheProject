import { Schema, model, models } from "mongoose";

const coachSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    shortIntro: { type: String, required: true },
    bio: { type: String, required: true },
    qualifications: { type: String, default: "" },
    experience: { type: String, default: "" },

    assignedPrograms: [{ type: Schema.Types.ObjectId, ref: "Program" }],

    photo: { url: String, alt: String },
    contact: { email: String, phone: String },
    publicContact: { type: Boolean, default: false },

    // Informational only — the head coach's public profile is a separate
    // document from their admin login. This link must never be read by auth
    // code; editing the profile must never change login access.
    linkedAdmin: { type: Schema.Types.ObjectId, ref: "User" },

    status: { type: String, enum: ["draft", "published", "archived"], default: "draft" },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default models.Coach || model("Coach", coachSchema);
