// Read-only diagnostic: answers "which admin accounts does this password open?"
//
// The two admin hashes were written by `npm run seed` from whatever
// SEED_ADMIN_PASSWORD held at the time. If that value has since changed or been
// removed, the only way to know whether a candidate is still the live password is
// to compare it against the stored bcrypt hash. This does that and writes nothing.
//
// Usage, from frontend/: npm run check-password
// The password is typed at a hidden prompt, so it never lands in shell history.

import dotenv from "dotenv";
import path from "node:path";

dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

import mongoose from "mongoose";
import User from "../src/models/User";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is not set. Check frontend/.env.local");
}

const ENTER = ["\r", "\n"];
const EOT = "\u0004"; // ctrl-D
const ETX = "\u0003"; // ctrl-C
const BACKSPACE = ["\u007f", "\b"];

function promptHidden(label: string): Promise<string> {
  return new Promise((resolve) => {
    const stdin = process.stdin;

    // Piped input (echo 'pw' | npm run check-password) has no TTY to mute.
    if (!stdin.isTTY) {
      let piped = "";
      stdin.setEncoding("utf8");
      stdin.on("data", (chunk) => (piped += chunk));
      stdin.on("end", () => resolve(piped.replace(/\r?\n$/, "")));
      return;
    }

    process.stdout.write(label);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");

    let buffer = "";
    const finish = () => {
      stdin.setRawMode(false);
      stdin.pause();
      stdin.removeListener("data", onData);
      process.stdout.write("\n");
      resolve(buffer);
    };

    // Raw mode delivers whole chunks, not single keys, so a pasted password
    // arrives with its trailing newline inside the same chunk. Walk it per
    // character or the Enter that ends a paste is never seen.
    const onData = (chunk: string) => {
      for (const char of chunk) {
        if (ENTER.includes(char) || char === EOT) return finish();
        if (char === ETX) {
          stdin.setRawMode(false);
          process.stdout.write("\n");
          process.exit(130);
        }
        if (BACKSPACE.includes(char)) buffer = buffer.slice(0, -1);
        else buffer += char;
      }
    };

    stdin.on("data", onData);
  });
}

async function main() {
  const candidate = await promptHidden("Password to test (input hidden): ");
  if (!candidate) {
    throw new Error("No password entered.");
  }

  await mongoose.connect(MONGODB_URI!);

  const users = await User.find({}).sort({ position: 1 });
  if (users.length === 0) {
    console.log("No admin accounts exist. Run `npm run seed` first.");
    await mongoose.disconnect();
    return;
  }

  const dbName = mongoose.connection.db!.databaseName;
  console.log(`\nTesting against ${users.length} account(s) in "${dbName}":\n`);

  let matches = 0;
  for (const user of users) {
    const ok = await user.comparePassword(candidate);
    if (ok) matches += 1;

    const state = user.forcePasswordChange
      ? "still on the seeded password"
      : "has set their own password";
    const seen = user.lastLoginAt
      ? `last login ${user.lastLoginAt.toISOString()}`
      : "never logged in";

    console.log(`  ${ok ? "MATCH   " : "no match"}  ${user.email}`);
    console.log(`            ${user.position}, ${state}, ${seen}\n`);
  }

  console.log(
    matches === 0
      ? "This password opens none of the accounts."
      : `This password opens ${matches} of ${users.length} account(s).`,
  );

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
