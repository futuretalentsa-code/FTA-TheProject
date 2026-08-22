import type { RegistrationStatus } from "@/models/Registration";
import type { ContactMessageStatus } from "@/models/ContactMessage";

const AV_COLORS = ["av-blue", "av-amber", "av-green", "av-slate", "av-gold", "av-red"];

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "-";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function avatarColor(seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return AV_COLORS[h % AV_COLORS.length];
}

export function Avatar({ name, size = 34 }: { name: string; size?: number }) {
  return (
    <span
      className={`a-av ${avatarColor(name)}`}
      style={{ width: size, height: size, fontSize: size <= 30 ? 11 : 12 }}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}

const STATUS_LABEL: Record<RegistrationStatus, string> = {
  new: "New",
  reviewing: "Reviewing",
  approved: "Approved",
  rejected: "Rejected",
  archived: "Archived",
};

export function StatusPill({ status }: { status: RegistrationStatus }) {
  return (
    <span className={`a-pill ${status}`}>
      <span className="pd" />
      {STATUS_LABEL[status]}
    </span>
  );
}

const MESSAGE_STATUS_LABEL: Record<ContactMessageStatus, string> = {
  new: "New",
  read: "Read",
  replied: "Replied",
  archived: "Archived",
};

export function MessageStatusPill({ status }: { status: ContactMessageStatus }) {
  return (
    <span className={`a-pill ${status}`}>
      <span className="pd" />
      {MESSAGE_STATUS_LABEL[status]}
    </span>
  );
}

/** One-line preview of a message body — the full text lives on the detail page. */
export function messagePreview(text: string, max = 90): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat;
}

export function relativeTime(iso: string, now: Date): string {
  if (!iso) return "";
  const then = new Date(iso).getTime();
  const diff = now.getTime() - then;
  const min = Math.round(diff / 60000);
  if (min < 1) return "just now";
  if (min < 60) return `${min} min ago`;
  const hr = Math.round(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.round(hr / 24);
  if (day === 1) return "yesterday";
  if (day < 30) return `${day} days ago`;
  const mo = Math.round(day / 30);
  return mo === 1 ? "1 month ago" : `${mo} months ago`;
}

export function formatDate(iso: string): string {
  if (!iso) return "-";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
