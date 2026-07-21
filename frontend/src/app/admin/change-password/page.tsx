import { ChangePasswordForm } from "./change-password-form";

export default function ChangePasswordPage() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "1.5rem" }}>
      <div className="a-card" style={{ width: "100%", maxWidth: 420, padding: "clamp(1.75rem, 4vw, 2.75rem)" }}>
        <h1 className="a-headline">Set your password</h1>
        <p className="a-body a-muted" style={{ marginTop: 8, marginBottom: 24 }}>
          For security, choose your own password before continuing to the dashboard.
        </p>
        <ChangePasswordForm />
      </div>
    </div>
  );
}
