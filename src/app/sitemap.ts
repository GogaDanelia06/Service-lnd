import type { MetadataRoute } from 'next';

import { getContent, shared } from '@/content';
import { defaultLocale } from '@/i18n/config';

const ROUTES = ['', '/about', '/services', '/work', '/our-team', '/press', '/contact'];

// Both languages share one address, so each page is listed once.
export default function sitemap(): MetadataRoute.Sitemap {
  const { legal, projects } = getContent(defaultLocale);

  return [
    ...ROUTES.map((route) => ({
      url: `${shared.url}${route}`,
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1 : 0.8,
    })),
    ...legal.map((page) => ({
      url: `${shared.url}/legal/${page.slug}`,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
    ...projects.map((project) => ({
      url: `${shared.url}/work/${project.slug}`,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
}
