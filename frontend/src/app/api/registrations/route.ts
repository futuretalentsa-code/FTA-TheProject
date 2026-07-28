import { connectDatabase } from "@/lib/mongodb";
import Registration from "@/models/Registration";
import { getClientIp, rateLimit, tooManyRequests } from "@/lib/rate-limit";

// Mongoose needs the Node runtime (it does not run on Edge).
export const runtime = "nodejs";

// Anyone can post here, so the ceiling is what stops a script from filling the
// dashboard — and the free-tier 512MB Atlas cluster — overnight. A family
// enrolling several children stays well inside it.
const WINDOW_MS = 60 * 60 * 1000;
const SUBMIT_LIMIT = 5;

// Backstop for the per-IP limit above: x-forwarded-for is ultimately
// client-influenced, so a spoofer can mint fresh per-IP buckets — but no header
// games get past a ceiling on the route itself. Sized far above any real hour
// of sign-ups; its job is to bound what one flood can write to the free-tier
// cluster, not to police individuals.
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

  // Validate exactly the fields the form sends.
  const errors: string[] = [];

  // Upper bounds mirror the schema's maxlength. Without them a single POST can
  // store a multi-megabyte name, which is the cheapest way to fill a free-tier
  // cluster; checking here also turns that into a clean 400 rather than a
  // Mongoose ValidationError surfacing as a 500.
  if (!isNonEmptyString(body.fullName) || body.fullName.trim().length > 120)
    errors.push("fullName is required (120 characters or fewer).");

  if (isNonEmptyString(body.teamName) && body.teamName.trim().length > 120)
    errors.push("teamName must be 120 characters or fewer.");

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
  if (!isNonEmptyString(body.email) || !EMAIL_RE.test(body.email) || body.email.trim().length > 200)
    errors.push("A valid email is required.");
  if (!isNonEmptyString(body.phone) || !PHONE_RE.test(body.phone.trim()))
    errors.push("A valid phone number is required (country code, then the number).");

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
    // Message only, never the error object: a Mongoose ValidationError carries the
    // rejected document, which would put a child's name, DOB, guardian email and
    // phone into the host's plaintext process log.
    console.error("Failed to save registration:", err instanceof Error ? err.message : "unknown error");
    return Response.json(
      { error: "Could not save your registration. Please try again." },
      { status: 500 },
    );
  }
}
