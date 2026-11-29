import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "rkyioms_admin_session";

/**
 * Lightweight guard: routes are redirected when no session cookie is present.
 * Every admin page, route handler and data mutation re-verifies the signed
 * session server-side (src/lib/auth.ts), so this is only a routing convenience.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSession = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

  if (pathname.startsWith("/api/admin") && !pathname.startsWith("/api/admin/login")) {
    if (!hasSession) {
      return NextResponse.json({ ok: false, message: "Not authorised." }, { status: 401 });
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/admin") && !pathname.startsWith("/admin/login")) {
    if (!hasSession) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.search = pathname === "/admin" ? "" : `?next=${encodeURIComponent(pathname)}`;
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
