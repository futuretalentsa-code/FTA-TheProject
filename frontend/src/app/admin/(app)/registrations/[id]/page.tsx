import Link from "next/link";
import { notFound } from "next/navigation";
import { getRegistration, REGISTRATION_STATUSES } from "@/lib/registrations-data";
import { Avatar, StatusPill, formatDate, relativeTime } from "../../parts";
import { addNoteAction, updateStatusAction } from "../../actions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function RegistrationDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const reg = await getRegistration(id);
  if (!reg) notFound();
  const now = new Date();

  return (
    <>
      <Link href="/admin/registrations" className="a-morelink" style={{ marginBottom: 4 }}>
        ← All registrations
      </Link>

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 }}>
        <Avatar name={reg.player.fullName} size={48} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1 className="a-headline">{reg.player.fullName}</h1>
          <p className="a-body a-muted" style={{ marginTop: 3 }}>
            {reg.reference} · Age {reg.player.age} · submitted {relativeTime(reg.createdAt, now)}
          </p>
        </div>
        <StatusPill status={reg.status} />
      </div>

      <div className="a-detail-grid">
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <section className="a-panel" style={{ padding: "6px 20px 8px" }}>
            <div className="a-panel-h" style={{ padding: "12px 0 4px" }}>
              <h2>Player</h2>
            </div>
            <Field label="Full name" value={reg.player.fullName} />
            <Field label="Date of birth" value={formatDate(reg.player.dob)} />
            <Field label="Age" value={String(reg.player.age)} />
            <Field
              label="Played before"
              value={reg.previousTeam.played ? reg.previousTeam.teamName || "Yes" : "No"}
            />
          </section>

          <section className="a-panel" style={{ padding: "6px 20px 8px" }}>
            <div className="a-panel-h" style={{ padding: "12px 0 4px" }}>
              <h2>Guardian</h2>
            </div>
            <Field label="Relationship" value={<span style={{ textTransform: "capitalize" }}>{reg.guardian.relationship}</span>} />
            <Field label="Email" value={<a href={`mailto:${reg.guardian.email}`} style={{ color: "#a8842f" }}>{reg.guardian.email}</a>} />
            <Field label="Phone" value={<a href={`tel:${reg.guardian.phone.replace(/\s/g, "")}`} style={{ color: "#a8842f" }}>{reg.guardian.phone}</a>} />
            <Field
              label="Consent"
              value={reg.consentedAt ? `Given ${formatDate(reg.consentedAt)}` : "Not recorded (sent before the consent box)"}
            />
          </section>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <section className="a-panel" style={{ padding: "16px 18px" }}>
            <span className="a-label">Status</span>
            <div className="a-tabs" style={{ marginTop: 10 }}>
              {REGISTRATION_STATUSES.map((s) => (
                <form action={updateStatusAction} key={s}>
                  <input type="hidden" name="id" value={reg.id} />
                  <input type="hidden" name="status" value={s} />
                  <button type="submit" className={`a-tab${reg.status === s ? " on" : ""}`} disabled={reg.status === s}>
                    {s[0].toUpperCase() + s.slice(1)}
                  </button>
                </form>
              ))}
            </div>
          </section>

          <section className="a-panel" style={{ padding: "16px 18px" }}>
            <span className="a-label">Notes</span>
            <div style={{ marginTop: 8 }}>
              {reg.notes.length === 0 ? (
                <p className="a-body a-muted" style={{ padding: "8px 0" }}>
                  No notes yet.
                </p>
              ) : (
                reg.notes.map((n, i) => (
                  <div className="a-note" key={i}>
                    <Avatar name={n.author || "Admin"} size={28} />
                    <div className="t">
                      <span>{n.text}</span>
                      <span className="when">
                        {n.author || "Admin"} · {relativeTime(n.createdAt, now)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
            <form action={addNoteAction} style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 10 }}>
              <input type="hidden" name="id" value={reg.id} />
              <textarea name="text" className="a-textarea" placeholder="Add a note…" required />
              <button type="submit" className="a-btn a-btn-primary" style={{ alignSelf: "flex-start" }}>
                Add note
              </button>
            </form>
          </section>
        </div>
      </div>
    </>
  );
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="a-field">
      <span className="a-label" style={{ alignSelf: "center" }}>
        {label}
      </span>
      <span className="v">{value}</span>
    </div>
  );
}
