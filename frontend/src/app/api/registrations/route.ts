import { connectDatabase } from "@/lib/mongodb";
import Registration from "@/models/Registration";
import { getClientIp, rateLimit, tooManyRequests } from "@/lib/rate-limit";

// Mongoose needs the Node runtime (it does not run on Edge).
export const runtime = "nodejs";

// Anyone can post here, so the ceiling is what stops a script from filling the
// dashboard, and the free-tier 512MB cluster, overnight.
const WINDOW_MS = 60 * 60 * 1000;
const SUBMIT_LIMIT = 5;

// Backstop for the per-IP limit: x-forwarded-for is client-influenced, so a spoofer
// can mint fresh per-IP buckets, but no header games get past a ceiling on the route
// itself. Sized far above any real hour of sign-ups.
const GLOBAL_LIMIT = 100;

type Payload = {
  fullName?: unknown;
  dob?: unknown;
  age?: unknown;
  hasPreviousTeam?: unknown;
  teamName?: unknown;
  relationship?: unknown;
  email?: unknown;
  phone?: unknown;
  consent?: unknown;
};

const isNonEmptyString = (v: unknown): v is string =>
  typeof v === "string" && v.trim().length > 0;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// "+<dial code> <national number>", the shape the trial form submits.
const PHONE_RE = /^\+\d{1,4} \d{4,14}$/;

// The academy coaches ages 4 to 18, the same range the form's date picker allows.
const MIN_AGE = 4;
const MAX_AGE = 18;

/** Whole years from a YYYY-MM-DD birth date to today. */
function ageFrom(dob: Date) {
  const now = new Date();
  let age = now.getUTCFullYear() - dob.getUTCFullYear();
  const m = now.getUTCMonth() - dob.getUTCMonth();
  if (m < 0 || (m === 0 && now.getUTCDate() < dob.getUTCDate())) age -= 1;
  return age;
}

/**
 * Public endpoint - the trial form POSTs here, no auth. Every rule the form enforces
 * is enforced again below; the client-side checks are UX, this is what protects the
 * data. Stores one Registration with status "new" for the dashboard to triage.
 */
export async function POST(request: Request) {
  const limit = rateLimit(`registrations:${getClientIp(request)}`, SUBMIT_LIMIT, WINDOW_MS);
  if (!limit.ok) {
    return tooManyRequests(
      "Too many registrations from this connection. Please try again later.",
      limit.retryAfter,
    );
  }

  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const errors: string[] = [];

  // Upper bounds mirror the schema's maxlength. Uncapped, one POST can store a
  // multi-megabyte name; checking here also makes that a clean 400, not a 500.
  if (!isNonEmptyString(body.fullName) || body.fullName.trim().length > 120)
    errors.push("fullName is required (120 characters or fewer).");

  if (isNonEmptyString(body.teamName) && body.teamName.trim().length > 120)
    errors.push("teamName must be 120 characters or fewer.");

  const dobDate =
    typeof body.dob === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.dob) ? new Date(body.dob) : null;
  // The stored age is worked out from the date of birth here, never taken from the
  // client, so the two can't disagree. `body.age` is ignored.
  const age = dobDate && !Number.isNaN(dobDate.getTime()) ? ageFrom(dobDate) : null;
  if (age === null) errors.push("A valid date of birth is required.");
  else if (age < MIN_AGE || age > MAX_AGE)
    errors.push(`We train players aged ${MIN_AGE} to ${MAX_AGE}. Please check the date of birth.`);

  const played =
    body.hasPreviousTeam === "yes" ? true : body.hasPreviousTeam === "no" ? false : null;
  if (played === null) errors.push("hasPreviousTeam must be 'yes' or 'no'.");

  // Free text: "mom"/"dad", or whatever the "other" branch supplied ("uncle").
  if (!isNonEmptyString(body.relationship) || body.relationship.trim().length > 40)
    errors.push("relationship is required (40 characters or fewer).");
  if (!isNonEmptyString(body.email) || !EMAIL_RE.test(body.email) || body.email.trim().length > 200)
    errors.push("A valid email is required.");
  if (!isNonEmptyString(body.phone) || !PHONE_RE.test(body.phone.trim()))
    errors.push("A valid phone number is required (country code, then the number).");
  // Strictly true, not truthy: the consent box must have been ticked.
  if (body.consent !== true)
    errors.push("Please tick the consent box to agree to how we use these details.");

  if (errors.length > 0) {
    return Response.json({ error: "Validation failed.", details: errors }, { status: 400 });
  }

  // Counted after validation so malformed junk can't burn the shared budget.
  const globalLimit = rateLimit("registrations:all", GLOBAL_LIMIT, WINDOW_MS);
  if (!globalLimit.ok) {
    return tooManyRequests(
      "We're receiving a lot of registrations right now. Please try again later.",
      globalLimit.retryAfter,
    );
  }

  try {
    await connectDatabase();

    // Generated and stored for admin triage but deliberately not returned: the
    // sequence would leak the registration count to anyone reading the response.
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
      // Server time, not the client's: the record of when consent was given.
      consentedAt: new Date(),
    });

    return Response.json({ ok: true }, { status: 201 });
  } catch (err) {
    // Message only, never the error object: a Mongoose ValidationError carries the
    // rejected document, which would put a child's details in the process log.
    console.error("Failed to save registration:", err instanceof Error ? err.message : "unknown error");
    return Response.json(
      { error: "Could not save your registration. Please try again." },
      { status: 500 },
    );
  }
}
