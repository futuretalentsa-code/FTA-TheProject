"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Spinner } from "../spinner";

/* Shared by the forced first-login screen and the account page. `inline` is the
   account-page mode: stay on the page and confirm, instead of moving on to the
   dashboard the way the first-login step does. */
export function ChangePasswordForm({ inline = false }: { inline?: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Captured before the first await: React nulls currentTarget afterwards.
    const form = event.currentTarget;
    const data = new FormData(form);
    setSaved(false);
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
      if (inline) {
        form.reset();
        setSaved(true);
        setBusy(false);
        router.refresh();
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
      {saved && (
        <div
          role="status"
          className="a-body"
          style={{ padding: "10px 14px", border: "1px solid #cfe6d4", background: "var(--a-green-t)", color: "#2f6a3d", borderRadius: "var(--a-radius-md)" }}
        >
          Password updated.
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
        style={inline ? { alignSelf: "flex-start", marginTop: 4 } : { width: "100%", marginTop: 4 }}
        aria-busy={busy}
      >
        {busy && <Spinner />}
        {busy ? "Saving…" : inline ? "Update password" : "Save & continue"}
      </button>
    </form>
  );
}
