import Link from "next/link";
import { listMessages, CONTACT_MESSAGE_STATUSES } from "@/lib/messages-data";
import type { ContactMessageStatus } from "@/models/ContactMessage";
import { Avatar, MessageStatusPill, relativeTime } from "../parts";
import { MessagesSearch } from "./search-bar";
import { DeleteButton } from "../delete-button";
import { deleteMessageAction } from "./actions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TABS: { key: string; label: string }[] = [
  { key: "all", label: "All" },
  ...CONTACT_MESSAGE_STATUSES.map((s) => ({ key: s, label: s[0].toUpperCase() + s.slice(1) })),
];

/** One-line preview of the body for the list — the full text lives on the detail page. */
function preview(text: string, max = 90) {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat;
}

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const { status, q } = await searchParams;
  const active = CONTACT_MESSAGE_STATUSES.includes(status as ContactMessageStatus)
    ? (status as ContactMessageStatus)
    : "all";
  const query = (q ?? "").trim();
  const rows = await listMessages(active === "all" ? undefined : active, query);
  const now = new Date();

  // Status tabs must carry the search term, or clicking one silently drops it.
  const tabHref = (key: string) => {
    const params = new URLSearchParams();
    if (key !== "all") params.set("status", key);
    if (query) params.set("q", query);
    const qs = params.toString();
    return `/admin/messages${qs ? `?${qs}` : ""}`;
  };

  return (
    <>
      <div className="a-hello">
        <div>
          <h1>Messages</h1>
          <p className="a-body a-muted" style={{ marginTop: 7 }}>
            {rows.length} {active === "all" ? "total" : active}
            {query ? ` matching “${query}”` : ""} · enquiries from the public contact form.
          </p>
        </div>
      </div>

      <div className="a-listbar">
        <div className="a-tabs">
          {TABS.map((t) => (
            <Link key={t.key} href={tabHref(t.key)} className={`a-tab${active === t.key ? " on" : ""}`}>
              {t.label}
            </Link>
          ))}
        </div>
        <MessagesSearch initialQuery={query} status={active} />
      </div>

      <section className="a-panel">
        {rows.length === 0 ? (
          <div className="a-empty">
            <div className="ico">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </div>
            <p className="a-body" style={{ fontWeight: 600 }}>
              {query
                ? `No messages match “${query}”`
                : active === "all"
                  ? "No messages yet"
                  : `No ${active} messages`}
            </p>
            <p className="a-body a-muted" style={{ marginTop: 4 }}>
              {query
                ? active === "all"
                  ? "Check the spelling, or search by email or phone."
                  : `Nothing ${active} matches — try the All tab.`
                : active === "all"
                  ? "Enquiries from the public Contact Us form will appear here."
                  : "Try a different status filter."}
            </p>
          </div>
        ) : (
          <div className="a-tablewrap">
            <table className="a-table">
              <thead>
                <tr>
                  <th>From</th>
                  <th>Message</th>
                  <th>Phone</th>
                  <th>Received</th>
                  <th>Status</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((m) => (
                  <tr key={m.id}>
                    <td>
                      <Link href={`/admin/messages/${m.id}`} className="a-player" style={{ color: "inherit" }}>
                        <Avatar name={m.name} />
                        <div>
                          <b>{m.name}</b>
                          <span>{m.email}</span>
                        </div>
                      </Link>
                    </td>
                    <td style={{ maxWidth: 380 }}>
                      <Link href={`/admin/messages/${m.id}`} style={{ color: "inherit", display: "block" }}>
                        {preview(m.message)}
                      </Link>
                    </td>
                    <td>
                      <Link href={`/admin/messages/${m.id}`} style={{ color: "inherit", display: "block" }}>
                        {m.phone ?? "—"}
                      </Link>
                    </td>
                    <td>
                      <Link href={`/admin/messages/${m.id}`} style={{ color: "inherit", display: "block" }}>
                        {relativeTime(m.createdAt, now)}
                      </Link>
                    </td>
                    <td>
                      <Link href={`/admin/messages/${m.id}`} style={{ display: "block" }}>
                        <MessageStatusPill status={m.status} />
                      </Link>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "flex-end" }}>
                        <Link
                          href={`/admin/messages/${m.id}`}
                          className="a-btn a-btn-ghost"
                          style={{ height: 32, padding: "0 12px", fontSize: 12 }}
                        >
                          Open
                        </Link>
                        <DeleteButton
                          action={deleteMessageAction}
                          id={m.id}
                          name={`message from ${m.name}`}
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
    </>
  );
}
