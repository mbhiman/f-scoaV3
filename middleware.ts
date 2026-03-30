import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect admin routes (real JWT check would go here)
  if (pathname.startsWith("/admin")) {
    // TODO: const token = request.cookies.get("admin-session");
    // if (!token) return NextResponse.redirect(new URL("/login", request.url));
  }

  // Protect student routes (real session check would go here)
  if (pathname.startsWith("/student")) {
    // TODO: const token = request.cookies.get("student-session");
    // if (!token) return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/student/:path*"],
};
