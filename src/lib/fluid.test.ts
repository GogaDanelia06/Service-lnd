import { describe, expect, it } from 'vitest';

import { areaStyle, toGridArea } from './fluid';

describe('toGridArea', () => {
  it('serialises Fluid Engine line numbers', () => {
    expect(toGridArea([1, 2, 6, 20])).toBe('1 / 2 / 6 / 20');
  });
});

describe('areaStyle', () => {
  it('emits both breakpoints', () => {
    const style = areaStyle({ desktop: [1, 2, 6, 20], mobile: [1, 2, 5, 10] }) as Record<
      string,
      string
    >;

    expect(style['--area-desktop']).toBe('1 / 2 / 6 / 20');
    expect(style['--area-mobile']).toBe('1 / 2 / 5 / 10');
  });

  it('falls back to the desktop placement when no mobile area is given', () => {
    const style = areaStyle({ desktop: [1, 2, 3, 8] }) as Record<string, string>;
    expect(style['--area-mobile']).toBe('1 / 2 / 3 / 8');
  });

  it('rejects a desktop column that overruns the 24-column grid', () => {
    expect(() => areaStyle({ desktop: [1, 2, 3, 27] }, 'test')).toThrow(/24-column grid/);
  });

  it('rejects a mobile placement transcribed against the desktop grid', () => {
    expect(() => areaStyle({ desktop: [1, 2, 3, 20], mobile: [1, 2, 3, 20] }, 'test')).toThrow(
      /8-column grid/,
    );
  });

  it('rejects inverted rows', () => {
    expect(() => areaStyle({ desktop: [5, 2, 5, 8] }, 'test')).toThrow(/invalid rows/);
  });
});
