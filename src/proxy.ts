import { NextResponse, type NextRequest } from "next/server";

// Three old marriotz.com addresses that differ from the new ones only by a capital letter. The other old addresses are in
// src/lib/seo/site.ts; these cannot be there because next.config compares addresses without regard to capitals.
const MOVED: Record<string, string> = { "/Projects": "/projects", "/Services": "/services", "/Contact": "/contact" };

export function proxy(req: NextRequest) {
  const to = MOVED[req.nextUrl.pathname];
  if (!to) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = to;
  return NextResponse.redirect(url, 308);
}

export const config = { matcher: ["/Projects", "/Services", "/Contact"] };
