import Link from "next/link";
import { getSession } from "@/lib/auth";
import { getOverview } from "@/lib/registrations-data";
import { Avatar, StatusPill, relativeTime } from "./parts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function greeting(hour: number): string {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default async function OverviewPage() {
  const session = await getSession();
  const firstName = (session?.name ?? "").split(/\s+/)[0] || "there";
  const now = new Date();
  const data = await getOverview(now);

  const dateLabel = now.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <>
      {/* Greeting */}
      <div className="a-hello">
        <div>
          <h1>
            {greeting(now.getHours())}, <span className="day">{firstName}</span>
          </h1>
          <p className="a-body a-muted" style={{ marginTop: 7 }}>
            {dateLabel} · Here&apos;s the academy at a glance.
          </p>
        </div>
        <div className="a-pulse">
          {data.counts.new > 0 && (
            <span className="a-chip b">
              <span className="pd" />
              {data.counts.new} to review
            </span>
          )}
          {data.newThisWeek > 0 && (
            <span className="a-chip g">
              <span className="pd" />
              {data.newThisWeek} new this week
            </span>
          )}
        </div>
      </div>

      {/* Attention — the work queue */}
      <section className="a-attn">
        <div className="a-attn-top">
          <span className="badge">
            <svg viewBox="0 0 24 24">
              <path d="M12 9v4M12 17h.01M10.3 4 3 17a2 2 0 0 0 1.7 3h14.6a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0z" />
            </svg>
          </span>
          <h2>Needs your attention</h2>
          <span className="n">{data.counts.new} waiting</span>
        </div>
        {data.pending.length === 0 ? (
          <div className="a-arow" style={{ color: "var(--a-ink-muted)" }}>
            <span className="a-body">You&apos;re all caught up — no registrations waiting for review.</span>
          </div>
        ) : (
          data.pending.map((r) => (
            <div className="a-arow info" key={r.id}>
              <span className="sev" />
              <Avatar name={r.player.fullName} />
              <span className="tx">
                <b>{r.player.fullName}</b>
                <span>
                  Age {r.player.age} · {r.reference} · submitted {relativeTime(r.createdAt, now)}
                </span>
              </span>
              <Link href={`/admin/registrations/${r.id}`} className="a-btn a-btn-ghost" style={{ height: 38 }}>
                Review
              </Link>
            </div>
          ))
        )}
      </section>

      {/* Metrics */}
      <div>
        <div className="a-panel-h" style={{ padding: "0 2px 12px" }}>
          <h2 style={{ fontFamily: "var(--font-oswald)", fontSize: 15, textTransform: "uppercase", letterSpacing: ".5px", margin: 0 }}>
            At a glance
          </h2>
        </div>
        <div className="a-metrics">
          <Metric tone="t-blue" label="New registrations" value={data.counts.new} foot="Awaiting first review" icon={<path d="M12 5v14M5 12h14" />} />
          <Metric tone="t-amber" label="In review" value={data.counts.reviewing} foot="Being processed" icon={<path d="M12 3v9l6 3" />} />
          <Metric tone="t-green" label="Approved" value={data.counts.approved} foot="Confirmed for trial" icon={<path d="M20 6 9 17l-5-5" />} />
          <Metric tone="t-gold" label="Total registrations" value={data.total} foot={`${data.newThisWeek} in the last 7 days`} icon={<><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6" /></>} />
        </div>
      </div>

      {/* Recent registrations */}
      <section className="a-panel">
        <div className="a-panel-h">
          <h2>Recent registrations</h2>
          <Link href="/admin/registrations" className="a-morelink">
            View all →
          </Link>
        </div>
        {data.recent.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="a-tablewrap">
            <table className="a-table">
              <thead>
                <tr>
                  <th>Player</th>
                  <th>Guardian</th>
                  <th>Submitted</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {data.recent.map((r) => (
                  <RowLink key={r.id} id={r.id} now={now} r={r} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

function Metric({
  tone,
  label,
  value,
  foot,
  icon,
}: {
  tone: string;
  label: string;
  value: number;
  foot: string;
  icon: React.ReactNode;
}) {
  return (
    <div className={`a-metric ${tone}`}>
      <div className="mh">
        <span className="a-label">{label}</span>
        <span className="a-tile">
          <svg viewBox="0 0 24 24">{icon}</svg>
        </span>
      </div>
      <div className="num">{value}</div>
      <div className="foot">{foot}</div>
    </div>
  );
}

// A table row that navigates to the detail page. Uses Link on each cell's content
// via a wrapping <tr> with an onClick-free approach: the whole row is a link target.
function RowLink({
  id,
  r,
  now,
}: {
  id: string;
  now: Date;
  r: import("@/lib/registrations-data").RegistrationRow;
}) {
  return (
    <tr>
      <td>
        <Link href={`/admin/registrations/${id}`} className="a-player" style={{ color: "inherit" }}>
          <Avatar name={r.player.fullName} />
          <div>
            <b>{r.player.fullName}</b>
            <span>Age {r.player.age}</span>
          </div>
        </Link>
      </td>
      <td>
        <Link href={`/admin/registrations/${id}`} style={{ color: "inherit", display: "block" }}>
          <span style={{ textTransform: "capitalize" }}>{r.guardian.relationship}</span>
          <span style={{ display: "block", fontSize: 11.5, color: "var(--a-ink-muted)" }}>{r.guardian.phone}</span>
        </Link>
      </td>
      <td>
        <Link href={`/admin/registrations/${id}`} style={{ color: "inherit", display: "block" }}>
          {relativeTime(r.createdAt, now)}
        </Link>
      </td>
      <td>
        <Link href={`/admin/registrations/${id}`} style={{ display: "block" }}>
          <StatusPill status={r.status} />
        </Link>
      </td>
    </tr>
  );
}

function EmptyState() {
  return (
    <div className="a-empty">
      <div className="ico">
        <svg viewBox="0 0 24 24">
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M9 8h6M9 12h6M9 16h3" />
        </svg>
      </div>
      <p className="a-body" style={{ fontWeight: 600 }}>
        No registrations yet
      </p>
      <p className="a-body a-muted" style={{ marginTop: 4 }}>
        Trial requests from the public <strong>Book a Trial</strong> form will appear here.
      </p>
    </div>
  );
}
