"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
        setError(result?.error || "Sign in failed.");
        setBusy(false);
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
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {error && (
        <div className="a-error" role="alert">
          {error}
        </div>
      )}
      <div>
        <label className="a-label" htmlFor="email" style={{ display: "block", marginBottom: 6 }}>
          Email
        </label>
        <input className="a-input" id="email" name="email" type="email" autoComplete="username" required />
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
        />
      </div>
      <button className="a-btn a-btn-primary" type="submit" disabled={busy} style={{ width: "100%", marginTop: 4 }}>
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
