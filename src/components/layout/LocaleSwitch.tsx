'use client';

import { usePathname } from 'next/navigation';

import { localeNames, localeShort, otherLocale, stripLocale, type Locale } from '@/i18n/config';

export function LocaleSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const next = otherLocale(locale);

  // A plain link: the middleware stores the language and sends the visitor back to
  // this address. <Link> would prefetch it, and so switch the language unasked.
  return (
    <a
      href={`/${next}${stripLocale(pathname)}`}
      hrefLang={next}
      aria-label={`${label}: ${localeNames[next]}`}
      title={localeNames[next]}
      className="underline-swipe inline-block font-semibold"
    >
      {localeShort[next]}
    </a>
  );
}
