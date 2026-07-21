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

  if (!isNonEmptyString(body.relationship)) errors.push("relationship is required.");
  if (!isNonEmptyString(body.email) || !EMAIL_RE.test(body.email))
    errors.push("A valid email is required.");
  if (!isNonEmptyString(body.phone)) errors.push("phone is required.");

  if (errors.length > 0) {
    return Response.json({ error: "Validation failed.", details: errors }, { status: 400 });
  }

  try {
    await connectDatabase();

    const registration = await Registration.create({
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

    return Response.json(
      { ok: true, reference: registration.reference },
      { status: 201 },
    );
  } catch (err) {
    console.error("Failed to save registration:", err);
    return Response.json(
      { error: "Could not save your registration. Please try again." },
      { status: 500 },
    );
  }
}
