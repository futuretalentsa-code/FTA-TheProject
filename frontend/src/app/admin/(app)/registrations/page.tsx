import Link from "next/link";
import { listRegistrations, REGISTRATION_STATUSES } from "@/lib/registrations-data";
import type { RegistrationStatus } from "@/models/Registration";
import { Avatar, StatusPill, relativeTime } from "../parts";
import { RegistrationsSearch } from "./search-bar";
import { DeleteButton } from "../delete-button";
import {
  bulkDeleteRegistrationsAction,
  bulkUpdateStatusAction,
  deleteRegistrationAction,
} from "../actions";
import { RowCheckbox, SelectAllCheckbox, SelectionProvider } from "../bulk";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TABS: { key: string; label: string }[] = [
  { key: "all", label: "All" },
  ...REGISTRATION_STATUSES.map((s) => ({ key: s, label: s[0].toUpperCase() + s.slice(1) })),
];

export default async function RegistrationsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const { status, q } = await searchParams;
  const active = REGISTRATION_STATUSES.includes(status as RegistrationStatus) ? (status as RegistrationStatus) : "all";
  const query = (q ?? "").trim();
  const rows = await listRegistrations(active === "all" ? undefined : active, query);
  const now = new Date();
  const pageIds = rows.map((r) => r.id);

  // Status tabs must carry the search term, or clicking one silently drops it.
  const tabHref = (key: string) => {
    const params = new URLSearchParams();
    if (key !== "all") params.set("status", key);
    if (query) params.set("q", query);
    const qs = params.toString();
    return `/admin/registrations${qs ? `?${qs}` : ""}`;
  };

  return (
    <>
      <div className="a-hello">
        <div>
          <h1>Registrations</h1>
          <p className="a-body a-muted" style={{ marginTop: 7 }}>
            {rows.length} {active === "all" ? "total" : active}
            {query ? ` matching “${query}”` : ""} · trial requests from the public form.
          </p>
        </div>
      </div>

      <div className="a-listbar">
        <div className="a-tabs">
          {TABS.map((t) => (
            <Link
              key={t.key}
              href={tabHref(t.key)}
              className={`a-tab${active === t.key || (active === "all" && t.key === "all") ? " on" : ""}`}
            >
              {t.label}
            </Link>
          ))}
        </div>
        <RegistrationsSearch initialQuery={query} status={active} />
      </div>

      <SelectionProvider
        pageIds={pageIds}
        statuses={REGISTRATION_STATUSES}
        noun="registration"
        updateStatusAction={bulkUpdateStatusAction}
        deleteAction={bulkDeleteRegistrationsAction}
      >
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
              {query
                ? `No registrations match “${query}”`
                : active === "all"
                  ? "No registrations yet"
                  : `No ${active} registrations`}
            </p>
            <p className="a-body a-muted" style={{ marginTop: 4 }}>
              {query
                ? active === "all"
                  ? "Check the spelling, or search by reference, email or phone."
                  : `Nothing ${active} matches — try the All tab.`
                : active === "all"
                  ? "Trial requests from the public Book a Trial form will appear here."
                  : "Try a different status filter."}
            </p>
          </div>
        ) : (
          <div className="a-tablewrap">
            <table className="a-table">
              <thead>
                <tr>
                  <th className="a-check-cell">
                    <SelectAllCheckbox pageIds={pageIds} />
                  </th>
                  <th>Player</th>
                  <th>Guardian</th>
                  <th>Played before</th>
                  <th>Submitted</th>
                  <th>Ref</th>
                  <th>Status</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td className="a-check-cell">
                      <RowCheckbox id={r.id} label={`${r.player.fullName} (${r.reference})`} />
                    </td>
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
                    <td>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "flex-end" }}>
                        <Link
                          href={`/admin/registrations/${r.id}`}
                          className="a-btn a-btn-ghost"
                          style={{ height: 32, padding: "0 12px", fontSize: 12 }}
                        >
                          Review
                        </Link>
                        <DeleteButton
                          action={deleteRegistrationAction}
                          id={r.id}
                          name={`${r.player.fullName} (${r.reference})`}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      </SelectionProvider>
    </>
  );
}
