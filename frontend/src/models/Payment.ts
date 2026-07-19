import { Schema, model, models, type HydratedDocument } from "mongoose";
import { getNextSequence } from "./Counter";

// Provisional until the client confirms their bank-link provider and whether
// confirmation is automatic or manual (source.md open question #1). v1 only
// supports manual reconciliation by an administrator.
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded" | "not_required";

const statusHistoryEntrySchema = new Schema(
  {
    status: { type: String, required: true },
    changedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

const paymentSchema = new Schema(
  {
    reference: { type: String, unique: true },
    registration: { type: Schema.Types.ObjectId, ref: "Registration", required: true, unique: true },

    expectedAmount: { type: Number, required: true },
    currency: { type: String, default: "AED" },

    method: { type: String, default: "bank_transfer" },
    providerReference: String,

    status: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded", "not_required"] satisfies PaymentStatus[],
      default: "pending",
    },
    confirmationMethod: { type: String, enum: ["manual", "automatic"], default: "manual" },
    confirmedBy: { type: Schema.Types.ObjectId, ref: "User" },
    paidAt: Date,
    notes: String,

    statusHistory: { type: [statusHistoryEntrySchema], default: [] },
  },
  { timestamps: true },
);

paymentSchema.pre("save", async function (this: HydratedDocument<{ reference?: string }>) {
  if (this.isNew && !this.reference) {
    const seq = await getNextSequence("payment");
    this.reference = `PMT-${seq}`;
  }
});

export default models.Payment || model("Payment", paymentSchema);
