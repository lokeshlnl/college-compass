import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("authToken")?.value;

  // Define paths
  const isAuthPage = pathname.startsWith("/login") || pathname.startsWith("/signup");
  const isProtectedPage = pathname.startsWith("/dashboard") || pathname.startsWith("/saved");
  const isProtectedApi = pathname.startsWith("/api/saved") || pathname.startsWith("/api/reviews");

  // 1. If trying to access protected API without token, return 401
  if (isProtectedApi && !token) {
    return NextResponse.json(
      { success: false, message: "Authentication required" },
      { status: 401 }
    );
  }

  // 2. If trying to access protected page without token, redirect to login
  if (isProtectedPage && !token) {
    const url = new URL("/login", request.url);
    url.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(url);
  }

  // 3. If trying to access auth pages (login/signup) with an active token, redirect to dashboard
  if (isAuthPage && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/saved/:path*",
    "/login",
    "/signup",
    "/api/saved/:path*",
    "/api/reviews/:path*",
  ],
};
