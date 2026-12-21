import Image from 'next/image';

import { ButtonLink } from '@/components/ui/Button';
import { blurFor } from '@/lib/blur';
import { mtavruli } from '@/lib/mtavruli';

/**
 * A 16:10 photo shown whole, with one row of text on its bottom edge. Narrower
 * screens have no room for that row, so the photo fades into the text below it.
 */
export function PhotoCtaSection({
  heading,
  body,
  action,
  image,
  alt,
}: {
  heading: string;
  body: string;
  action: { label: string; href: string };
  image: string;
  alt: string;
}) {
  return (
    <section data-theme="dark" className="relative bg-[var(--bg)] text-[var(--fg)]">
      <div className="relative">
        <Image
          src={image}
          alt={alt}
          width={2560}
          height={1600}
          sizes="100vw"
          className="block h-auto w-full"
          {...blurFor(image)}
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[14%] bg-linear-to-t from-[var(--bg)] to-transparent min-[1280px]:h-[30%] min-[1280px]:via-[color-mix(in_srgb,var(--bg)_72%,transparent)] min-[1280px]:via-45%"
        />
      </div>

      <div className="site-pad flex flex-col items-start gap-8 pt-8 pb-[6.6vmax] min-[1280px]:absolute min-[1280px]:inset-x-0 min-[1280px]:bottom-0 min-[1280px]:flex-row min-[1280px]:items-center min-[1280px]:justify-between min-[1280px]:gap-[2.5vw] min-[1280px]:pt-0 min-[1280px]:pb-[2vw]">
        <h2 className="[--fs:2]">{mtavruli(heading)}</h2>
        <p className="max-w-[46rem] flex-1 fe:text-justify leading-[1.6] font-normal">{body}</p>
        <ButtonLink href={action.href} className="shrink-0">
          {action.label}
        </ButtonLink>
      </div>
    </section>
  );
}
