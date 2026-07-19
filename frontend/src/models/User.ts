import { Schema, model, models, type HydratedDocument } from "mongoose";
import bcrypt from "bcryptjs";

// Per admin-dashboard-content.md section 14: exactly two administrator
// accounts are expected (owner + head coach), both with identical, complete
// access. `position` is a display label only — it must never gate what a
// user can do. There is no "staff" or restricted role in v1.
export type AdminPosition = "owner" | "head_coach";

export interface UserDoc {
  name: string;
  email: string;
  passwordHash: string;
  position: AdminPosition;
  active: boolean;
  forcePasswordChange: boolean;
  lastLoginAt?: Date;
  lastLoginDevice?: string;
  comparePassword(candidate: string): Promise<boolean>;
}

const userSchema = new Schema<UserDoc>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
    position: { type: String, enum: ["owner", "head_coach"], required: true },
    active: { type: Boolean, default: true },
    forcePasswordChange: { type: Boolean, default: false },
    lastLoginAt: { type: Date },
    lastLoginDevice: { type: String },
  },
  { timestamps: true },
);

userSchema.methods.comparePassword = function (
  this: HydratedDocument<UserDoc>,
  candidate: string,
) {
  return bcrypt.compare(candidate, this.passwordHash);
};

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export default models.User || model<UserDoc>("User", userSchema);
