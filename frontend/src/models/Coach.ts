import { Schema, model, models } from "mongoose";

// A coach shown on the public Coaches section. `photoUrl` is optional — until
// the client provides real photos, the UI falls back to an initials avatar.
const coachSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true }, // e.g. "Head Coach"
    bio: { type: String, trim: true, default: "" },
    photoUrl: { type: String, trim: true, default: "" },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

coachSchema.index({ order: 1, createdAt: 1 });

export default models.Coach || model("Coach", coachSchema);
