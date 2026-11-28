import { NextRequest, NextResponse } from 'next/server';

const storefrontRoutes = new Set([
  'accessories', 'airpods', 'ipad', 'iphone', 'mac', 'services', 'tv-home', 'watch',
]);

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const segments = pathname.split('/');
  // Public assets share these prefixes and retain their case-sensitive filenames.
  if (!storefrontRoutes.has(segments[1]?.toLowerCase()) || /\.[^/]+$/.test(pathname)) {
    return NextResponse.next();
  }

  const lowercasePath = pathname.toLowerCase();
  if (pathname !== lowercasePath) {
    const url = request.nextUrl.clone();
    url.pathname = lowercasePath;
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}
