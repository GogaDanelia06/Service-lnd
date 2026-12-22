import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { FluidGrid, FluidSpan } from '@/components/fluid/FluidGrid';
import { Section, SectionContent } from '@/components/fluid/Section';
import { PhotoCtaSection } from '@/components/sections/PhotoCtaSection';
import { getContent } from '@/content';
import { alternatesFor, isLocale } from '@/i18n/config';
import { mtavruli } from '@/lib/mtavruli';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { about, ui } = getContent(locale);
  return {
    title: ui.sections.about,
    description: about.body[0],
    alternates: alternatesFor(locale, '/about'),
  };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { about } = getContent(locale);

  return (
    <>
      <Section height="medium" theme="white" offsetHeader>
        <SectionContent>
          <FluidGrid className="gap-y-[2.4vmax]">
            <FluidSpan span={{ desktop: [2, 12], mobile: [2, 10] }}>
              <h1 className="[--fs:2.8] fe:-mt-[0.13em]">{mtavruli(about.heading)}</h1>
            </FluidSpan>

            <FluidSpan span={{ desktop: [12, 26], mobile: [2, 10] }} className="prose-utica">
              {about.body.map((paragraph: string) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </FluidSpan>
          </FluidGrid>
        </SectionContent>
      </Section>

      <PhotoCtaSection
        heading={about.cta.heading}
        body={about.cta.body}
        action={about.cta.action}
        image={about.cta.image}
        alt={about.cta.alt}
      />
    </>
  );
}
