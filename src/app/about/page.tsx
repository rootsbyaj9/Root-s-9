/**
 * about/page.tsx — About Page (Server Component)
 *
 * Fetches the `aboutPage` singleton from Sanity CMS.
 * Falls back to each component's built-in static defaults if Sanity returns null.
 * Revalidates every 1 hour via ISR.
 */

import type { Metadata } from 'next';
import { client } from '@/sanity/client';
import { getAboutPageQuery } from '@/sanity/lib/queries';
import CTASection from '@/components/sections/shared/CTASection';
import AboutHero from '@/components/sections/about/AboutHero';
import AboutFounder from '@/components/sections/about/AboutFounder';
import AboutValues from '@/components/sections/about/AboutValues';
import AboutTimeline from '@/components/sections/about/AboutTimeline';
import type { SanityAboutPageData } from '@/types/sanity';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "About Root's The Family Salon | Anikanth Jadhav, Hyderabad",
  description:
    "Founded by Anikanth Jadhav, Root's The Family Salon has served families in Hyderabad since 2018. Hair, skin, bridal and tattoo services at Uppal, Tarnaka and Yamjal.",
  openGraph: {
    title: "About Root's The Family Salon | Anikanth Jadhav, Hyderabad",
    description:
      "Founded by Anikanth Jadhav. Serving Hyderabad families since 2018 across Uppal, Tarnaka and Yamjal.",
    type: 'website',
  },
};

export default async function AboutPage() {
  // Fetch CMS singleton — falls back to each component's built-in defaults if null
  const about: SanityAboutPageData | null = await client?.fetch(getAboutPageQuery).catch(() => null) ?? null;

  return (
    <>
      <AboutHero
        eyebrow={about?.heroEyebrow}
        subtext={about?.heroSubtext}
        bgImageUrl={about?.aboutBackgroundImageUrl}
      />
      <AboutFounder
        founderName={about?.founderName}
        founderHeadline={about?.founderHeadline}
        founderQuote={about?.founderQuote}
        founderBio1={about?.founderBio1}
        founderBio2={about?.founderBio2}
        founderImageUrl={about?.founderImageUrl}
        aboutBackgroundImageUrl={about?.aboutBackgroundImageUrl}
      />
      <AboutValues
        heading={about?.valuesHeading}
        values={about?.values}
      />
      <AboutTimeline
        heading={about?.timelineHeading}
        milestones={about?.milestones}
      />

      <CTASection
        heading="Come meet us in person."
        subtext="Book a complimentary consultation at any of our three branches. Let's talk about what works best for you."
        ctaLabel="Book Appointment"
      />
    </>
  );
}

