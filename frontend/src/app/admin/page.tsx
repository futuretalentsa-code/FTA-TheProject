import Image from "next/image";
import ftaLogo from "@/assets/icons/FTAlogo.jpg";
import { getSession } from "@/lib/auth";
import { LogoutButton } from "./logout-button";

const POSITION_LABEL: Record<string, string> = {
  owner: "Owner",
  head_coach: "Head Coach",
};

export default async function AdminHome() {
  // The proxy guarantees a session here; read it for display.
  const session = await getSession();
  const name = session?.name ?? "";
  const position = session ? POSITION_LABEL[session.position] ?? session.position : "";

  return (
    <div>
      <header
        style={{
          height: 64,
          borderBottom: "1px solid var(--a-border)",
          background: "var(--a-card)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 clamp(1rem, 4vw, 2rem)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Image src={ftaLogo} alt="" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} />
          <span className="a-title">Future Talents · Admin</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ textAlign: "right", lineHeight: 1.2 }}>
            <div className="a-body" style={{ fontWeight: 600 }}>
              {name}
            </div>
            <div className="a-label" style={{ margin: 0 }}>
              {position}
            </div>
          </div>
          <LogoutButton />
        </div>
      </header>

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(1.5rem, 4vw, 2.5rem)" }}>
        <h1 className="a-headline">Dashboard</h1>
        <p className="a-body a-muted" style={{ marginTop: 8, maxWidth: "60ch" }}>
          You&apos;re signed in. The registrations workspace — where trial signups from the public
          form land — is the next phase.
        </p>
        <div className="a-card" style={{ marginTop: 24, padding: 24 }}>
          <span className="a-label">Coming next</span>
          <p className="a-body" style={{ marginTop: 8 }}>
            Registrations · review, update status, and add notes.
          </p>
        </div>
      </main>
    </div>
  );
}
