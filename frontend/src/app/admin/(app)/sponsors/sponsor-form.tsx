import Link from "next/link";
import type { SponsorView } from "@/lib/sponsors-data";

export function SponsorForm({
  sponsor,
  action,
}: {
  sponsor?: SponsorView;
  action: (formData: FormData) => void;
}) {
  return (
    <form action={action} className="a-panel" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18, maxWidth: 640 }}>
      {sponsor && <input type="hidden" name="id" value={sponsor.id} />}

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
        <label style={{ display: "block" }}>
          <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Sponsor name</span>
          <input className="a-input" name="name" defaultValue={sponsor?.name} placeholder="First Access Properties" required />
        </label>
        <label style={{ display: "block" }}>
          <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Tier</span>
          <input className="a-input" name="tier" defaultValue={sponsor?.tier} placeholder="Partner" />
        </label>
      </div>

      <label style={{ display: "block" }}>
        <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Website</span>
        <input className="a-input" name="website" defaultValue={sponsor?.website} placeholder="https://…" />
      </label>

      <label style={{ display: "block" }}>
        <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Logo URL</span>
        <input className="a-input" name="logoUrl" defaultValue={sponsor?.logoUrl} placeholder="https://… (leave blank for a name placeholder)" />
        <span className="a-body a-muted" style={{ fontSize: 12, marginTop: 6, display: "block" }}>
          No logo yet? Leave blank and the name is shown as a placeholder until you add one.
        </span>
      </label>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 16, alignItems: "end" }}>
        <label style={{ display: "block" }}>
          <span className="a-label" style={{ display: "block", marginBottom: 6 }}>Display order</span>
          <input className="a-input" name="order" type="number" defaultValue={sponsor?.order ?? 0} />
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", height: 44 }}>
          <input type="checkbox" name="active" defaultChecked={sponsor?.active ?? true} style={{ width: 18, height: 18, accentColor: "var(--a-gold)" }} />
          <span className="a-body">Active (visible on the public site)</span>
        </label>
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
        <button type="submit" className="a-btn a-btn-primary">{sponsor ? "Save changes" : "Add sponsor"}</button>
        <Link href="/admin/sponsors" className="a-btn a-btn-ghost">Cancel</Link>
      </div>
    </form>
  );
}
