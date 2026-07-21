import type { Metadata } from "next";
import "./admin.css";

export const metadata: Metadata = {
  title: "Admin — Future Talents Academy",
  robots: { index: false, follow: false },
};

/* The [data-admin] wrapper scopes the light workspace theme to the admin area,
   isolated from the public site's dark [data-proto] styling. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div data-admin>{children}</div>;
}
