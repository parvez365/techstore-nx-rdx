import { NextResponse } from "next/server";

export function proxy(request) {
  const token = request.cookies.get("auth-token");
  
  if (!token) {
    const loginUrl = new URL("/account/login", request.url);
    loginUrl.searchParams.set("redirect_to", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ["/checkout/:path*", "/cart/:path*"],
};