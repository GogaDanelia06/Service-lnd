'use client';

import { usePathname } from 'next/navigation';

import {
  localeNames,
  localePath,
  localeShort,
  otherLocale,
  stripLocale,
  type Locale,
} from '@/i18n/config';

export function LocaleSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const next = otherLocale(locale);

  return (
    <a
      href={localePath(next, stripLocale(pathname))}
      hrefLang={next}
      aria-label={`${label}: ${localeNames[next]}`}
      title={localeNames[next]}
      className="underline-swipe inline-block font-semibold"
    >
      {localeShort[next]}
    </a>
  );
}
