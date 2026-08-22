import Link from "next/link";
import type { CoachView } from "@/lib/coaches-data";

export function CoachForm({
  coach,
  action,
}: {
  coach?: CoachView;
  action: (formData: FormData) => void;
}) {
  return (
    <form action={action} className="a-panel" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18, maxWidth: 640 }}>
      {coach && <input type="hidden" name="id" value={coach.id} />}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <label style={{ display: "block" }}>
          <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Name</span>
          <input className="a-input" name="name" defaultValue={coach?.name} placeholder="Full name" required />
        </label>
        <label style={{ display: "block" }}>
          <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Role</span>
          <input className="a-input" name="role" defaultValue={coach?.role} placeholder="Head Coach" required />
        </label>
      </div>

      <label style={{ display: "block" }}>
        <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Bio</span>
        <textarea className="a-textarea" name="bio" defaultValue={coach?.bio} placeholder="A short bio for the public site…" style={{ minHeight: 100 }} />
      </label>

      <label style={{ display: "block" }}>
        <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Photo URL</span>
        <input className="a-input" name="photoUrl" defaultValue={coach?.photoUrl} placeholder="https://… (leave blank for an initials placeholder)" />
        <span className="a-body a-muted" style={{ fontSize: 12, marginTop: 6, display: "block" }}>
          No photo yet? Leave this blank and a lettered placeholder is shown until you add one.
        </span>
      </label>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 16, alignItems: "end" }}>
        <label style={{ display: "block" }}>
          <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Display order</span>
          <input className="a-input" name="order" type="number" defaultValue={coach?.order ?? 0} />
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", height: 44 }}>
          <input type="checkbox" name="published" defaultChecked={coach?.published ?? true} style={{ width: 18, height: 18, accentColor: "var(--a-gold)" }} />
          <span className="a-body">Published (visible on the public site)</span>
        </label>
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
        <button type="submit" className="a-btn a-btn-primary">{coach ? "Save changes" : "Add coach"}</button>
        <Link href="/admin/coaches" className="a-btn a-btn-ghost">Cancel</Link>
      </div>
    </form>
  );
}
