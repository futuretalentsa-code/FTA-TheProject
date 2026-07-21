import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

// Next 16's replacement for middleware.ts. Runs before /admin/* routes render
// and gates them on a valid admin session. Kept dependency-light (jose only, no
// DB, no globals) per the proxy runtime constraints.
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySession(token) : null;

  const isLogin = pathname === "/admin/login";
  const isChangePassword = pathname === "/admin/change-password";

  const to = (path: string, search = "") => {
    const url = request.nextUrl.clone();
    url.pathname = path;
    url.search = search;
    return NextResponse.redirect(url);
  };

  // Not signed in → only the login page is reachable.
  if (!session) {
    if (isLogin) return NextResponse.next();
    return to("/admin/login", pathname !== "/admin" ? `?next=${encodeURIComponent(pathname)}` : "");
  }

  // Signed in but on the login page → send to the dashboard.
  if (isLogin) return to("/admin");

  // First-login password change is mandatory before anything else.
  if (session.pwc && !isChangePassword) return to("/admin/change-password");
  if (!session.pwc && isChangePassword) return to("/admin");

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
