import { Schema, model, models } from "mongoose";

// Mirrors the public contact form (src/app/components/contact-section.tsx)
// exactly: name, email, optional phone, message. `status` exists for the admin
// inbox workflow, not the public form.
//
// Deliberately separate from Registration: a message is a different shape with
// a different lifecycle (read/reply, not approve/reject) and no REG- reference.
export type ContactMessageStatus = "new" | "read" | "replied" | "archived";

export const CONTACT_MESSAGE_STATUSES: ContactMessageStatus[] = [
  "new",
  "read",
  "replied",
  "archived",
];

const contactMessageSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },

    // Optional on the form. When given it is the same "+971 501234567" shape the
    // trial form produces — a country select plus a digits-only national number,
    // rejoined at submit — so both collections store phones identically.
    phone: { type: String, trim: true, maxlength: 40 },

    message: { type: String, required: true, trim: true, maxlength: 5000 },

    status: {
      type: String,
      enum: CONTACT_MESSAGE_STATUSES,
      default: "new",
    },
  },
  { timestamps: true }, // createdAt is when it was sent; updatedAt tracks admin triage
);

// The inbox is "newest first, filtered by status" — same access pattern as the
// registrations list.
contactMessageSchema.index({ status: 1, createdAt: -1 });

export default models.ContactMessage || model("ContactMessage", contactMessageSchema);
