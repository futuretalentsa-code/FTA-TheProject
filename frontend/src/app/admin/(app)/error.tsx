"use client";

/* Catches errors thrown while rendering any dashboard page — most often the
   database being unreachable — and shows a calm, actionable screen instead of
   a raw 500. */
export default function DashboardError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="a-empty" style={{ paddingTop: 80 }}>
      <div className="ico" style={{ background: "var(--a-red-t)", color: "var(--a-red)" }}>
        <svg viewBox="0 0 24 24">
          <path d="M12 9v4M12 17h.01M10.3 4 3 17a2 2 0 0 0 1.7 3h14.6a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0z" />
        </svg>
      </div>
      <h1 className="a-headline">Can&apos;t reach the database</h1>
      <p className="a-body a-muted" style={{ marginTop: 8, maxWidth: "48ch", marginInline: "auto" }}>
        The dashboard couldn&apos;t connect to MongoDB. This is usually an Atlas access issue — your
        current IP may need to be added to the cluster&apos;s Network Access list, or the free
        cluster may be paused.
      </p>
      <button className="a-btn a-btn-primary" style={{ marginTop: 20 }} onClick={reset}>
        Try again
      </button>
    </div>
  );
}
