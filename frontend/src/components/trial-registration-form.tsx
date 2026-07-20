"use client";

import { FormEvent, useState } from "react";

const inputClasses =
  "min-h-12 w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[15px] text-[#f7f5f0] outline-none transition placeholder:text-white/25 hover:border-white/20 focus:border-gold focus:ring-2 focus:ring-gold/15 [color-scheme:dark]";

const labelClasses =
  "mb-2 block text-[12px] font-bold uppercase tracking-[0.12em] text-white/65";

function calculateAge(dateOfBirth: string) {
  if (!dateOfBirth) return "";

  const birthDate = new Date(`${dateOfBirth}T00:00:00`);
  const currentDate = new Date();
  let age = currentDate.getFullYear() - birthDate.getFullYear();
  const monthDifference = currentDate.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 && currentDate.getDate() < birthDate.getDate())
  ) {
    age -= 1;
  }

  return age >= 0 ? String(age) : "";
}

export function TrialRegistrationForm() {
  const [hasPreviousTeam, setHasPreviousTeam] = useState<"yes" | "no" | "">("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [age, setAge] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleDateChange(value: string) {
    setDateOfBirth(value);
    setAge(calculateAge(value));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
    setHasPreviousTeam("");
    setDateOfBirth("");
    setAge("");
  }

  return (
    <form
      className="overflow-hidden rounded-[22px] border border-white/10 bg-[#201f1d]/95 shadow-[0_28px_90px_rgba(0,0,0,0.4)]"
      onSubmit={handleSubmit}
    >
      <fieldset className="p-6 sm:p-9 lg:p-11">
        <legend className="sr-only">Player Details</legend>
        <div className="mb-8 flex items-center gap-4 border-b border-white/10 pb-5">
          <span className="flex size-9 items-center justify-center rounded-full bg-gold font-display text-sm font-bold text-[#161310]">
            01
          </span>
          <div>
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Registration
            </span>
            <h2 className="font-display text-[25px] font-bold uppercase text-[#f7f5f0]">
              Player Details
            </h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className={labelClasses} htmlFor="fullName">
              Full Name
            </label>
            <input
              autoComplete="name"
              className={inputClasses}
              id="fullName"
              name="fullName"
              placeholder="Player's full name"
              required
              type="text"
            />
          </div>

          <div>
            <label className={labelClasses} htmlFor="dateOfBirth">
              Date of Birth
            </label>
            <input
              className={inputClasses}
              id="dateOfBirth"
              max={new Date().toISOString().split("T")[0]}
              name="dateOfBirth"
              onChange={(event) => handleDateChange(event.target.value)}
              required
              type="date"
              value={dateOfBirth}
            />
          </div>

          <div>
            <label className={labelClasses} htmlFor="age">
              Age
            </label>
            <input
              className={inputClasses}
              id="age"
              max="99"
              min="3"
              name="age"
              onChange={(event) => setAge(event.target.value)}
              placeholder="Age"
              required
              type="number"
              value={age}
            />
          </div>

          <fieldset className="md:col-span-2">
            <legend className={labelClasses}>Played for a team before?</legend>
            <div className="grid grid-cols-2 gap-3 sm:max-w-[320px]">
              {(["yes", "no"] as const).map((option) => (
                <label
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold uppercase transition ${
                    hasPreviousTeam === option
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-white/10 bg-white/[0.04] text-white/60 hover:border-white/25"
                  }`}
                  key={option}
                >
                  <input
                    className="sr-only"
                    name="hasPreviousTeam"
                    onChange={() => setHasPreviousTeam(option)}
                    required
                    type="radio"
                    value={option}
                  />
                  <span
                    className={`size-2.5 rounded-full ${
                      hasPreviousTeam === option ? "bg-gold" : "bg-white/25"
                    }`}
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>

          <div
            className={`grid transition-[grid-template-rows,opacity] duration-300 md:col-span-2 ${
              hasPreviousTeam === "yes"
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <label className={labelClasses} htmlFor="teamName">
                Previous Team Name
              </label>
              <input
                className={inputClasses}
                disabled={hasPreviousTeam !== "yes"}
                id="teamName"
                name="teamName"
                placeholder="Enter the team's name"
                required={hasPreviousTeam === "yes"}
                type="text"
              />
            </div>
          </div>
        </div>
      </fieldset>

      <fieldset className="border-t border-white/10 bg-black/15 p-6 sm:p-9 lg:p-11">
        <legend className="sr-only">Parent Contact</legend>
        <div className="mb-8 flex items-center gap-4 border-b border-white/10 pb-5">
          <span className="flex size-9 items-center justify-center rounded-full bg-gold font-display text-sm font-bold text-[#161310]">
            02
          </span>
          <div>
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Guardian
            </span>
            <h2 className="font-display text-[25px] font-bold uppercase text-[#f7f5f0]">
              Parent Contact
            </h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <fieldset className="md:col-span-2">
            <legend className={labelClasses}>Relationship</legend>
            <div className="grid grid-cols-2 gap-3 sm:max-w-[320px]">
              {(["Mom", "Dad"] as const).map((relationship) => (
                <label
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white/65 transition hover:border-gold/50 has-[:checked]:border-gold has-[:checked]:bg-gold/10 has-[:checked]:text-gold"
                  key={relationship}
                >
                  <input
                    className="size-4 accent-[#cda45a]"
                    name="relationship"
                    required
                    type="radio"
                    value={relationship.toLowerCase()}
                  />
                  {relationship}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label className={labelClasses} htmlFor="parentEmail">
              Email
            </label>
            <input
              autoComplete="email"
              className={inputClasses}
              id="parentEmail"
              name="parentEmail"
              placeholder="parent@example.com"
              required
              type="email"
            />
          </div>

          <div>
            <label className={labelClasses} htmlFor="parentPhone">
              Phone Number
            </label>
            <input
              autoComplete="tel"
              className={inputClasses}
              id="parentPhone"
              name="parentPhone"
              placeholder="+971 50 000 0000"
              required
              type="tel"
            />
          </div>
        </div>
      </fieldset>

      <div className="border-t border-white/10 p-6 sm:p-9 lg:px-11">
        {submitted && (
          <div
            aria-live="polite"
            className="mb-5 rounded-xl border border-gold/35 bg-gold/10 px-4 py-3 text-sm leading-6 text-[#f4d58d]"
            role="status"
          >
            Your details have been validated. Connect this form handler to your
            registration API to store and send trial requests.
          </div>
        )}
        <button
          className="flex min-h-[54px] w-full items-center justify-center rounded-full bg-gold px-8 py-4 font-display text-[15px] font-bold uppercase tracking-[0.06em] text-[#161310] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#201f1d] sm:w-auto sm:min-w-[220px]"
          type="submit"
        >
          Submit Trial Request
        </button>
        <p className="mt-4 max-w-[62ch] text-xs leading-5 text-white/35">
          By submitting this form, you agree to be contacted by Future Talents
          Academy regarding your trial request.
        </p>
      </div>
    </form>
  );
}
