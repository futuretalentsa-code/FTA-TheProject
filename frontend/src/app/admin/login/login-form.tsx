"use client";

import { useRouter } from "next/navigation";
import { FormEvent, KeyboardEvent, useRef, useState } from "react";
import { Spinner } from "../spinner";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  // A ref, not `busy` state: it updates synchronously, so a second submit fired
  // in the same tick (e.g. implicit submission *and* the Enter handler both
  // firing) is stopped before it can start a duplicate request.
  const submitting = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), password: data.get("password") }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(result?.error || "Log in failed.");
        setBusy(false);
        submitting.current = false;
        return;
      }
      // Only allow same-site /admin redirect targets.
      const next = new URLSearchParams(window.location.search).get("next");
      const safeNext = next && next.startsWith("/admin") ? next : "/admin";
      router.push(result?.forcePasswordChange ? "/admin/change-password" : safeNext);
      router.refresh();
    } catch {
      setError("Couldn't reach the server. Try again.");
      setBusy(false);
      submitting.current = false;
    }
  }

  // Explicit Enter-to-submit. The native submit button already provides implicit
  // submission, but it can be swallowed (some password managers capture Enter in
  // the password field), so this guarantees it. requestSubmit() routes through
  // onSubmit above, whose re-entrancy guard makes a double-fire a no-op.
  function onKeyDown(event: KeyboardEvent<HTMLFormElement>) {
    if (event.key === "Enter" && !submitting.current) {
      event.preventDefault();
      event.currentTarget.requestSubmit();
    }
  }

  return (
    <form onSubmit={onSubmit} onKeyDown={onKeyDown} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {error && (
        <div className="a-error" role="alert">
          {error}
        </div>
      )}
      <div>
        <label className="a-label" htmlFor="email" style={{ display: "block", marginBottom: 6 }}>
          Email
        </label>
        <input
          className="a-input"
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          disabled={busy}
        />
      </div>
      <div>
        <label className="a-label" htmlFor="password" style={{ display: "block", marginBottom: 6 }}>
          Password
        </label>
        <input
          className="a-input"
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          disabled={busy}
        />
      </div>
      {/* Full-width button: swapping the label in for the spinner changes what is
          inside it, never its box, so nothing on the page shifts. */}
      <button
        className="a-btn a-btn-primary"
        type="submit"
        disabled={busy}
        style={{ width: "100%", marginTop: 4 }}
        aria-busy={busy}
      >
        {busy && <Spinner />}
        {busy ? "Logging in…" : "Log in"}
      </button>
    </form>
  );
}
