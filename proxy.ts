import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const token = request.cookies.get("token");

  const isLogin = request.nextUrl.pathname.startsWith("/login");

  // ❌ No token → login
  if (!token && !isLogin) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // ✅ Ya logueado → dashboard
  if (token && isLogin) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};