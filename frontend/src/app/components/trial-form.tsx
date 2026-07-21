"use client";

import { FormEvent, useState } from "react";

/* Age from a YYYY-MM-DD string, computed client-side as the DOB is entered. */
function calculateAge(dateOfBirth: string) {
  if (!dateOfBirth) return "";
  const birth = new Date(`${dateOfBirth}T00:00:00`);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age -= 1;
  return age >= 0 ? String(age) : "";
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
  | { phase: "success"; reference?: string }
  | { phase: "error"; message: string };

export function TrialForm() {
  const [hasPreviousTeam, setHasPreviousTeam] = useState<"yes" | "no" | "">("");
  const [relationship, setRelationship] = useState<"mom" | "dad" | "">("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [age, setAge] = useState("");
  const [submit, setSubmit] = useState<SubmitState>({ phase: "idle" });

  function handleDateChange(value: string) {
    setDateOfBirth(value);
    setAge(calculateAge(value));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Map the form's field names to the API payload.
    const payload = {
      fullName: data.get("fullName"),
      dob: data.get("dateOfBirth"),
      age: data.get("age"),
      hasPreviousTeam: data.get("hasPreviousTeam"),
      teamName: data.get("teamName"),
      relationship: data.get("relationship"),
      email: data.get("parentEmail"),
      phone: data.get("parentPhone"),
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
      setDateOfBirth("");
      setAge("");
      setSubmit({ phase: "success", reference: result?.reference });
    } catch {
      setSubmit({
        phase: "error",
        message: "Couldn't reach the server. Check your connection and try again.",
      });
    }
  }

  return (
    // The form is always visible — critical, interactive content is never gated
    // behind a scroll-reveal (it can fail to fire and leave the page blank).
    <form
      className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] shadow-[0_28px_90px_rgba(0,0,0,0.22)] backdrop-blur-sm"
      onSubmit={handleSubmit}
    >
      {/* Step 01 — player */}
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
                max={new Date().toISOString().split("T")[0]}
                value={dateOfBirth}
                onChange={(e) => handleDateChange(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="p-label" htmlFor="age">
                Age
              </label>
              <input
                className="p-input"
                id="age"
                name="age"
                type="number"
                min="3"
                max="99"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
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
                      onChange={() => setHasPreviousTeam(option)}
                      required
                    />
                    <span className="p-choice-dot" />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Conditional: previous team name */}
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

        {/* Step 02 — guardian */}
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
              <div className="grid grid-cols-2 gap-3 sm:max-w-[320px]">
                {(["mom", "dad"] as const).map((option) => (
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
                      onChange={() => setRelationship(option)}
                      required
                    />
                    <span className="p-choice-dot" />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>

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
              <input
                className="p-input"
                id="parentPhone"
                name="parentPhone"
                type="tel"
                autoComplete="tel"
                placeholder="+971 50 000 0000"
                required
              />
            </div>
          </div>
        </fieldset>

        {/* Submit */}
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
                color: "var(--p-gold-bright)",
                fontSize: "0.95rem",
              }}
            >
              Thanks — your trial request has been received. Our team will be in touch soon.
              {submit.reference ? ` Your reference is ${submit.reference}.` : ""}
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
