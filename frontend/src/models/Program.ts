import { Schema, model, models } from "mongoose";

export type ContentStatus = "draft" | "published" | "archived";

const imageSchema = new Schema(
  { url: String, alt: String },
  { _id: false },
);

const programSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    ageMin: { type: Number, required: true },
    ageMax: { type: Number, required: true },
    shortSummary: { type: String, required: true },
    description: { type: String, required: true },
    benefits: { type: [String], default: [] },

    schedule: {
      days: { type: [String], default: [] },
      startTime: String,
      endTime: String,
    },
    venue: {
      name: String,
      address: String,
      mapUrl: String,
    },

    fee: { type: Number, required: true },
    currency: { type: String, default: "AED" },
    capacity: { type: Number, required: true },
    // Registered count is intentionally NOT stored here — it's derived by
    // counting non-archived/rejected Registration docs for this program, so
    // it can never drift out of sync with the actual registrations.
    registrationOpen: { type: Boolean, default: true },
    waitlist: { type: Boolean, default: false },
    seasonStart: Date,
    seasonEnd: Date,

    mainImage: imageSchema,
    gallery: { type: [imageSchema], default: [] },

    status: {
      type: String,
      enum: ["draft", "published", "archived"] satisfies ContentStatus[],
      default: "draft",
    },
    displayOrder: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
    seo: {
      title: String,
      description: String,
    },
  },
  { timestamps: true },
);

export default models.Program || model("Program", programSchema);
