"use client";

import { FormEvent, useState } from "react";

import { COUNTRIES, DEFAULT_COUNTRY_ISO, countryFor } from "./country-codes";

/* The academy coaches ages 4 to 18; the API enforces the same range. */
const MIN_AGE = 4;
const MAX_AGE = 18;

const toIsoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/* The date picker's limits: the oldest birthday still aged 18 today (the day after
   turning 19), and the youngest birthday already aged 4. */
function birthDateBounds() {
  const now = new Date();
  const oldest = new Date(now.getFullYear() - MAX_AGE - 1, now.getMonth(), now.getDate() + 1);
  const youngest = new Date(now.getFullYear() - MIN_AGE, now.getMonth(), now.getDate());
  return { min: toIsoDate(oldest), max: toIsoDate(youngest) };
}

/* Age from a YYYY-MM-DD string, or null until the date is a complete one inside the
   4 to 18 range. A date input reports each keystroke of the year ("0002", "0019",
   "0198"…), so only an in-range result is ever shown. */
function calculateAge(dateOfBirth: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) return null;
  const birth = new Date(`${dateOfBirth}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age -= 1;
  return age >= MIN_AGE && age <= MAX_AGE ? age : null;
}

/* The country code lives in its own select, so the number field is digits only. A
   leading 0 is a national trunk prefix, never dialled internationally, so it is
   dropped rather than sent on to the academy. */
function sanitizeNationalNumber(value: string) {
  return value.replace(/\D/g, "").replace(/^0+/, "");
}

function StepHead({
  step,
  kicker,
  title,
}: {
  step: string;
  kicker: string;
  title: string;
}) {
  return (
    <div
      className="mb-8 flex items-center gap-5 pb-5"
      style={{ borderBottom: "1px solid var(--p-hairline)" }}
    >
      <span className="p-numeral" style={{ fontSize: "2.4rem", color: "var(--p-gold)" }}>
        {step}
      </span>
      <div className="flex flex-col gap-1.5">
        <span className="p-meta">{kicker}</span>
        <h2 className="p-h3" style={{ fontSize: "1.35rem" }}>
          {title}
        </h2>
      </div>
    </div>
  );
}

type SubmitState =
  | { phase: "idle" }
  | { phase: "submitting" }
  | { phase: "success" }
  | { phase: "error"; message: string };

export function TrialForm() {
  const [hasPreviousTeam, setHasPreviousTeam] = useState<"yes" | "no" | "">("");
  const [relationship, setRelationship] = useState<"mom" | "dad" | "other" | "">("");
  const [otherRelationship, setOtherRelationship] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [countryIso, setCountryIso] = useState(DEFAULT_COUNTRY_ISO);
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [submit, setSubmit] = useState<SubmitState>({ phase: "idle" });

  const selectedCountry = countryFor(countryIso);
  const age = calculateAge(dateOfBirth);
  const dobBounds = birthDateBounds();
  // Shown the moment the date is complete. The year must have four real digits
  // first, so the partial years a date input reports mid-typing ("0002",
  // "0201"…) never flash the message.
  const dobError = Number(dateOfBirth.slice(0, 4)) >= 1000 && age === null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      fullName: data.get("fullName"),
      dob: data.get("dateOfBirth"),
      age,
      hasPreviousTeam: data.get("hasPreviousTeam"),
      teamName: data.get("teamName"),
      // "Other" stores the word itself ("uncle"), not the literal "other";
      // the dashboard shows this string as-is, and "Uncle" tells staff more.
      relationship:
        relationship === "other" ? otherRelationship.trim() : relationship,
      email: data.get("parentEmail"),
      // Rejoined here so the API and dashboard still see one phone string.
      phone: `${countryFor(countryIso)?.dial ?? ""} ${phone}`,
      consent,
    };

    setSubmit({ phase: "submitting" });
    try {
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        const message =
          Array.isArray(result?.details) && result.details.length
            ? result.details.join(" ")
            : result?.error || "Something went wrong. Please try again.";
        setSubmit({ phase: "error", message });
        return;
      }

      form.reset();
      setHasPreviousTeam("");
      setRelationship("");
      setOtherRelationship("");
      setDateOfBirth("");
      setPhone("");
      setCountryIso(DEFAULT_COUNTRY_ISO);
      setConsent(false);
      setSubmit({ phase: "success" });
    } catch {
      setSubmit({
        phase: "error",
        message: "Couldn't reach the server. Check your connection and try again.",
      });
    }
  }

  return (
    // Always visible: critical interactive content is never gated behind a
    // scroll-reveal, which can fail to fire and leave the page blank.
    <form
      className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] shadow-[0_28px_90px_rgba(0,0,0,0.22)] backdrop-blur-sm"
      onSubmit={handleSubmit}
    >
        <fieldset style={{ padding: "clamp(1.5rem, 4vw, 2.75rem)", border: 0, margin: 0 }}>
          <legend className="sr-only">Player details</legend>
          <StepHead step="01" kicker="Registration" title="Player details" />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="p-label" htmlFor="fullName">
                Full name
              </label>
              <input
                className="p-input"
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Player's full name"
                required
              />
            </div>

            <div>
              <label className="p-label" htmlFor="dateOfBirth">
                Date of birth
              </label>
              <input
                className="p-input"
                id="dateOfBirth"
                name="dateOfBirth"
                type="date"
                min={dobBounds.min}
                max={dobBounds.max}
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                aria-invalid={dobError}
                aria-describedby={dobError ? "dateOfBirthError" : undefined}
                required
              />
              {dobError && (
                <p id="dateOfBirthError" className="p-field-note">
                  We train players aged {MIN_AGE} to {MAX_AGE}. Please check the date of birth.
                </p>
              )}
            </div>

            <div>
              <label className="p-label" htmlFor="age">
                Age
              </label>
              <input
                className="p-input"
                id="age"
                name="age"
                type="text"
                placeholder="From date of birth"
                value={age ?? ""}
                readOnly
                tabIndex={-1}
              />
            </div>

            <fieldset className="md:col-span-2" style={{ border: 0, margin: 0, padding: 0 }}>
              <legend className="p-label">Played for a team before?</legend>
              <div className="grid grid-cols-2 gap-3 sm:max-w-[320px]">
                {(["yes", "no"] as const).map((option) => (
                  <label
                    key={option}
                    className="p-choice"
                    data-selected={hasPreviousTeam === option}
                  >
                    <input
                      className="sr-only"
                      type="radio"
                      name="hasPreviousTeam"
                      value={option}
                      checked={hasPreviousTeam === option}
                      onChange={() => setHasPreviousTeam(option)}
                      required
                    />
                    <span className="p-choice-dot" />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>

            <div
              className="grid md:col-span-2"
              style={{
                gridTemplateRows: hasPreviousTeam === "yes" ? "1fr" : "0fr",
                opacity: hasPreviousTeam === "yes" ? 1 : 0,
                transition: "grid-template-rows 320ms var(--p-ease), opacity 320ms var(--p-ease)",
              }}
            >
              <div style={{ overflow: "hidden" }}>
                <label className="p-label" htmlFor="teamName">
                  Previous team name
                </label>
                <input
                  className="p-input"
                  id="teamName"
                  name="teamName"
                  type="text"
                  placeholder="Enter the team's name"
                  disabled={hasPreviousTeam !== "yes"}
                  required={hasPreviousTeam === "yes"}
                />
              </div>
            </div>
          </div>
        </fieldset>

        <fieldset
          style={{
            padding: "clamp(1.5rem, 4vw, 2.75rem)",
            border: 0,
            borderTop: "1px solid var(--p-hairline)",
            margin: 0,
            background: "transparent",
          }}
        >
          <legend className="sr-only">Parent contact</legend>
          <StepHead step="02" kicker="Guardian" title="Parent contact" />

          <div className="grid gap-6 md:grid-cols-2">
            <fieldset className="md:col-span-2" style={{ border: 0, margin: 0, padding: 0 }}>
              <legend className="p-label">Relationship</legend>
              <div className="grid grid-cols-3 gap-3 sm:max-w-[420px]">
                {(["mom", "dad", "other"] as const).map((option) => (
                  <label
                    key={option}
                    className="p-choice"
                    data-selected={relationship === option}
                    style={{ textTransform: "capitalize" }}
                  >
                    <input
                      className="sr-only"
                      type="radio"
                      name="relationship"
                      value={option}
                      checked={relationship === option}
                      onChange={() => setRelationship(option)}
                      required
                    />
                    <span className="p-choice-dot" />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>

            <div
              className="grid md:col-span-2"
              style={{
                gridTemplateRows: relationship === "other" ? "1fr" : "0fr",
                opacity: relationship === "other" ? 1 : 0,
                transition: "grid-template-rows 320ms var(--p-ease), opacity 320ms var(--p-ease)",
              }}
            >
              <div style={{ overflow: "hidden" }}>
                <label className="p-label" htmlFor="otherRelationship">
                  Relationship to the player
                </label>
                <input
                  className="p-input"
                  id="otherRelationship"
                  name="otherRelationship"
                  type="text"
                  placeholder="Uncle, aunt, grandparent, guardian…"
                  maxLength={40}
                  value={otherRelationship}
                  onChange={(event) => setOtherRelationship(event.target.value)}
                  disabled={relationship !== "other"}
                  required={relationship === "other"}
                />
              </div>
            </div>

            <div>
              <label className="p-label" htmlFor="parentEmail">
                Email
              </label>
              <input
                className="p-input"
                id="parentEmail"
                name="parentEmail"
                type="email"
                autoComplete="email"
                placeholder="parent@example.com"
                required
              />
            </div>

            <div>
              <label className="p-label" htmlFor="parentPhone">
                Phone number
              </label>
              <div className="p-phone-row">
                {/* The native select sits transparent over the face below, so the
                    dropdown keeps full country names while the closed control
                    shows only flag + code. */}
                <span className="p-select-shell">
                  <span className="p-select-face" aria-hidden="true">
                    {selectedCountry?.flag} {selectedCountry?.dial}
                  </span>
                  <select
                    className="p-select-native"
                    id="parentPhoneCountry"
                    name="parentPhoneCountry"
                    aria-label="Country dialling code"
                    value={countryIso}
                    onChange={(event) => setCountryIso(event.target.value)}
                  >
                    {COUNTRIES.map((country) => (
                      <option key={country.iso} value={country.iso}>
                        {country.flag} {country.dial} {country.name}
                      </option>
                    ))}
                  </select>
                </span>
                <input
                  className="p-input"
                  id="parentPhone"
                  name="parentPhone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="50 000 0000"
                  value={phone}
                  onChange={(event) =>
                    setPhone(sanitizeNationalNumber(event.target.value))
                  }
                  pattern="[0-9]{4,14}"
                  title="Digits only, no country code. We take that from the list"
                  maxLength={14}
                  required
                />
              </div>
            </div>
          </div>
        </fieldset>

        <div style={{ padding: "clamp(1.5rem, 4vw, 2.75rem)", borderTop: "1px solid var(--p-hairline)" }}>
          {submit.phase === "success" && (
            <div
              role="status"
              aria-live="polite"
              className="p-body mb-5"
              style={{
                margin: "0 0 1.25rem",
                padding: "0.85rem 1rem",
                border: "1px solid var(--p-gold-dim)",
                background: "rgb(205 164 90 / 10%)",
                color: "var(--p-gold)",
                fontSize: "0.95rem",
              }}
            >
              Thanks, your trial request has been received. Our team will be in touch soon.
            </div>
          )}
          {submit.phase === "error" && (
            <div
              role="alert"
              aria-live="assertive"
              className="p-body mb-5"
              style={{
                margin: "0 0 1.25rem",
                padding: "0.85rem 1rem",
                border: "1px solid rgb(214 118 92 / 45%)",
                background: "rgb(214 118 92 / 12%)",
                color: "#e0a68f",
                fontSize: "0.95rem",
              }}
            >
              {submit.message}
            </div>
          )}
          {/* Required consent to how the academy uses these details. The route
              enforces it too. */}
          <label className="p-check" htmlFor="consent">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              required
            />
            <span>
              I consent to Future Talents Academy storing the details in this form and using
              them to contact me about this trial.
            </span>
          </label>
          <button
            type="submit"
            className="p-btn p-btn-primary rounded-full transition-all duration-500 ease-out hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
            style={{ width: "100%" }}
            disabled={submit.phase === "submitting"}
            aria-busy={submit.phase === "submitting"}
          >
            {submit.phase === "submitting" ? "Submitting…" : "Submit trial request"}
          </button>
          <p className="p-body" style={{ marginTop: "1rem", fontSize: "0.8rem", color: "var(--p-cream-50)" }}>
            By submitting this form, you agree to be contacted by Future Talents Academy
            regarding your trial request.
          </p>
        </div>
      </form>
  );
}
