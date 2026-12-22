import type { MetadataRoute } from 'next';

import { getContent, shared } from '@/content';
import { defaultLocale, localePath, locales } from '@/i18n/config';

const ROUTES = ['/', '/about', '/services', '/work', '/our-team', '/press', '/contact'];

type Entry = { path: string; changeFrequency: 'monthly' | 'yearly'; priority: number };

export default function sitemap(): MetadataRoute.Sitemap {
  const { legal, projects } = getContent(defaultLocale);

  const entries: Entry[] = [
    ...ROUTES.map((path) => ({
      path,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.8,
    })),
    ...legal.map((page) => ({
      path: `/legal/${page.slug}`,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
    ...projects.map((project) => ({
      path: `/work/${project.slug}`,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];

  const url = (locale: (typeof locales)[number], path: string) =>
    `${shared.url}${localePath(locale, path) === '/' ? '' : localePath(locale, path)}`;

  return entries.flatMap(({ path, changeFrequency, priority }) =>
    locales.map((locale) => ({
      url: url(locale, path),
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(locales.map((option) => [option, url(option, path)])),
      },
    })),
  );
}
