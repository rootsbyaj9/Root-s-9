/**
 * CTASection.tsx
 *
 * The dark obsidian CTA section that appears at the END of every page.
 * Every page ends with a CTA — this is non-negotiable (Law #5 in CLAUDE.md).
 *
 * Conversion endpoint: Opens the booking modal.
 * WhatsApp is still accessible via the persistent floating button.
 */

'use client';

interface CTASectionProps {
  heading?: string;
  subtext?: string;
  ctaLabel?: string;
}

export default function CTASection({
  heading,
  subtext,
  ctaLabel,
}: CTASectionProps) {
  const rawHeading = (heading || "").trim();
  const resolvedHeading =
    !rawHeading || /^ready to transform your look\??$/i.test(rawHeading)
      ? "Ready for Your Next Visit?"
      : rawHeading;
  const resolvedSubtext =
    subtext || "Walk in with an idea, walk out feeling your best. Our stylists are ready when you are.";
  const resolvedCtaLabel = ctaLabel || "Book Appointment";

  return (
    <section data-theme="dark" className="py-24 md:py-32 bg-obsidian text-parchment">
      <div className="container mx-auto px-6 md:px-16 flex flex-col items-center text-center max-w-3xl">
        <h2 className="font-serif text-4xl md:text-5xl text-parchment mb-6 leading-[1.15]">
          {resolvedHeading}
        </h2>
        <p className="font-sans text-parchment/70 text-base md:text-lg leading-relaxed mb-10 max-w-xl">
          {resolvedSubtext}
        </p>
        <a
          href="/book"
          className="btn-primary"
        >
          {resolvedCtaLabel}
        </a>
      </div>
    </section>
  );
}
