import { Schema, model, models } from "mongoose";

// A training program / age group (e.g. "Little Talents", ages 4–6). Managed in
// the admin dashboard; `active` controls whether it would show on the public
// site once the public pages read from the database.
const programSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    ageGroup: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: "" },
    sessionsPerWeek: { type: Number, min: 0, max: 14, default: 1 },
    capacity: { type: Number, min: 0, default: 0 },
    active: { type: Boolean, default: true },
    order: { type: Number, default: 0 }, // display order, low → high
  },
  { timestamps: true },
);

programSchema.index({ order: 1, createdAt: 1 });

export default models.Program || model("Program", programSchema);
