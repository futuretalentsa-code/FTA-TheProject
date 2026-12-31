"use client";

import { usePathname } from "next/navigation";
import { LogoutButton } from "../logout-button";

function sectionFromPath(pathname: string): string {
  if (pathname.startsWith("/admin/registrations")) return "Registrations";
  if (pathname.startsWith("/admin/messages")) return "Messages";
  if (pathname.startsWith("/admin/programs")) return "Programs";
  if (pathname.startsWith("/admin/coaches")) return "Coaches";
  if (pathname.startsWith("/admin/sponsors")) return "Sponsors";
  if (pathname.startsWith("/admin/settings")) return "Settings";
  if (pathname.startsWith("/admin/profile")) return "Your account";
  return "Overview";
}

export function Topbar({ name }: { name: string }) {
  const pathname = usePathname();
  const section = sectionFromPath(pathname);
  const initials = name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="a-topbar">
      {/* Inner row shares the content's measure so the two right edges align. */}
      <div className="a-topbar-in">
        <div className="a-crumb">
          Admin / <b>{section}</b>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="a-av av-gold" style={{ width: 34, height: 34 }} aria-hidden>
            {initials}
          </span>
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}
