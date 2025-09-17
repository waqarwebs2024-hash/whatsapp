import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export function middleware(request: NextRequest) {
  const isAuthenticated = request.cookies.get('admin-auth')?.value === 'true'
  const url = request.nextUrl.clone()
 
  if (url.pathname.startsWith('/admin') && !url.pathname.startsWith('/admin/login')) {
    if (!isAuthenticated) {
      url.pathname = '/admin/login'
      return NextResponse.redirect(url)
    }
  }

  if (url.pathname === '/admin/login' && isAuthenticated) {
    url.pathname = '/admin'
    return NextResponse.redirect(url)
  }
 
  return NextResponse.next()
}
 
export const config = {
  matcher: ['/admin/:path*', '/admin/login'],
}
