import Link from "next/link";
import type { ProgramView } from "@/lib/programs-data";

/* Shared create/edit form. `action` is a server action; `program` is present
   only when editing (its id rides along in a hidden field). */
export function ProgramForm({
  program,
  action,
}: {
  program?: ProgramView;
  action: (formData: FormData) => void;
}) {
  return (
    <form action={action} className="a-panel" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18, maxWidth: 640 }}>
      {program && <input type="hidden" name="id" value={program.id} />}

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
        <label style={{ display: "block" }}>
          <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Program name</span>
          <input className="a-input" name="name" defaultValue={program?.name} placeholder="Little Talents" required />
        </label>
        <label style={{ display: "block" }}>
          <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Age group</span>
          <input className="a-input" name="ageGroup" defaultValue={program?.ageGroup} placeholder="4-6" required />
        </label>
      </div>

      <label style={{ display: "block" }}>
        <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Description</span>
        <textarea className="a-textarea" name="description" defaultValue={program?.description} placeholder="What this program covers…" style={{ minHeight: 90 }} />
      </label>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        <label style={{ display: "block" }}>
          <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Sessions / week</span>
          <input className="a-input" name="sessionsPerWeek" type="number" min={0} max={14} defaultValue={program?.sessionsPerWeek ?? 1} />
        </label>
        <label style={{ display: "block" }}>
          <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Capacity</span>
          <input className="a-input" name="capacity" type="number" min={0} defaultValue={program?.capacity ?? 0} />
        </label>
        <label style={{ display: "block" }}>
          <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Display order</span>
          <input className="a-input" name="order" type="number" defaultValue={program?.order ?? 0} />
        </label>
      </div>

      <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
        <input type="checkbox" name="active" defaultChecked={program?.active ?? true} style={{ width: 18, height: 18, accentColor: "var(--a-gold)" }} />
        <span className="a-body">Active (visible on the public site)</span>
      </label>

      <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
        <button type="submit" className="a-btn a-btn-primary">
          {program ? "Save changes" : "Create program"}
        </button>
        <Link href="/admin/programs" className="a-btn a-btn-ghost">
          Cancel
        </Link>
      </div>
    </form>
  );
}
