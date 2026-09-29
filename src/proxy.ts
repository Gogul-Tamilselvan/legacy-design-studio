import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /admin routes (except /admin/login)
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    // Check for Supabase session cookies
    const allCookies = request.cookies.getAll();
    const hasAuthCookie = allCookies.some(
      (c) =>
        c.name.includes("-auth-token") ||
        c.name.startsWith("sb-") ||
        c.name === "supabase-auth-token"
    );

    // If no session-related cookie is present, redirect to /admin/login
    // Note: The client-side AuthProvider in AdminLayout will also perform a full cryptographic token validation.
    if (!hasAuthCookie) {
      const loginUrl = new URL("/admin/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
