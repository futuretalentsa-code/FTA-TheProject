import Link from "next/link";
import { listPrograms } from "@/lib/programs-data";
import { deleteProgram } from "./actions";
import { DeleteButton } from "../delete-button";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function ProgramsPage() {
  const programs = await listPrograms();

  return (
    <>
      <div className="a-hello">
        <div>
          <h1>Programs</h1>
          <p className="a-body a-muted" style={{ marginTop: 7 }}>
            {programs.length} {programs.length === 1 ? "program" : "programs"} · the academy&apos;s age-group offering.
          </p>
        </div>
        <Link href="/admin/programs/new" className="a-btn a-btn-primary">
          + New program
        </Link>
      </div>

      <section className="a-panel">
        {programs.length === 0 ? (
          <div className="a-empty">
            <div className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3 3 8l9 5 9-5zM3 13l9 5 9-5" />
              </svg>
            </div>
            <p className="a-body" style={{ fontWeight: 600 }}>No programs yet</p>
            <p className="a-body a-muted" style={{ marginTop: 4 }}>
              Add your first age group with <strong>New program</strong>.
            </p>
          </div>
        ) : (
          <div className="a-tablewrap">
            <table className="a-table">
              <thead>
                <tr>
                  <th>Program</th>
                  <th>Age</th>
                  <th>Sessions</th>
                  <th>Capacity</th>
                  <th>Visibility</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {programs.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <b>{p.name}</b>
                      {p.description && (
                        <span style={{ display: "block", fontSize: 11.5, color: "var(--a-ink-muted)", maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {p.description}
                        </span>
                      )}
                    </td>
                    <td style={{ fontVariantNumeric: "tabular-nums" }}>{p.ageGroup}</td>
                    <td style={{ fontVariantNumeric: "tabular-nums" }}>{p.sessionsPerWeek}/wk</td>
                    <td style={{ fontVariantNumeric: "tabular-nums" }}>{p.capacity || "—"}</td>
                    <td>
                      <span className={`a-pill ${p.active ? "approved" : "archived"}`}>
                        <span className="pd" />
                        {p.active ? "Public" : "Hidden"}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                        <Link href={`/admin/programs/${p.id}/edit`} className="a-icon-btn" aria-label={`Edit ${p.name}`} title="Edit">
                          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                          </svg>
                        </Link>
                        <DeleteButton action={deleteProgram} id={p.id} name={p.name} />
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
