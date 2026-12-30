'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap-config';
import CTASection from '@/components/sections/shared/CTASection';
import type { SanityReview, ReviewDisplayItem, SiteSettings } from '@/types/sanity';

const GOOGLE_MAPS_URL_1 = 'https://maps.app.goo.gl/ocq8uts9jYaCp3bu8';
const GOOGLE_MAPS_URL_2 = 'https://maps.app.goo.gl/NSNafg2mqV9acw9m7';
const GOOGLE_MAPS_URL_3 = 'https://maps.app.goo.gl/FZJLp1CCMSo1e55WA';


function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-roots-orange"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function toTitleCase(name: string) {
  return (name || '')
    .trim()
    .toLowerCase()
    .replace(/\b[a-z]/g, (ch) => ch.toUpperCase());
}

// Independent physical card
function ReviewCard({ r }: { r: ReviewDisplayItem }) {
  const mapsUrl =
    r.branch === 'Uppal'
      ? GOOGLE_MAPS_URL_1
      : r.branch === 'Yamjal'
        ? GOOGLE_MAPS_URL_3
        : GOOGLE_MAPS_URL_2;

  return (
    <div className="bg-parchment rounded-lg p-6 flex flex-col border border-obsidian/[0.08] w-full h-full">
      <div className="flex items-center justify-between mb-4">
        <StarRating count={r.rating} />
        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.08em] text-roots-orange bg-roots-orange/10 px-2.5 py-1 rounded-sm whitespace-nowrap">
          {r.service}
        </span>
      </div>
      <p className="font-sans text-sm md:text-[15px] text-obsidian/85 leading-relaxed mb-5 flex-1">
        &ldquo;{r.review}&rdquo;
      </p>
      <div className="border-t border-obsidian/[0.06] pt-4 flex items-center justify-between mt-auto">
        <div className="flex items-center gap-3">
          {r.avatar && (
            <img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-full object-cover" />
          )}
          <div>
            <p className="font-sans text-sm font-semibold text-obsidian">{r.name}</p>
            <p className="font-sans text-xs text-warm-gray">{r.branch}</p>
          </div>
        </div>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View on Google Maps"
        >
          <svg className="w-5 h-5 text-obsidian/20" viewBox="0 0 48 48" fill="currentColor">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
        </a>
      </div>
    </div>
  );
}

export default function ReviewsClient({ reviews = [], settings }: { reviews?: SanityReview[], settings?: SiteSettings | null }) {
  const containerRef = useRef<HTMLDivElement>(null);

  const mappedReviews = (reviews || []).map((r: SanityReview): ReviewDisplayItem => ({
    id: r._id || r.id || Math.random().toString(),
    name: toTitleCase(r.name),
    branch: r.branch,
    rating: r.rating || 5,
    date: r.date || 'Recent',
    service: r.service || 'Salon Visit',
    review: r.reviewText || r.review || '',
    avatar: r.avatar
  }));

  // Context pulled directly from verified Google Maps logic
  const STATS = [
    { value: '2018', label: 'Serving Since' },
    { value: settings?.googleRating || '4.8/5', label: 'Google Rating' },
    { value: settings?.branchCount || '3', label: 'Branches' },
    { value: settings?.reviewCount || '1,600+', label: 'Google Reviews' },
  ];

  // Deduplicate reviews to ensure no name appears twice
  const uniqueReviews: ReviewDisplayItem[] = [];
  const seenNames = new Set();
  for (const r of mappedReviews) {
    if (!seenNames.has(r.name)) {
      seenNames.add(r.name);
      uniqueReviews.push(r);
    }
  }

  // Sort so reviews with avatars appear first
  uniqueReviews.sort((a, b) => {
    if (a.avatar && !b.avatar) return -1;
    if (!a.avatar && b.avatar) return 1;
    return 0;
  });

  // Clean 9-card static grid — avoids duplicated marquee DOM bloat
  const featuredReviews = uniqueReviews.slice(0, 9);

  useGSAP(() => {
    gsap.from('.hero-text', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out'
    });

    gsap.from('.stat-box', {
      opacity: 0,
      y: 16,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.stats-container',
        start: 'top 85%'
      }
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef}>
      {/* ─── HERO ─────────────────────────────────────── */}
      <section className="pt-36 pb-16 bg-parchment">
        <div className="container mx-auto px-6 md:px-16 max-w-7xl text-center">
          <h1 className="hero-text font-serif text-5xl md:text-7xl text-obsidian leading-[1.0] mb-4">
            Client <em className="text-roots-orange">Reviews.</em>
          </h1>
          <p className="hero-text font-sans text-warm-gray text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Real Google reviews from guests at our Uppal, Tarnaka and Yamjal branches.
          </p>
        </div>
      </section>

      {/* ─── STATS BAR ────────────────────────────────── */}
      <section data-theme="dark" className="bg-obsidian py-12 stats-container">
        <div className="container mx-auto px-6 md:px-16 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-parchment/[0.08] rounded-lg overflow-hidden">
            {STATS.map((s) => (
              <div key={s.label} className="stat-box bg-obsidian py-10 px-4 md:px-8 text-center">
                <div className="font-serif text-4xl md:text-5xl text-roots-orange mb-1">{s.value}</div>
                <div className="font-sans text-parchment/60 text-[10px] uppercase tracking-[0.08em]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── REVIEWS GRID (9 featured cards) ──────────────── */}
      <section className="bg-linen py-20">
        <div className="container mx-auto px-6 md:px-16 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredReviews.map((r, idx) => (
              <ReviewCard key={r.id + idx} r={r} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── GOOGLE CTA ───────────────────────────────── */}
      <section className="cta-banner bg-parchment py-20 border-t border-obsidian/[0.06]">
        <div className="cta-banner-content container mx-auto px-6 md:px-16 max-w-7xl text-center">
          <h2 className="font-serif text-3xl md:text-5xl text-obsidian mb-4">
            Read all our reviews on Google.
          </h2>
          <p className="font-sans text-warm-gray text-base max-w-md mx-auto mb-8">
            Verified Google reviews across our three Hyderabad branches. Read them all on Google or leave one after your visit.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={GOOGLE_MAPS_URL_1}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex items-center gap-3 bg-white hover:bg-obsidian hover:text-white"
            >
              <svg className="w-5 h-5" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              </svg>
              Reviews - Uppal
            </a>
            <a
              href={GOOGLE_MAPS_URL_2}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex items-center gap-3 bg-white hover:bg-obsidian hover:text-white"
            >
              <svg className="w-5 h-5" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              </svg>
              Reviews - Tarnaka
            </a>
            <a
              href={GOOGLE_MAPS_URL_3}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex items-center gap-3 bg-white hover:bg-obsidian hover:text-white"
            >
              <svg className="w-5 h-5" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              </svg>
              Reviews - Yamjal
            </a>
          </div>
        </div>
      </section>

      <CTASection
        heading="Ready for Your Next Visit?"
        subtext="Join 1,600+ Hyderabad families who visit Root's The Family Salon."
        ctaLabel="Book Appointment"
      />
    </div>
  );
}
