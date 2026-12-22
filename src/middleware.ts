import { NextResponse, type NextRequest } from 'next/server';

import { defaultLocale, isLocale, stripLocale } from '@/i18n/config';

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const { pathname } = url;
  const prefix = pathname.split('/')[1] ?? '';

  if (prefix === defaultLocale) {
    url.pathname = stripLocale(pathname);
    return NextResponse.redirect(url, 308);
  }

  if (isLocale(prefix)) return NextResponse.next();

  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
