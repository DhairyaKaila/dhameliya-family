import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if user is authenticated (using a simple cookie/session check)
  const isAdminAuthenticated = request.cookies.get('adminAuth')?.value === 'true';
  const isMemberAuthenticated = request.cookies.get('memberAuth')?.value === 'true';

  // Protect admin routes
  if (pathname.startsWith('/admin') && pathname !== '/admin' && pathname !== '/admin/page') {
    if (!isAdminAuthenticated) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
  }

  // Protect member routes
  if (pathname.startsWith('/member') && pathname !== '/member/login' && pathname !== '/member/join') {
    if (!isMemberAuthenticated) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/member/:path*'],
};
