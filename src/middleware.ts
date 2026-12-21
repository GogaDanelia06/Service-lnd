import { NextResponse, type NextRequest } from 'next/server';

import { defaultLocale, isLocale, stripLocale } from '@/i18n/config';

const LOCALE_COOKIE = 'locale';
const ONE_YEAR = 60 * 60 * 24 * 365;

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const { pathname } = url;
  const prefix = pathname.split('/')[1] ?? '';

  // The language switch and old links use /ka/... and /en/...: remember the
  // language, then continue at the address without it.
  if (isLocale(prefix)) {
    url.pathname = stripLocale(pathname);
    const response = NextResponse.redirect(url, 308);
    response.cookies.set(LOCALE_COOKIE, prefix, { path: '/', maxAge: ONE_YEAR, sameSite: 'lax' });
    // A cached redirect would skip this code, and the language would not change.
    response.headers.set('Cache-Control', 'no-store');
    return response;
  }

  const saved = request.cookies.get(LOCALE_COOKIE)?.value ?? '';
  const locale = isLocale(saved) ? saved : defaultLocale;
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
