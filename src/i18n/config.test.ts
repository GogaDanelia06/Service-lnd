import { describe, expect, it } from 'vitest';

import { alternatesFor, localePath, stripLocale } from '@/i18n/config';

describe('stripLocale', () => {
  it.each([
    ['/ka', '/'],
    ['/en/about', '/about'],
    ['/ka/work/project-one', '/work/project-one'],
    ['/about', '/about'],
    ['/', '/'],
    ['/kazbegi', '/kazbegi'],
    ['/ka//example.com', '/example.com'],
    ['/en/\\\\example.com', '/example.com'],
  ])('%s → %s', (pathname, expected) => {
    expect(stripLocale(pathname)).toBe(expected);
  });
});

describe('localePath', () => {
  it.each([
    ['ka', '/', '/'],
    ['ka', '/about', '/about'],
    ['en', '/', '/en'],
    ['en', '/work/project-one', '/en/work/project-one'],
    ['en', 'https://example.com', 'https://example.com'],
    ['en', '//example.com', '//example.com'],
  ] as const)('%s %s → %s', (locale, path, expected) => {
    expect(localePath(locale, path)).toBe(expected);
  });

  it('round-trips through stripLocale', () => {
    expect(stripLocale(localePath('en', '/contact'))).toBe('/contact');
  });
});

describe('alternatesFor', () => {
  it('points each language at its own address', () => {
    expect(alternatesFor('en', '/about')).toEqual({
      canonical: '/en/about',
      languages: { en: '/en/about', ka: '/about', 'x-default': '/about' },
    });
  });
});
