import blurData from './blur-data.json';

const previews: Record<string, string> = blurData;

export function blurFor(src: string) {
  const blurDataURL = previews[src];
  return blurDataURL ? ({ placeholder: 'blur', blurDataURL } as const) : {};
}
