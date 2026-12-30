/**
 * reviews/page.tsx — Client Reviews & Testimonials Page
 *
 * Data source: Google Places API (New) → both Uppal & Tarnaka branches.
 * Falls back to static reviews.json when the API is unavailable.
 *
 * ISR: Revalidates every 30 days (~monthly auto-refresh).
 */

import type { Metadata } from 'next';
import ReviewsClient from '@/components/sections/reviews/ReviewsClient';
import { getPlacesReviews } from '@/lib/google-places';
import reviewsJson from '@/data/reviews.json';
import { client } from '@/sanity/client';
import { getSiteSettingsQuery } from '@/sanity/lib/queries';

export const metadata: Metadata = {
  title: "Client Reviews | Root's The Family Salon Hyderabad",
  description:
    "Read 1,600+ real Google reviews for Root's The Family Salon in Hyderabad. Rated 4.8 out of 5 across Uppal, Tarnaka and Yamjal.",
  openGraph: {
    title: "Client Reviews | Root's The Family Salon Hyderabad",
    description: "1,600+ real Google reviews across our Uppal, Tarnaka and Yamjal branches.",
    type: 'website',
  },
};

export const revalidate = 2592000; // revalidate every 30 days

export default async function ReviewsPage() {
  const siteSettings = await client?.fetch(getSiteSettingsQuery).catch(() => null) ?? {};

  // Try Google Places API first (live, auto-updating)
  const apiReviews = await getPlacesReviews();

  // Merge manual/pinned reviews from JSON with live API reviews
  let reviewsData = [...(reviewsJson as any[])];
  if (apiReviews && apiReviews.length > 0) {
    reviewsData = [...reviewsData, ...apiReviews];
  }

  return <ReviewsClient reviews={reviewsData} settings={siteSettings} />;
}
