import { connectDatabase } from "@/lib/mongodb";
import Registration from "@/models/Registration";

// Mongoose needs the Node runtime (it does not run on Edge).
export const runtime = "nodejs";

type Payload = {
  fullName?: unknown;
  dob?: unknown;
  age?: unknown;
  hasPreviousTeam?: unknown;
  teamName?: unknown;
  relationship?: unknown;
  email?: unknown;
  phone?: unknown;
};

const isNonEmptyString = (v: unknown): v is string =>
  typeof v === "string" && v.trim().length > 0;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// "+<dial code> <national number>" — the shape the trial form submits.
const PHONE_RE = /^\+\d{1,4} \d{4,14}$/;

/**
 * Public endpoint — the trial-registration form POSTs here. No auth (anyone can
 * submit a trial request). Validates the client-approved form's fields, then
 * stores one Registration with status "new" for the admin dashboard to triage.
 */
export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Validate exactly the fields the form sends.
  const errors: string[] = [];

  if (!isNonEmptyString(body.fullName)) errors.push("fullName is required.");

  const dobDate = typeof body.dob === "string" ? new Date(body.dob) : null;
  if (!dobDate || Number.isNaN(dobDate.getTime())) errors.push("A valid dob is required.");

  const age = Number(body.age);
  if (!Number.isInteger(age) || age < 3 || age > 99) errors.push("age must be between 3 and 99.");

  const played =
    body.hasPreviousTeam === "yes" ? true : body.hasPreviousTeam === "no" ? false : null;
  if (played === null) errors.push("hasPreviousTeam must be 'yes' or 'no'.");

  // Free text now: "mom"/"dad" or whatever the "other" branch supplied
  // ("uncle", "grandmother"). Bounded so it stays a label, not a paragraph.
  if (!isNonEmptyString(body.relationship) || body.relationship.trim().length > 40)
    errors.push("relationship is required (40 characters or fewer).");
  if (!isNonEmptyString(body.email) || !EMAIL_RE.test(body.email))
    errors.push("A valid email is required.");
  if (!isNonEmptyString(body.phone) || !PHONE_RE.test(body.phone.trim()))
    errors.push("A valid phone number is required (country code, then the number).");

  if (errors.length > 0) {
    return Response.json({ error: "Validation failed.", details: errors }, { status: 400 });
  }

  try {
    await connectDatabase();

    // Not captured: the reference is generated and stored (for admin triage) but
    // deliberately not returned — it is internal, and its sequence would leak the
    // registration count to anyone inspecting the response.
    await Registration.create({
      player: {
        fullName: (body.fullName as string).trim(),
        dob: dobDate,
        age,
      },
      previousTeam: {
        played,
        // Only meaningful when they played before.
        teamName: played && isNonEmptyString(body.teamName) ? body.teamName.trim() : undefined,
      },
      guardian: {
        relationship: (body.relationship as string).trim(),
        email: (body.email as string).trim(),
        phone: (body.phone as string).trim(),
      },
    });

    return Response.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("Failed to save registration:", err);
    return Response.json(
      { error: "Could not save your registration. Please try again." },
      { status: 500 },
    );
  }
}
