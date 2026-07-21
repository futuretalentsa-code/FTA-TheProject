import { getSettings } from "@/lib/settings-data";
import { updateSettings } from "./actions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function Field({
  name,
  label,
  value,
  placeholder,
  type = "text",
}: {
  name: string;
  label: string;
  value: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label style={{ display: "block" }}>
      <span className="a-label" style={{ display: "block", marginBottom: 6 }}>{label}</span>
      <input className="a-input" name={name} type={type} defaultValue={value} placeholder={placeholder} />
    </label>
  );
}

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [settings, { saved }] = await Promise.all([getSettings(), searchParams]);

  return (
    <>
      <div className="a-hello">
        <div>
          <h1>Settings</h1>
          <p className="a-body a-muted" style={{ marginTop: 7 }}>
            The academy&apos;s contact and identity details.
          </p>
        </div>
      </div>

      {saved && (
        <div
          role="status"
          className="a-body"
          style={{ padding: "10px 14px", border: "1px solid #cfe6d4", background: "var(--a-green-t)", color: "#2f6a3d", borderRadius: "var(--a-radius-md)", maxWidth: 700 }}
        >
          Settings saved.
        </div>
      )}

      <form action={updateSettings} className="a-panel" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18, maxWidth: 700 }}>
        <Field name="academyName" label="Academy name" value={settings.academyName} placeholder="Future Talents Academy" />
        <Field name="tagline" label="Tagline" value={settings.tagline} placeholder="Build your game. Build your future." />
        <Field name="location" label="Location" value={settings.location} placeholder="Damac Hills, Dubai, United Arab Emirates" />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Field name="phonePrimary" label="Primary phone" value={settings.phonePrimary} placeholder="+971 55 141 6261" type="tel" />
          <Field name="phoneSecondary" label="Secondary phone" value={settings.phoneSecondary} placeholder="+971 52 722 1443" type="tel" />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Field name="email" label="Email" value={settings.email} placeholder="info@futuretalents.ae" type="email" />
          <Field name="website" label="Website" value={settings.website} placeholder="www.futuretalents.ae" />
        </div>

        <Field name="instagram" label="Instagram handle" value={settings.instagram} placeholder="futuretalents.academy" />

        <div style={{ marginTop: 4 }}>
          <button type="submit" className="a-btn a-btn-primary">Save settings</button>
        </div>
      </form>
    </>
  );
}
