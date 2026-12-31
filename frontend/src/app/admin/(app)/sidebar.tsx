"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ftaLogo from "@/assets/icons/FTAlogo.jpg";

const POSITION_LABEL: Record<string, string> = { owner: "Academy Owner", head_coach: "Head Coach" };

const ICONS: Record<string, React.ReactNode> = {
  overview: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  registrations: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  messages: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  programs: <path d="M12 3 3 8l9 5 9-5zM3 13l9 5 9-5" />,
  coaches: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7" />
    </>
  ),
  sponsors: <path d="m12 3 2.5 5.5L20 9l-4 4 1 6-5-2.8L7 19l1-6-4-4 5.5-.5z" />,
  settings: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" />
    </>
  ),
};

function Icon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      {ICONS[name]}
    </svg>
  );
}

export function Sidebar({
  name,
  position,
  newCount,
  unreadMessages,
}: {
  name: string;
  position: string;
  newCount: number;
  unreadMessages: number;
}) {
  const pathname = usePathname();
  const isOverview = pathname === "/admin";
  const isRegs = pathname.startsWith("/admin/registrations");
  const isMessages = pathname.startsWith("/admin/messages");
  const isPrograms = pathname.startsWith("/admin/programs");
  const isCoaches = pathname.startsWith("/admin/coaches");
  const isSponsors = pathname.startsWith("/admin/sponsors");
  const isSettings = pathname.startsWith("/admin/settings");
  const isProfile = pathname.startsWith("/admin/profile");

  return (
    <aside className="a-sidebar">
      <div className="a-sb-brand">
        <span className="a-crest">
          <Image src={ftaLogo} alt="" width={38} height={38} style={{ objectFit: "cover" }} />
        </span>
        <span className="a-sb-wm">
          Future Talents<small>Academy · Admin</small>
        </span>
      </div>

      <nav className="a-sb-nav" aria-label="Dashboard">
        <Link href="/admin" className={`a-nav${isOverview ? " active" : ""}`}>
          <Icon name="overview" />
          Overview
        </Link>
        <Link href="/admin/registrations" className={`a-nav${isRegs ? " active" : ""}`}>
          <Icon name="registrations" />
          Registrations
          {newCount > 0 && <span className="a-ct">{newCount}</span>}
        </Link>
        <Link href="/admin/messages" className={`a-nav${isMessages ? " active" : ""}`}>
          <Icon name="messages" />
          Messages
          {unreadMessages > 0 && <span className="a-ct">{unreadMessages}</span>}
        </Link>

        <div className="a-sb-sec">Content</div>
        <Link href="/admin/programs" className={`a-nav${isPrograms ? " active" : ""}`}>
          <Icon name="programs" />
          Programs
        </Link>
        <Link href="/admin/coaches" className={`a-nav${isCoaches ? " active" : ""}`}>
          <Icon name="coaches" />
          Coaches
        </Link>
        <Link href="/admin/sponsors" className={`a-nav${isSponsors ? " active" : ""}`}>
          <Icon name="sponsors" />
          Sponsors
        </Link>

        <div className="a-sb-sec">Academy</div>
        <Link href="/admin/settings" className={`a-nav${isSettings ? " active" : ""}`}>
          <Icon name="settings" />
          Settings
        </Link>
      </nav>

      <div className="a-sb-foot">
        <Link
          href="/admin/profile"
          className={`a-acct${isProfile ? " active" : ""}`}
          aria-current={isProfile ? "page" : undefined}
          title="Your account"
        >
          <span className="a-av av-gold">
            {name
              .split(/\s+/)
              .map((p) => p[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()}
          </span>
          <span className="m">
            <b>{name}</b>
            <span>{POSITION_LABEL[position] ?? position}</span>
          </span>
        </Link>
      </div>
    </aside>
  );
}
