export const locales = ['en', 'ka'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'ka';

export const localeNames: Record<Locale, string> = {
  en: 'English',
  ka: 'ქართული',
};

export const localeShort: Record<Locale, string> = {
  en: 'ENG',
  ka: 'GEO',
};

export function otherLocale(locale: Locale): Locale {
  return locales.find((option) => option !== locale) ?? locale;
}

export const htmlLang: Record<Locale, string> = {
  en: 'en',
  ka: 'ka',
};

export const ogLocale: Record<Locale, string> = {
  en: 'en_GB',
  ka: 'ka_GE',
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function stripLocale(pathname: string): string {
  const [, first = '', ...rest] = pathname.split('/');
  return isLocale(first) ? `/${rest.join('/').replace(/^[/\\]+/, '')}` : pathname;
}
