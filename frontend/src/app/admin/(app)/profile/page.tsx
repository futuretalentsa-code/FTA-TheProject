import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getAccount } from "@/lib/account-data";
import { ChangePasswordForm } from "../../change-password/change-password-form";
import { Avatar, formatDate, relativeTime } from "../parts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const POSITION_LABEL: Record<string, string> = { owner: "Academy Owner", head_coach: "Head Coach" };

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: 12, padding: "12px 0", borderTop: "1px solid var(--a-border-soft)" }}>
      <span className="a-label">{label}</span>
      <span className="a-body" style={{ overflowWrap: "anywhere" }}>{value}</span>
    </div>
  );
}

/* Each admin's own account, reached from the name card at the foot of the sidebar.
   Shows only the signed-in admin; neither admin can see or change the other's. */
export default async function ProfilePage() {
  const session = await getSession();
  const account = session ? await getAccount(session.sub) : null;
  if (!account) notFound();

  return (
    <>
      <div className="a-hello">
        <div>
          <h1>Your account</h1>
          <p className="a-body a-muted" style={{ marginTop: 7 }}>
            Your login details and password.
          </p>
        </div>
      </div>

      <section className="a-panel" style={{ maxWidth: 700 }}>
        <div className="a-panel-h">
          <h2>Details</h2>
        </div>
        <div style={{ padding: "0 18px 6px" }}>
          <div className="a-player" style={{ paddingBottom: 14 }}>
            <Avatar name={account.name} size={44} />
            <span>
              <b>{account.name}</b>
              <span className="a-muted" style={{ display: "block", fontSize: 12.5 }}>
                {POSITION_LABEL[account.position] ?? account.position}
              </span>
            </span>
          </div>
          <Row label="Email" value={account.email} />
          <Row label="Last login" value={account.lastLoginAt ? relativeTime(account.lastLoginAt, new Date()) : "-"} />
          <Row label="Account created" value={formatDate(account.createdAt)} />
        </div>
      </section>

      <section className="a-panel" style={{ maxWidth: 700 }}>
        <div className="a-panel-h">
          <h2>Change password</h2>
        </div>
        <div style={{ padding: "0 18px 18px", maxWidth: 420 }}>
          <p className="a-body a-muted" style={{ marginBottom: 16 }}>
            At least 8 characters. You stay logged in on this device.
          </p>
          <ChangePasswordForm inline />
        </div>
      </section>
    </>
  );
}
