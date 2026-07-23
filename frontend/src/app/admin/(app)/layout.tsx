import { getSession } from "@/lib/auth";
import { countNew } from "@/lib/registrations-data";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { AutoRefresh } from "./auto-refresh";
import { SessionHeartbeat } from "./session-heartbeat";

export const runtime = "nodejs";

/* The dashboard shell — sidebar + topbar — wraps every signed-in admin page.
   Login and change-password live outside this route group, so they stay bare. */
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  const name = session?.name ?? "";
  const position = session?.position ?? "";
  const newCount = await countNew();

  return (
    <div className="a-shell">
      <AutoRefresh />
      <SessionHeartbeat />
      <Sidebar name={name} position={position} newCount={newCount} />
      <div className="a-main">
        <Topbar name={name} />
        <main className="a-content">{children}</main>
      </div>
    </div>
  );
}
