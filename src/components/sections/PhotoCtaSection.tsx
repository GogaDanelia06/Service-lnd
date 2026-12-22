import Image from 'next/image';

import { ButtonLink } from '@/components/ui/Button';
import { blurFor } from '@/lib/blur';
import { mtavruli } from '@/lib/mtavruli';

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

      <div className="site-pad flex flex-col items-start gap-8 pt-8 pb-[6.6vmax] min-[1280px]:absolute min-[1280px]:inset-x-0 min-[1280px]:bottom-0 min-[1280px]:flex-row min-[1280px]:items-center min-[1280px]:justify-between min-[1280px]:gap-[2.5vw] min-[1440px]:gap-[1.5vw] min-[1280px]:pt-0 min-[1280px]:pb-[2vw]">
        <h2 className="[--fs:2]">{mtavruli(heading)}</h2>
        <p className="max-w-[46rem] leading-[1.6] font-normal fe:w-[43.5rem] fe:max-w-full fe:text-justify min-[1280px]:w-[35.75rem] min-[1440px]:w-[48.75rem]">
          {body}
        </p>
        <ButtonLink href={action.href} className="shrink-0">
          {action.label}
        </ButtonLink>
      </div>
    </section>
  );
}
