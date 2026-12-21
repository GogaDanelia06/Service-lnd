import { describe, expect, it } from 'vitest';

import { stripLocale } from '@/i18n/config';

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
