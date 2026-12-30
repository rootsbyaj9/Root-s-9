"use client";

/**
 * Hero.tsx — Cinematic Full-Screen Hero
 *
 * Design (Ally 21 benchmark):
 *   - Near-black (#17120f) background with a separate dark overlay div
 *     so the source image stays crisp (no opacity on the img itself).
 *   - Single editorial serif headline — no three-part script/serif split.
 *   - Two equal-height CTAs: BOOK NOW (orange solid) + VIEW SERVICES (ivory outline).
 *   - Bottom gradient fade protects the section boundary.
 *
 * GSAP:
 *   - Background image zooms in on load (1.15 → 1.0 "opening curtains")
 *   - Text and CTA fade in with staggered entrance animations
 */

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";
import SplitType from "split-type";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import type { SanityHomePageData } from "@/types/sanity";


type HeroProps = {
  homePageData?: SanityHomePageData | null;
};

export default function Hero({ homePageData = {} as SanityHomePageData }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !contentRef.current || !bgRef.current) return;

      // ── "Opening curtains" — bg zooms from 1.15 → 1.0 on load ────
      gsap.fromTo(
        bgRef.current,
        { scale: 1.15 },
        { scale: 1, duration: 2.2, ease: "power2.out" }
      );

      // ── Intro text animation ───────────────────────────────────────
      const introTl = gsap.timeline({ delay: 0.3 });

      const headline = contentRef.current.querySelector("h1");
      let split: SplitType | null = null;
      if (headline) split = new SplitType(headline, { types: "words" });

      const eyebrow = contentRef.current.querySelector(".eyebrow-text");
      if (eyebrow) {
        introTl.fromTo(
          eyebrow,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
          0.2
        );
      }

      if (split?.words) {
        introTl.fromTo(
          split.words,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
          },
          0.3
        );
      }

      const subtitle = contentRef.current.querySelector(".subtitle-text");
      if (subtitle) {
        introTl.fromTo(
          subtitle,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
          0.55
        );
      }

      const ctadiv = contentRef.current.querySelector(".cta-wrapper");
      if (ctadiv) {
        introTl.fromTo(
          ctadiv,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
          0.65
        );
      }
    },
    { scope: sectionRef }
  );

  const rawHeadline = (homePageData?.heroHeadline || "Luxury Hair, Nail,").trim();
  const headlineTop = /^luxury hair,\s*nail$/i.test(rawHeadline)
    ? "Luxury Hair, Nail,"
    : /^hair,\s*nail$/i.test(rawHeadline)
      ? "Luxury Hair, Nail,"
      : rawHeadline;
  const headlineBottom = (homePageData?.heroHeadlineItalic || "Bridal & Beauty Salon").trim();
  const rawEyebrow = (homePageData?.heroEyebrow || "").trim();
  const heroEyebrow = rawEyebrow || "Hyderabad's Premium Family Salon";

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center pt-24 pb-4 sm:pb-12 md:pt-32"
      style={{ backgroundColor: "#17120f" }}
      aria-label="Hero"
    >
      {/* ── Background image — object-position shifts focal point on mobile ── */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 scale-105 will-change-transform"
      >
        {/* Mobile & Tablet: object-[82%_center] shows the right side where ROOT'S reception desk is.
            Desktop: object-center shows the full balanced scene. */}
        <Image
          src={homePageData?.heroBackgroundImageUrl || "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=80"}
          alt="Root's salon interior"
          fill
          priority
          className="object-cover object-[82%_center] lg:object-center"
          sizes="100vw"
        />
      </div>

      {/* ── Dark overlay — separate div keeps source image crisp ── */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/48 to-black/72" />

      {/* ── Central Typography & CTA ─────────────────────────────── */}
      <div
        ref={contentRef}
        className="relative z-20 text-center max-w-4xl px-6 md:px-8 mx-auto flex flex-col items-center pointer-events-auto"
      >
        {/* Eyebrow — emphasized positioning line */}
        <span
          className="eyebrow-text font-sans uppercase tracking-[0.1em] text-xs sm:text-[13px] font-semibold mb-6 inline-flex items-center gap-3 px-4 py-1.5 rounded-sm border border-[#f2c19f]/40 bg-obsidian/55"
          style={{ color: "#f2c19f" }}
        >
          <span className="w-4 h-px bg-[#d96b1f]" aria-hidden="true" />
          {heroEyebrow}
          <span className="w-4 h-px bg-[#d96b1f]" aria-hidden="true" />
        </span>

        {/* Single editorial headline — Italianno calligraphy script */}
        <h1
          className="font-script font-normal text-[clamp(44px,10.5vw,130px)] leading-[1.05] tracking-wide mb-6 px-2"
          style={{ color: "#fffdf9" }}
        >
          <span className="block">{headlineTop}</span>
          <span className="block" style={{ color: "#fffdf9", opacity: 0.95 }}>
            {headlineBottom}
          </span>
        </h1>

        {/* Supporting line */}
        <p className="subtitle-text font-sans text-sm md:text-base max-w-xl mb-10 leading-relaxed"
          style={{ color: "rgba(255,253,249,0.75)" }}>
          Three locations in Hyderabad: Uppal, Tarnaka and Yamjal
        </p>

        {/* Equal-height CTAs — hidden on mobile and tablet (bottom bar handles them) */}
        <div className="cta-wrapper hidden lg:flex flex-col sm:flex-row items-center gap-4">
          {/* Primary CTA — orange solid */}
          <a
            id="hero-book-now"
            href="/book"
            className="btn-primary"
          >
            Book Now
          </a>

          {/* Secondary CTA — ivory outline */}
          <a
            id="hero-view-services"
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-outline-light"
          >
            View Services
          </a>
        </div>
      </div>

      {/* ── Bottom fade — protects section boundary ── */}
      <div
        className="absolute bottom-0 left-0 right-0 z-20 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #17120f)" }}
      />
    </section>
  );
}
