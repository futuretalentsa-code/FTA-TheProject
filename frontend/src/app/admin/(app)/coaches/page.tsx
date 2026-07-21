import Link from "next/link";
import { listCoaches } from "@/lib/coaches-data";
import { deleteCoach } from "./actions";
import { DeleteButton } from "../delete-button";
import { Avatar } from "../parts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function CoachesPage() {
  const coaches = await listCoaches();

  return (
    <>
      <div className="a-hello">
        <div>
          <h1>Coaches</h1>
          <p className="a-body a-muted" style={{ marginTop: 7 }}>
            {coaches.length} {coaches.length === 1 ? "coach" : "coaches"} · the staff shown on the public site.
          </p>
        </div>
        <Link href="/admin/coaches/new" className="a-btn a-btn-primary">+ New coach</Link>
      </div>

      <section className="a-panel">
        {coaches.length === 0 ? (
          <div className="a-empty">
            <div className="ico">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7" />
              </svg>
            </div>
            <p className="a-body" style={{ fontWeight: 600 }}>No coaches yet</p>
            <p className="a-body a-muted" style={{ marginTop: 4 }}>Add your first coach with <strong>New coach</strong>.</p>
          </div>
        ) : (
          <div className="a-tablewrap">
            <table className="a-table">
              <thead>
                <tr>
                  <th>Coach</th>
                  <th>Role</th>
                  <th>Visibility</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {coaches.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <div className="a-player">
                        {c.photoUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={c.photoUrl} alt="" width={34} height={34} style={{ borderRadius: "50%", objectFit: "cover" }} />
                        ) : (
                          <Avatar name={c.name} />
                        )}
                        <div>
                          <b>{c.name}</b>
                          {c.bio && (
                            <span style={{ display: "block", fontSize: 11.5, color: "var(--a-ink-muted)", maxWidth: 340, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              {c.bio}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td>{c.role}</td>
                    <td>
                      <span className={`a-pill ${c.published ? "approved" : "archived"}`}>
                        <span className="pd" />
                        {c.published ? "Public" : "Hidden"}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                        <Link href={`/admin/coaches/${c.id}/edit`} className="a-icon-btn" aria-label={`Edit ${c.name}`} title="Edit">
                          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                          </svg>
                        </Link>
                        <DeleteButton action={deleteCoach} id={c.id} name={c.name} />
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
