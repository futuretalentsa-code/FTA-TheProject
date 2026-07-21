import Link from "next/link";
import { listSponsors } from "@/lib/sponsors-data";
import { deleteSponsor } from "./actions";
import { DeleteButton } from "../delete-button";
import { Avatar } from "../parts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function SponsorsPage() {
  const sponsors = await listSponsors();

  return (
    <>
      <div className="a-hello">
        <div>
          <h1>Sponsors</h1>
          <p className="a-body a-muted" style={{ marginTop: 7 }}>
            {sponsors.length} {sponsors.length === 1 ? "sponsor" : "sponsors"} · partners shown on the public site.
          </p>
        </div>
        <Link href="/admin/sponsors/new" className="a-btn a-btn-primary">+ New sponsor</Link>
      </div>

      <section className="a-panel">
        {sponsors.length === 0 ? (
          <div className="a-empty">
            <div className="ico">
              <svg viewBox="0 0 24 24">
                <path d="m12 3 2.5 5.5L20 9l-4 4 1 6-5-2.8L7 19l1-6-4-4 5.5-.5z" />
              </svg>
            </div>
            <p className="a-body" style={{ fontWeight: 600 }}>No sponsors yet</p>
            <p className="a-body a-muted" style={{ marginTop: 4 }}>Add your first partner with <strong>New sponsor</strong>.</p>
          </div>
        ) : (
          <div className="a-tablewrap">
            <table className="a-table">
              <thead>
                <tr>
                  <th>Sponsor</th>
                  <th>Tier</th>
                  <th>Website</th>
                  <th>Visibility</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sponsors.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <div className="a-player">
                        {s.logoUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={s.logoUrl} alt="" width={34} height={34} style={{ borderRadius: 8, objectFit: "contain", background: "var(--a-sunken)" }} />
                        ) : (
                          <Avatar name={s.name} />
                        )}
                        <b>{s.name}</b>
                      </div>
                    </td>
                    <td>{s.tier || "—"}</td>
                    <td>
                      {s.website ? (
                        <a href={s.website} target="_blank" rel="noopener noreferrer" style={{ color: "#a8842f" }}>
                          {s.website.replace(/^https?:\/\//, "")}
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>
                      <span className={`a-pill ${s.active ? "approved" : "archived"}`}>
                        <span className="pd" />
                        {s.active ? "Public" : "Hidden"}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                        <Link href={`/admin/sponsors/${s.id}/edit`} className="a-icon-btn" aria-label={`Edit ${s.name}`} title="Edit">
                          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                          </svg>
                        </Link>
                        <DeleteButton action={deleteSponsor} id={s.id} name={s.name} />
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
