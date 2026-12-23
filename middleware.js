import { NextResponse } from "next/server";

/**
 * Force the public www host with a permanent redirect so Google
 * consolidates signals on https://www.trilolabs.com.
 */
export function middleware(request) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();

  if (host === "trilolabs.com") {
    const { pathname, search } = request.nextUrl;
    return NextResponse.redirect(
      `https://www.trilolabs.com${pathname}${search}`,
      308
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|\\.well-known/).*)"],
};
