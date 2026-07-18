import { Schema, model, models, type HydratedDocument } from "mongoose";
import { getNextSequence } from "./Counter";

// Field list follows admin-dashboard-content.md section 7. Exact fields,
// required consent language, and retention rules are still open client
// decisions (source.md open questions #4) — treat this shape as the current
// working draft, not final. Emergency/medical fields are sensitive: never
// project them in list-view queries, only in the single-record detail fetch.
export type RegistrationStatus = "new" | "reviewing" | "approved" | "rejected" | "archived";

const noteSchema = new Schema(
  {
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    text: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

const registrationSchema = new Schema(
  {
    reference: { type: String, unique: true },

    player: {
      fullName: { type: String, required: true },
      dob: { type: Date, required: true },
      gender: String,
      nationality: String,
      school: String,
      previousExperience: String,
      preferredPosition: String,
    },

    program: { type: Schema.Types.ObjectId, ref: "Program", required: true },

    guardian: {
      fullName: { type: String, required: true },
      relationship: { type: String, required: true },
      email: { type: String, required: true },
      primaryPhone: { type: String, required: true },
      altPhone: String,
      address: String,
    },

    // Sensitive — see module comment above.
    emergency: {
      contactName: String,
      relationship: String,
      phone: String,
      medicalConditions: String,
      allergies: String,
      medication: String,
      notes: String,
    },

    consent: {
      termsAccepted: { type: Boolean, required: true },
      medicalDeclarationAccepted: { type: Boolean, required: true },
      photoConsent: { type: Boolean, default: false },
      consentVersion: { type: String, default: "1.0" },
      submittedAt: { type: Date, default: Date.now },
    },

    status: {
      type: String,
      enum: ["new", "reviewing", "approved", "rejected", "archived"] satisfies RegistrationStatus[],
      default: "new",
    },
    rejectionReason: String,

    notes: { type: [noteSchema], default: [] },
  },
  { timestamps: true },
);

registrationSchema.pre("save", async function (this: HydratedDocument<{ reference?: string }>) {
  if (this.isNew && !this.reference) {
    const seq = await getNextSequence("registration");
    this.reference = `REG-${seq}`;
  }
});

registrationSchema.index({ program: 1, status: 1 });

export default models.Registration || model("Registration", registrationSchema);
