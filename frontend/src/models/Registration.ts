import { Schema, model, models, type HydratedDocument } from "mongoose";
import { getNextSequence } from "./Counter";

// Mirrors the client-approved trial form exactly (src/app/components/trial-form.tsx);
// fields the form does not collect are intentionally absent. `status` and `notes`
// belong to the dashboard workflow, not the public form.
export type RegistrationStatus = "new" | "reviewing" | "approved" | "rejected" | "archived";

const noteSchema = new Schema(
  {
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    text: { type: String, required: true, maxlength: 2000 },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

const registrationSchema = new Schema(
  {
    // Human-readable id shown in the dashboard, e.g. REG-1042. Set on first save.
    reference: { type: String, unique: true },

    // maxlength mirrors the caps in /api/registrations - a second line of defence,
    // not the first. Only new writes are validated.
    player: {
      fullName: { type: String, required: true, trim: true, maxlength: 120 },
      dob: { type: Date, required: true },
      age: { type: Number, required: true, min: 4, max: 18 },
    },

    previousTeam: {
      played: { type: Boolean, required: true },
      teamName: { type: String, trim: true, maxlength: 120 },
    },

    guardian: {
      relationship: { type: String, required: true, trim: true, maxlength: 40 },
      email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
      phone: { type: String, required: true, trim: true, maxlength: 40 },
    },

    // When the guardian ticked the form's consent box. Required by the route for
    // every new submission; absent on registrations made before the box existed
    // (2026-10-11), so it is not `required` here.
    consentedAt: { type: Date },

    status: {
      type: String,
      enum: ["new", "reviewing", "approved", "rejected", "archived"] satisfies RegistrationStatus[],
      default: "new",
    },

    // Added by admins in the dashboard; empty when a registration first arrives.
    notes: { type: [noteSchema], default: [] },
  },
  { timestamps: true }, // createdAt is the submission time; updatedAt tracks admin edits
);

registrationSchema.pre("save", async function (this: HydratedDocument<{ reference?: string }>) {
  if (this.isNew && !this.reference) {
    const seq = await getNextSequence("registration");
    this.reference = `REG-${seq}`;
  }
});

// The dashboard list is "newest first, filtered by status".
registrationSchema.index({ status: 1, createdAt: -1 });

export default models.Registration || model("Registration", registrationSchema);
