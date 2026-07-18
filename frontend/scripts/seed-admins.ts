// One-time setup script: creates the academy's two administrator accounts.
// Per admin-dashboard-content.md section 14, there is no "Add Administrator"
// UI in the dashboard — exactly two accounts (owner + head coach) are
// expected to exist, created here once. Re-running is safe: existing emails
// are left untouched, not overwritten.
//
// Usage (from frontend/):
//   npm run seed

import dotenv from "dotenv";
import path from "node:path";

dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

import mongoose from "mongoose";
import User, { hashPassword } from "../src/models/User";

const SEED_ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is not set — check frontend/.env.local");
}
if (!SEED_ADMIN_PASSWORD) {
  throw new Error("SEED_ADMIN_PASSWORD is not set — check frontend/.env.local");
}

const ADMINS = [
  { name: "Rashid Al Falasi", email: "rashid@futuretalents.ae", position: "owner" as const },
  { name: "Youssef Haddad", email: "youssef@futuretalents.ae", position: "head_coach" as const },
];

async function main() {
  await mongoose.connect(MONGODB_URI!);

  for (const admin of ADMINS) {
    const existing = await User.findOne({ email: admin.email });
    if (existing) {
      console.log(`Skipped ${admin.email} — already exists.`);
      continue;
    }

    const passwordHash = await hashPassword(SEED_ADMIN_PASSWORD!);
    await User.create({
      ...admin,
      passwordHash,
      forcePasswordChange: true,
    });
    console.log(`Created ${admin.email} (${admin.position}).`);
  }

  console.log("\nBoth accounts sign in with the SEED_ADMIN_PASSWORD from .env.local.");
  console.log("forcePasswordChange is set — wire that flag up in the login flow so each");
  console.log("admin is required to set their own password on first sign-in.");

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
