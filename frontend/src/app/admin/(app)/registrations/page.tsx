import Link from "next/link";
import { listRegistrations, REGISTRATION_STATUSES } from "@/lib/registrations-data";
import type { RegistrationStatus } from "@/models/Registration";
import { Avatar, StatusPill, relativeTime } from "../parts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TABS: { key: string; label: string }[] = [
  { key: "all", label: "All" },
  ...REGISTRATION_STATUSES.map((s) => ({ key: s, label: s[0].toUpperCase() + s.slice(1) })),
];

export default async function RegistrationsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const active = REGISTRATION_STATUSES.includes(status as RegistrationStatus) ? (status as RegistrationStatus) : "all";
  const rows = await listRegistrations(active === "all" ? undefined : active);
  const now = new Date();

  return (
    <>
      <div className="a-hello">
        <div>
          <h1>Registrations</h1>
          <p className="a-body a-muted" style={{ marginTop: 7 }}>
            {rows.length} {active === "all" ? "total" : active} · trial requests from the public form.
          </p>
        </div>
      </div>

      <div className="a-tabs">
        {TABS.map((t) => (
          <Link
            key={t.key}
            href={t.key === "all" ? "/admin/registrations" : `/admin/registrations?status=${t.key}`}
            className={`a-tab${active === t.key || (active === "all" && t.key === "all") ? " on" : ""}`}
          >
            {t.label}
          </Link>
        ))}
      </div>

      <section className="a-panel">
        {rows.length === 0 ? (
          <div className="a-empty">
            <div className="ico">
              <svg viewBox="0 0 24 24">
                <rect x="5" y="3" width="14" height="18" rx="2" />
                <path d="M9 8h6M9 12h6M9 16h3" />
              </svg>
            </div>
            <p className="a-body" style={{ fontWeight: 600 }}>
              {active === "all" ? "No registrations yet" : `No ${active} registrations`}
            </p>
            <p className="a-body a-muted" style={{ marginTop: 4 }}>
              {active === "all"
                ? "Trial requests from the public Book a Trial form will appear here."
                : "Try a different status filter."}
            </p>
          </div>
        ) : (
          <div className="a-tablewrap">
            <table className="a-table">
              <thead>
                <tr>
                  <th>Player</th>
                  <th>Guardian</th>
                  <th>Played before</th>
                  <th>Submitted</th>
                  <th>Ref</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <Link href={`/admin/registrations/${r.id}`} className="a-player" style={{ color: "inherit" }}>
                        <Avatar name={r.player.fullName} />
                        <div>
                          <b>{r.player.fullName}</b>
                          <span>Age {r.player.age}</span>
                        </div>
                      </Link>
                    </td>
                    <td>
                      <Link href={`/admin/registrations/${r.id}`} style={{ color: "inherit", display: "block", textTransform: "capitalize" }}>
                        {r.guardian.relationship}
                        <span style={{ display: "block", fontSize: 11.5, color: "var(--a-ink-muted)", textTransform: "none" }}>
                          {r.guardian.phone}
                        </span>
                      </Link>
                    </td>
                    <td>
                      <Link href={`/admin/registrations/${r.id}`} style={{ color: "inherit", display: "block" }}>
                        {r.previousTeam.played ? r.previousTeam.teamName || "Yes" : "No"}
                      </Link>
                    </td>
                    <td>
                      <Link href={`/admin/registrations/${r.id}`} style={{ color: "inherit", display: "block" }}>
                        {relativeTime(r.createdAt, now)}
                      </Link>
                    </td>
                    <td>
                      <Link href={`/admin/registrations/${r.id}`} style={{ color: "var(--a-ink-muted)", display: "block", fontVariantNumeric: "tabular-nums" }}>
                        {r.reference}
                      </Link>
                    </td>
                    <td>
                      <Link href={`/admin/registrations/${r.id}`} style={{ display: "block" }}>
                        <StatusPill status={r.status} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
