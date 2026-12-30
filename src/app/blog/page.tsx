/**
 * blog/page.tsx — Blog Index Page
 *
 * Section order (per implementation plan §Phase 7):
 *   1. Hero header
 *   2. Featured post (large card, full-width)
 *   3. Post grid (3-col, 5 posts)
 *   4. Coming Soon banner (content pipeline note)
 *   5. CTASection
 *
 * All posts are hardcoded — structured for future Sanity migration.
 * Each post card links to /blog/[slug]
 */
import type { Metadata } from 'next';
import BlogClient from '@/components/sections/blog/BlogClient';
import { client } from '@/sanity/client';
import { getPostsQuery } from '@/sanity/lib/queries';

export const metadata: Metadata = {
  title: "Hair & Beauty Tips | Root's The Family Salon Blog",
  description:
    "Hair and beauty advice from Root's The Family Salon in Hyderabad: balayage care, facial guides, bridal trends, tattoo aftercare and more.",
  openGraph: {
    title: "Hair & Beauty Tips | Root's The Family Salon Blog",
    description: "Hair and beauty advice from Root's The Family Salon: balayage, facials, bridal trends and more.",
    type: 'website',
  },
};

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await client?.fetch(getPostsQuery).catch(() => null) ?? [];
  return <BlogClient posts={posts} />;
}
