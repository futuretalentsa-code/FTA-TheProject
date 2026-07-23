import Link from "next/link";
import { notFound } from "next/navigation";
import { getMessage, CONTACT_MESSAGE_STATUSES } from "@/lib/messages-data";
import { Avatar, MessageStatusPill, formatDate, relativeTime } from "../../parts";
import { updateMessageStatusAction } from "../actions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function MessageDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const message = await getMessage(id);
  if (!message) notFound();
  const now = new Date();

  // Pre-fills the admin's mail client. The body is left empty on purpose — a
  // canned opener would be worse than whatever they'd actually write.
  const replyHref = `mailto:${message.email}?subject=${encodeURIComponent(
    "Re: your message to Future Talents Academy",
  )}`;

  return (
    <>
      <Link href="/admin/messages" className="a-morelink" style={{ marginBottom: 4 }}>
        ← All messages
      </Link>

      {/* Header */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 }}>
        <Avatar name={message.name} size={48} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1 className="a-headline">{message.name}</h1>
          <p className="a-body a-muted" style={{ marginTop: 3 }}>
            {formatDate(message.createdAt)} · received {relativeTime(message.createdAt, now)}
          </p>
        </div>
        <MessageStatusPill status={message.status} />
      </div>

      <div className="a-detail-grid">
        {/* Left: the message itself */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <section className="a-panel" style={{ padding: "6px 20px 8px" }}>
            <div className="a-panel-h" style={{ padding: "12px 0 4px" }}>
              <h2>Sender</h2>
            </div>
            <Field label="Name" value={message.name} />
            <Field
              label="Email"
              value={
                <a href={`mailto:${message.email}`} style={{ color: "#a8842f" }}>
                  {message.email}
                </a>
              }
            />
            <Field
              label="Phone"
              value={
                message.phone ? (
                  <a href={`tel:${message.phone.replace(/\s/g, "")}`} style={{ color: "#a8842f" }}>
                    {message.phone}
                  </a>
                ) : (
                  <span className="a-muted">Not given</span>
                )
              }
            />
          </section>

          <section className="a-panel" style={{ padding: "6px 20px 18px" }}>
            <div className="a-panel-h" style={{ padding: "12px 0 4px" }}>
              <h2>Message</h2>
            </div>
            {/* preserve the sender's own line breaks; wrap long unbroken strings */}
            <p
              className="a-body"
              style={{ marginTop: 10, whiteSpace: "pre-wrap", overflowWrap: "anywhere", lineHeight: 1.75 }}
            >
              {message.message}
            </p>
          </section>
        </div>

        {/* Right: triage */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <section className="a-panel" style={{ padding: "16px 18px" }}>
            <span className="a-label">Status</span>
            <div className="a-tabs" style={{ marginTop: 10 }}>
              {CONTACT_MESSAGE_STATUSES.map((s) => (
                <form action={updateMessageStatusAction} key={s}>
                  <input type="hidden" name="id" value={message.id} />
                  <input type="hidden" name="status" value={s} />
                  <button
                    type="submit"
                    className={`a-tab${message.status === s ? " on" : ""}`}
                    disabled={message.status === s}
                  >
                    {s[0].toUpperCase() + s.slice(1)}
                  </button>
                </form>
              ))}
            </div>
          </section>

          <section className="a-panel" style={{ padding: "16px 18px" }}>
            <span className="a-label">Reply</span>
            <p className="a-body a-muted" style={{ marginTop: 8 }}>
              {/* Explicit {" "} rather than a literal space: JSX drops whitespace
                  that contains a newline, so a reflowed line would glue the bold
                  word to the next one. */}
              Opens your mail app. Mark the message <b>Replied</b>{" "}
              once you&apos;ve sent it — there is no outbound mail from the dashboard yet.
            </p>
            <a
              href={replyHref}
              className="a-btn a-btn-primary"
              style={{ marginTop: 12, alignSelf: "flex-start" }}
            >
              Reply by email
            </a>
          </section>
        </div>
      </div>
    </>
  );
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="a-field">
      <span className="a-label" style={{ alignSelf: "center" }}>
        {label}
      </span>
      <span className="v">{value}</span>
    </div>
  );
}
