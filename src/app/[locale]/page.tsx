import { notFound } from 'next/navigation';

import { FluidGrid, FluidSpan } from '@/components/fluid/FluidGrid';
import { Section, SectionContent } from '@/components/fluid/Section';
import { CtaSection } from '@/components/sections/CtaSection';
import { ProjectIndex } from '@/components/work/ProjectIndex';
import { getContent } from '@/content';
import { isLocale } from '@/i18n/config';
import { mtavruli } from '@/lib/mtavruli';

export default async function WorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { home, projects } = getContent(locale);

  return (
    <>
      <Section
        height="hero"
        theme="white"
        className="content-stretch"
        background={{
          src: home.hero.image,
          alt: home.hero.alt,
          overlay: 0,
          priority: true,
        }}
      >
        {/* The photo can be taller than the screen; keep the headline in view. */}
        <SectionContent className="site-pad !sticky bottom-0 self-end">
          {/* On the right; the 2.1vw cap keeps it clear of the armchair in the photo. */}
          <h1 className="display text-right whitespace-nowrap text-[var(--color-paper)] [--fs:1.9] [text-shadow:0_1px_10px_rgb(0_0_0/0.5)] max-fe:mb-[calc(var(--site-gutter)-3.4vmax-0.2em)] max-fe:portrait:text-[3.7vw] landscape:text-[min(2.1vw,calc(1.9rem+0.9*var(--type-step)))]">
            {mtavruli(home.hero.headline)}
          </h1>
        </SectionContent>
      </Section>

      <Section height="small" theme="white">
        <SectionContent>
          <FluidGrid>
            <FluidSpan span={{ desktop: [2, 14], mobile: [2, 10] }} className="prose-utica">
              <h2>{mtavruli(home.work.heading)}</h2>
              <p className="mt-[0.8em]">{home.work.body}</p>
            </FluidSpan>
          </FluidGrid>
        </SectionContent>
      </Section>

      <Section height="medium" theme="white">
        <div className="py-[3.3vmax]">
          <ProjectIndex locale={locale} projects={projects} />
        </div>
      </Section>

      <CtaSection
        locale={locale}
        heading={home.cta.heading}
        body={home.cta.body}
        action={home.cta.action}
      />
    </>
  );
}
