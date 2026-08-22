import { connectDatabase } from "@/lib/mongodb";
import ContactMessage from "@/models/ContactMessage";
import { getClientIp, rateLimit, tooManyRequests } from "@/lib/rate-limit";

// Mongoose needs the Node runtime (it does not run on Edge).
export const runtime = "nodejs";

// Enough for a genuine follow-up, far too little to flood the inbox.
const WINDOW_MS = 60 * 60 * 1000;
const SUBMIT_LIMIT = 5;

// Backstop for the per-IP limit above, same reasoning as /api/registrations:
// x-forwarded-for is client-influenced, a route-wide ceiling is not.
const GLOBAL_LIMIT = 100;

type Payload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
};

const isNonEmptyString = (v: unknown): v is string =>
  typeof v === "string" && v.trim().length > 0;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// The shape the country select + number field submits, same as the trial form's.
const PHONE_RE = /^\+\d{1,4} \d{4,14}$/;

/**
 * Public endpoint - the contact form POSTs here, no auth. Every rule the form
 * enforces is enforced again here, and lengths are capped to match the schema so an
 * oversized field is a clean 400 rather than a Mongoose error surfacing as a 500.
 */
export async function POST(request: Request) {
  const limit = rateLimit(`contact:${getClientIp(request)}`, SUBMIT_LIMIT, WINDOW_MS);
  if (!limit.ok) {
    return tooManyRequests(
      "Too many messages from this connection. Please try again later.",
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

  if (!isNonEmptyString(body.name) || body.name.trim().length > 120)
    errors.push("name is required (120 characters or fewer).");

  if (!isNonEmptyString(body.email) || !EMAIL_RE.test(body.email.trim()) || body.email.trim().length > 200)
    errors.push("A valid email is required.");

  // Optional, but a number that IS given has to be the canonical shape.
  const phone = isNonEmptyString(body.phone) ? body.phone.trim() : "";
  if (phone && !PHONE_RE.test(phone))
    errors.push("A valid phone number is required (country code, then the number).");

  if (!isNonEmptyString(body.message) || body.message.trim().length > 5000)
    errors.push("message is required (5000 characters or fewer).");

  if (errors.length > 0) {
    return Response.json({ error: "Validation failed.", details: errors }, { status: 400 });
  }

  // Counted after validation so malformed junk can't burn the shared budget.
  const globalLimit = rateLimit("contact:all", GLOBAL_LIMIT, WINDOW_MS);
  if (!globalLimit.ok) {
    return tooManyRequests(
      "We're receiving a lot of messages right now. Please try again later.",
      globalLimit.retryAfter,
    );
  }

  try {
    await connectDatabase();

    await ContactMessage.create({
      name: (body.name as string).trim(),
      email: (body.email as string).trim(),
      phone: phone || undefined,
      message: (body.message as string).trim(),
    });

    return Response.json({ ok: true }, { status: 201 });
  } catch (err) {
    // Message only: the error object would carry the sender's details into the log.
    console.error("Failed to save contact message:", err instanceof Error ? err.message : "unknown error");
    return Response.json(
      { error: "Could not send your message. Please try again." },
      { status: 500 },
    );
  }
}
