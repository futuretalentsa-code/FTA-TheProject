"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Spinner } from "../spinner";

export function ChangePasswordForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const currentPassword = String(data.get("currentPassword") || "");
    const newPassword = String(data.get("newPassword") || "");
    const confirm = String(data.get("confirm") || "");

    if (!currentPassword) {
      setError("Enter your current password.");
      return;
    }
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (newPassword.length > 72) {
      setError("Password must be 72 characters or fewer.");
      return;
    }
    if (newPassword === currentPassword) {
      setError("Choose a password different from your current one.");
      return;
    }
    if (newPassword !== confirm) {
      setError("Passwords don't match.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(result?.error || "Couldn't update password.");
        setBusy(false);
        return;
      }
      router.push("/admin");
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
        <label
          className="a-label"
          htmlFor="currentPassword"
          style={{ display: "block", marginBottom: 6 }}
        >
          Current password
        </label>
        <input
          className="a-input"
          id="currentPassword"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          required
          disabled={busy}
        />
      </div>
      <div>
        <label className="a-label" htmlFor="newPassword" style={{ display: "block", marginBottom: 6 }}>
          New password
        </label>
        <input
          className="a-input"
          id="newPassword"
          name="newPassword"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          maxLength={72}
          disabled={busy}
        />
      </div>
      <div>
        <label className="a-label" htmlFor="confirm" style={{ display: "block", marginBottom: 6 }}>
          Confirm password
        </label>
        <input
          className="a-input"
          id="confirm"
          name="confirm"
          type="password"
          autoComplete="new-password"
          required
          disabled={busy}
        />
      </div>
      <button
        className="a-btn a-btn-primary"
        type="submit"
        disabled={busy}
        style={{ width: "100%", marginTop: 4 }}
        aria-busy={busy}
      >
        {busy && <Spinner />}
        {busy ? "Saving…" : "Save & continue"}
      </button>
    </form>
  );
}
