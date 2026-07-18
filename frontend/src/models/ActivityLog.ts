import { Schema, model, models } from "mongoose";

// Read-only from the dashboard (section 15) — nothing in the app should ever
// update or delete a written entry. `position` and `adminName` are
// denormalized at write time so the log still reads correctly even if an
// administrator's name/position changes later.
const activityLogSchema = new Schema(
  {
    admin: { type: Schema.Types.ObjectId, ref: "User" },
    adminName: String,
    position: String,

    action: { type: String, required: true },
    recordType: {
      type: String,
      enum: ["registration", "payment", "program", "coach", "sponsor", "settings", "administrator", "auth"],
      required: true,
    },
    recordId: Schema.Types.ObjectId,
    recordLabel: String,

    summary: { type: String, required: true },
    before: Schema.Types.Mixed,
    after: Schema.Types.Mixed,
    requestId: String,
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

activityLogSchema.index({ createdAt: -1 });
activityLogSchema.index({ recordType: 1, recordId: 1 });

export default models.ActivityLog || model("ActivityLog", activityLogSchema);
