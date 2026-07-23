"use client";

import { FormEvent, useRef, useState } from "react";
import { usePublicData } from "./public-data";
import { Reveal } from "./parts";
import { COUNTRIES, DEFAULT_COUNTRY_ISO, countryFor } from "./country-codes";

const fieldClasses =
  "w-full border-0 border-b border-white/20 bg-transparent px-0 py-3.5 text-[15px] text-white outline-none transition-all duration-500 ease-out placeholder:text-white/35 hover:border-white/40 focus:border-fta-gold focus:outline-none focus:ring-0";

const labelClasses =
  "block font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45";

/* The country code lives in its own select, so the number field is digits only.
   A leading 0 is a national trunk prefix — it is never dialled internationally,
   so it is dropped rather than sent on to the academy. (Same rule as the trial
   form; kept identical so both forms store the same shape.) */
function sanitizeNationalNumber(value: string) {
  return value.replace(/\D/g, "").replace(/^0+/, "");
}

export function ContactSection() {
  const { contact } = usePublicData();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [countryIso, setCountryIso] = useState(DEFAULT_COUNTRY_ISO);
  const [phone, setPhone] = useState("");
  // Synchronous guard: state updates land too late to block a second submit
  // fired in the same tick (the same double-fire the login form hit).
  const inFlight = useRef(false);

  const selectedCountry = countryFor(countryIso);

  const contactDetails = [
    {
      label: "Phone",
      value: contact.phonePrimary,
      href: `tel:${contact.phonePrimary.replace(/\s/g, "")}`,
    },
    {
      label: "Location",
      value: contact.location,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.location)}`,
    },
    {
      label: "Instagram",
      value: `@${contact.instagram}`,
      href: `https://instagram.com/${contact.instagram}`,
    },
    {
      label: "Website",
      value: contact.site,
      href: `https://${contact.site}`,
    },
  ];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;

    // Captured now: `currentTarget` is nulled out by React once we await.
    const form = event.currentTarget;
    const data = new FormData(form);

    setSending(true);
    setError(null);
    setSubmitted(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          // Rejoined here so the API and dashboard still see one phone string.
          // The field is optional, so an empty number stays empty rather than
          // being stored as a bare dialling code.
          phone: phone ? `${selectedCountry?.dial ?? ""} ${phone}` : "",
          message: data.get("message"),
        }),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        setError(body?.error ?? "Could not send your message. Please try again.");
        return;
      }

      // form.reset() only clears uncontrolled fields — the phone pair is React
      // state, so it has to be cleared explicitly or the number survives.
      form.reset();
      setPhone("");
      setCountryIso(DEFAULT_COUNTRY_ISO);
      setSubmitted(true);
    } catch {
      // Network failure — the request never reached the route handler.
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setSending(false);
      inFlight.current = false;
    }
  }

  return (
    <section
      className="relative overflow-hidden bg-[#141210]"
      id="contact"
      style={{
        // Own page now, so the top padding has to clear the fixed 76px header.
        paddingTop: "calc(76px + var(--p-bay))",
        paddingBottom: "var(--p-bay)",
        scrollMarginTop: 90,
      }}
    >
      <div className="pointer-events-none absolute -right-40 top-1/2 size-[520px] -translate-y-1/2 rounded-full border border-white/[0.04]" />
      <div
        className="relative mx-auto grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24"
        style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}
      >
        <div className="flex flex-col items-start">
          <div className="mb-8 h-0.5 w-20 bg-fta-gold shadow-[0_0_20px_rgba(205,164,90,0.25)]" />
          <span className="p-meta text-fta-gold">Future Talents Academy</span>
          <Reveal
            as="h1"
            className="mt-4 font-display text-[clamp(2.75rem,6.2vw,5.25rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em] text-fta-gold"
          >
            Contact Us
          </Reveal>
          <p className="mt-7 max-w-[48ch] text-[15px] leading-7 text-white/55">
            Questions about programs, schedules, or finding the right group?
            Send us a direct message or use the details below.
          </p>

          <div className="mt-10 grid w-full gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {contactDetails.map((item) => (
              <a
                className="group border-l border-white/15 pl-4 transition-all duration-500 ease-out hover:border-fta-gold hover:pl-5"
                href={item.href}
                key={item.label}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                target={item.href.startsWith("http") ? "_blank" : undefined}
              >
                <span className="block font-display text-[10px] font-semibold uppercase tracking-[0.17em] text-fta-gold/70">
                  {item.label}
                </span>
                <span className="mt-1.5 block break-words text-sm font-semibold uppercase leading-5 text-white/70 transition-colors duration-500 group-hover:text-white">
                  {item.value}
                </span>
              </a>
            ))}
          </div>
        </div>

        <Reveal className="rounded-2xl border border-white/10 bg-black/20 p-6 backdrop-blur-sm sm:p-9 lg:p-10">
          <div className="mb-9 flex items-center gap-4">
            <span className="size-2 bg-fta-gold" />
            <h3 className="font-display text-xl font-bold uppercase tracking-[0.05em] text-white">
              Send a Message
            </h3>
            <span className="h-px flex-1 bg-gradient-to-r from-fta-gold/35 to-transparent" />
          </div>

          <form className="grid gap-7" onSubmit={handleSubmit}>
            <div className="grid gap-7 sm:grid-cols-2">
              <label className="grid gap-1" htmlFor="contactName">
                <span className={labelClasses}>Full Name</span>
                <input
                  autoComplete="name"
                  className={fieldClasses}
                  id="contactName"
                  name="name"
                  placeholder="Your full name"
                  required
                  type="text"
                />
              </label>

              <label className="grid gap-1" htmlFor="contactEmail">
                <span className={labelClasses}>Email Address</span>
                <input
                  autoComplete="email"
                  className={fieldClasses}
                  id="contactEmail"
                  name="email"
                  placeholder="you@example.com"
                  required
                  type="email"
                />
              </label>
            </div>

            {/* Two controls, so this is a <div> with a bound <label> rather than
                a wrapping <label> — the same structure the trial form uses. */}
            <div className="grid gap-1">
              <label className={labelClasses} htmlFor="contactPhone">
                Phone Number <span className="normal-case tracking-normal text-white/30">(optional)</span>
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
                    id="contactPhoneCountry"
                    name="contactPhoneCountry"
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
                  autoComplete="tel-national"
                  className={`${fieldClasses} min-w-0 flex-1`}
                  id="contactPhone"
                  inputMode="numeric"
                  maxLength={14}
                  name="contactPhone"
                  onChange={(event) => setPhone(sanitizeNationalNumber(event.target.value))}
                  pattern="[0-9]{4,14}"
                  placeholder="50 000 0000"
                  title="Digits only — no country code, we take that from the list"
                  type="tel"
                  value={phone}
                />
              </div>
            </div>

            <label className="grid gap-1" htmlFor="contactMessage">
              <span className={labelClasses}>Message</span>
              <textarea
                className={`${fieldClasses} min-h-32 resize-y`}
                id="contactMessage"
                name="message"
                placeholder="How can we help?"
                required
                rows={4}
              />
            </label>

            {submitted && (
              <p
                aria-live="polite"
                className="rounded-lg border border-fta-gold/30 bg-fta-gold/10 px-4 py-3 text-sm leading-6 text-fta-gold"
                role="status"
              >
                Thanks — your message has reached the academy. We&apos;ll get back
                to you at the email address you gave us.
              </p>
            )}

            {error && (
              <p
                aria-live="polite"
                className="rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm leading-6 text-red-300"
                role="status"
              >
                {error}
              </p>
            )}

            <button
              className="mt-1 inline-flex min-h-14 items-center justify-center rounded-full bg-fta-gold px-8 font-display text-sm font-bold uppercase tracking-[0.1em] text-fta-sidebar-bg shadow-[0_15px_40px_rgba(205,164,90,0.12)] transition-all duration-500 ease-out hover:scale-[1.02] hover:brightness-105 hover:shadow-[0_20px_55px_rgba(205,164,90,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fta-gold focus-visible:ring-offset-4 focus-visible:ring-offset-fta-sidebar-bg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 sm:w-fit"
              disabled={sending}
              type="submit"
            >
              {sending ? "Sending…" : "Send Message"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
