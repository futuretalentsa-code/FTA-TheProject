// Recovery: puts a random temporary password on ONE admin account and forces a
// new password on its next login. Bcrypt hashes can't be reversed, so when a
// password is lost this is the only way back in.
//
// Usage, from frontend/: npx tsx scripts/reset-admin-password.ts <email>
// The temporary password is printed once and never stored in plain text.

import dotenv from "dotenv";
import path from "node:path";
import crypto from "node:crypto";

dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

import mongoose from "mongoose";
import User, { hashPassword } from "../src/models/User";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is not set. Check frontend/.env.local");
}

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email) {
    throw new Error("Pass the account's email: npx tsx scripts/reset-admin-password.ts <email>");
  }

  await mongoose.connect(MONGODB_URI!);

  const user = await User.findOne({ email });
  if (!user) {
    await mongoose.disconnect();
    throw new Error(`No admin account with email ${email}.`);
  }

  const temporary = crypto.randomBytes(12).toString("base64url");
  user.passwordHash = await hashPassword(temporary);
  user.forcePasswordChange = true;
  await user.save();

  console.log(`\nReset ${user.email} (${user.position}).`);
  console.log(`Temporary password: ${temporary}`);
  console.log("They will be asked to choose a new password on login.\n");

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
