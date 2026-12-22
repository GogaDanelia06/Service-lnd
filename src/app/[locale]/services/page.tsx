import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CtaSection } from '@/components/sections/CtaSection';
import { ServiceGroup } from '@/components/services/ServiceGroup';
import { getContent } from '@/content';
import { alternatesFor, isLocale } from '@/i18n/config';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { services, site } = getContent(locale);
  return {
    title: services.heading,
    description: site.description,
    alternates: alternatesFor(locale, '/services'),
  };
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { home, services } = getContent(locale);

  return (
    <>
      <ServiceGroup items={services.items} heading={services.heading} />

      <CtaSection
        heading={home.cta.heading}
        body={services.cta.body}
        action={home.cta.action}
        headingFs={2.2}
      />
    </>
  );
}
