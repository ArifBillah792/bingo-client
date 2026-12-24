import { NextResponse } from "next/server";

// A layout cannot see which URL was opened. This adds the path to the request
// headers, so lib/session.js can send a logged-out user back there after login.
export function proxy(request) {
  const headers = new Headers(request.headers);
  headers.set("x-path", request.nextUrl.pathname);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/dashboard/:path*", "/operator/:path*", "/admin/:path*"],
};
