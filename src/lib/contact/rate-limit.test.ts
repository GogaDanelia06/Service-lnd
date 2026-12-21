import { describe, expect, it } from 'vitest';

import { allowSubmission } from './rate-limit';

const MINUTE = 60 * 1000;

describe('allowSubmission', () => {
  it('blocks the sixth message inside ten minutes', () => {
    const results = Array.from({ length: 6 }, (_, i) => allowSubmission('a', i * 1000));
    expect(results).toEqual([true, true, true, true, true, false]);
  });

  it('lets the visitor write again once the window has passed', () => {
    for (let i = 0; i < 5; i += 1) allowSubmission('b', 0);
    expect(allowSubmission('b', 9 * MINUTE)).toBe(false);
    expect(allowSubmission('b', 10 * MINUTE)).toBe(true);
  });

  it('counts each visitor separately', () => {
    for (let i = 0; i < 6; i += 1) allowSubmission('c', 0);
    expect(allowSubmission('d', 0)).toBe(true);
  });
});
