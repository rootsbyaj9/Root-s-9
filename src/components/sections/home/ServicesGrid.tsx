"use client";

/**
 * ServicesGrid.tsx — Interactive Service Showcase
 *
 * - Desktop: 6 vertical slices expanding horizontally on hover (accordion).
 * - Mobile: 2×3 bento grid with fixed cards for better touch usability.
 * - F-reading pattern: name at top-left, catchy tagline at bottom, CTA at bottom-right.
 */

import { useRef, useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { urlForImage } from "@/sanity/lib/image";

import type { SanityServiceCategory, SanityHomePageData } from "@/types/sanity";

// ── CMS-Compatible Service Data ───────────────────────────────────────────────
const SERVICES = [
  {
    id: "hair",
    title: "Hair",
    tagline: "Cuts, colour, smoothening and spa treatments.",
    href: "/services?tab=womens",
    fallbackImage: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=80",
    placeholder: {
      label: "Hair · High-Res Image",
      description: "Close-up of styled hair. Warm background.",
    },
    dark: false,
  },
  {
    id: "bridal",
    title: "Bridal",
    tagline: "HD makeup, draping and wedding hair.",
    href: "/services?tab=bridal",
    fallbackImage: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=80",
    placeholder: {
      label: "Bridal · High-Res Image",
      description: "Bridal full look. Golden hour.",
    },
    dark: false,
  },
  {
    id: "skin",
    title: "Skin",
    tagline: "Facials, D-tan, cleanups and waxing.",
    href: "/services?tab=womens",
    fallbackImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
    placeholder: {
      label: "Skin · High-Res Image",
      description: "Glowing skin close-up. Radiant.",
    },
    dark: false,
  },
  {
    id: "tattoo",
    title: "Tattoo",
    tagline: "Fine-line, realism and custom designs.",
    href: "/services?tab=tattoo",
    fallbackImage: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=1200&q=80",
    placeholder: {
      label: "Tattoo · High-Res Image",
      description: "Fine-line tattoo. High contrast.",
    },
    dark: true,
  },
  {
    id: "nails",
    title: "Nails",
    tagline: "Gel extensions, manicures and nail art.",
    href: "/services?tab=nails",
    fallbackImage: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80",
    placeholder: {
      label: "Nails · High-Res Image",
      description: "Manicured nails, elegant style.",
    },
    dark: false,
  },
  {
    id: "piercing",
    title: "Piercing",
    tagline: "Sterile ear and nose piercings.",
    href: "/services?tab=piercing",
    fallbackImage: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=1200&q=80",
    placeholder: {
      label: "Piercing · High-Res Image",
      description: "Ear piercing, modern jewelry.",
    },
    dark: true,
  },
  {
    id: "hair-extensions",
    title: "Hair Extensions",
    tagline: "Human hair length and volume extensions.",
    href: "/services?tab=hair-extensions",
    fallbackImage: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=80",
    placeholder: {
      label: "Hair Extensions · High-Res Image",
      description: "Long flowing styled hair extensions.",
    },
    dark: false,
  },
  {
    id: "hair-weaving",
    title: "Hair Weaving",
    tagline: "Non-surgical hair patches and weaving.",
    href: "/services?tab=hair-weaving",
    fallbackImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
    placeholder: {
      label: "Hair Weaving · High-Res Image",
      description: "Hair restoration and custom hair weaving.",
    },
    dark: false,
  },
];
// ─────────────────────────────────────────────────────────────────────────────

type ServicesGridProps = {
  cmsServices?: SanityServiceCategory[];
  cmsImages?: Partial<SanityHomePageData>;
};

export default function ServicesGrid({ cmsServices = [], cmsImages = {} }: ServicesGridProps) {
  const sectionRef = useRef<HTMLElement>(null);
  
  const mergedServices = useMemo(() => {
    const SLUG_ALIASES: Record<string, string[]> = {
      hair: ["hair", "hair-masterclass"],
      bridal: ["bridal", "bridal-studio"],
      skin: ["skin", "skin-rituals"],
      tattoo: ["tattoo", "tattoo-artistry"],
      nails: ["nails", "artistic-nails"],
      piercing: ["piercing", "ear-piercing"],
      "hair-extensions": ["hair-extensions"],
      "hair-weaving": ["hair-weaving", "hair-weaving-men"],
    };

    return SERVICES.map((base) => {
      const allowedSlugs = SLUG_ALIASES[base.id] || [base.id];
      const cmsMatch = cmsServices.find((s) => allowedSlugs.includes(s.slug));
      const title = cmsMatch?.title || base.title;

      let cmsImageUrl: string | undefined;
      const DEFAULT_FOCALS: Record<string, string> = {
        bridal: "center top",
        hair: "center top",
        skin: "center top",
        tattoo: "center 38%",
        nails: "center top",
        piercing: "center top",
        "hair-extensions": "center top",
        "hair-weaving": "center top",
      };
      let fallbackPosition = DEFAULT_FOCALS[base.id] || "center";
      let hotspot;
      
      try {
        const rawImageFieldMap: Record<string, string> = {
          hair: "hairServiceImage",
          bridal: "bridalServiceImage",
          skin: "skinServiceImage",
          tattoo: "tattooServiceImage",
          nails: "nailsServiceImage",
          piercing: "piercingServiceImage",
          "hair-extensions": "hairExtensionsServiceImage",
          "hair-weaving": "hairWeavingServiceImage",
        };
        const rawImageField = rawImageFieldMap[base.id];
        const rawImg = (cmsImages as Record<string, any>)?.[rawImageField] || cmsMatch?.image;

        if (rawImg?.asset) {
          try {
            cmsImageUrl = urlForImage(rawImg)?.url();
          } catch {
            // fallback if builder fails
          }
          if (rawImg.hotspot?.x !== undefined && rawImg.hotspot?.y !== undefined) {
            fallbackPosition = `${rawImg.hotspot.x * 100}% ${rawImg.hotspot.y * 100}%`;
          } else if (rawImg.crop) {
            fallbackPosition = DEFAULT_FOCALS[base.id] || "center";
          }
        }

        if (!cmsImageUrl) {
          // Map base service IDs to the projected URL and hotspot fields
          const urlFieldMap: Record<string, string> = {
            hair: "hairImageUrl",
            bridal: "bridalImageUrl",
            skin: "skinImageUrl",
            tattoo: "tattooImageUrl",
            nails: "nailsImageUrl",
            piercing: "piercingImageUrl",
            "hair-extensions": "hairExtensionsImageUrl",
            "hair-weaving": "hairWeavingImageUrl",
          };
          const hotspotFieldMap: Record<string, string> = {
            hair: "hairImageHotspot",
            bridal: "bridalImageHotspot",
            skin: "skinImageHotspot",
            tattoo: "tattooImageHotspot",
            nails: "nailsImageHotspot",
            piercing: "piercingImageHotspot",
            "hair-extensions": "hairExtensionsImageHotspot",
            "hair-weaving": "hairWeavingImageHotspot",
          };
          
          const urlField = urlFieldMap[base.id];
          const hotspotField = hotspotFieldMap[base.id];

          if (urlField && (cmsImages as Record<string, any>)?.[urlField]) {
            cmsImageUrl = (cmsImages as Record<string, any>)[urlField];
            hotspot = (cmsImages as Record<string, any>)[hotspotField];
          } else if (cmsMatch?.imageUrl) {
            cmsImageUrl = cmsMatch.imageUrl;
            hotspot = cmsMatch.imageHotspot;
          } else {
            cmsImageUrl = (base as any).fallbackImage;
          }

          if (hotspot && hotspot.x !== undefined && hotspot.y !== undefined) {
            fallbackPosition = `${hotspot.x * 100}% ${hotspot.y * 100}%`;
          }
        }
      } catch(e) {
        cmsImageUrl = cmsMatch?.imageUrl || (base as any).fallbackImage;
      }

      if (hotspot && hotspot.x !== undefined && hotspot.y !== undefined) {
        fallbackPosition = `${hotspot.x * 100}% ${hotspot.y * 100}%`;
      }

      return { ...base, title, cmsImageUrl, objectPosition: fallbackPosition };
    });
  }, [cmsServices, cmsImages]);

  // Desktop accordion state
  const [activeId, setActiveId] = useState<string>(mergedServices[0].id);

  const rawHeadline = (cmsImages?.servicesHeadline || "").trim();
  const displayHeadline =
    !rawHeadline || /^curated services$/i.test(rawHeadline) ? "Our Services" : rawHeadline;
  const rawSub = (cmsImages?.servicesSubheadline || "").trim();
  const displaySub = /tailored to your persona/i.test(rawSub) ? undefined : (rawSub || undefined);

  return (
    <section
      ref={sectionRef}
      className="pt-6 pb-24 md:pt-16 md:pb-32"
      style={{ backgroundColor: "#f7f3ee" }}
      id="services"
      aria-label="Our Services"
    >
      <div className="container mx-auto px-6 md:px-16">
        <SectionHeader
          heading={displayHeadline}
          subheading={displaySub}
          className="mb-12 md:mb-16"
          action={
            <Link
              href="/services"
              className="font-sans uppercase text-xs tracking-[0.08em] text-obsidian border-b border-obsidian pb-0.5 hover:text-roots-orange hover:border-roots-orange transition-colors duration-200"
            >
              View All Services
            </Link>
          }
        />

        {/* ── Mobile & Tablet: Bento Grid (all devices < 1024px) ── */}
        <div className="lg:hidden panels-container grid grid-cols-2 gap-3">
          {mergedServices.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              className="service-panel relative overflow-hidden rounded-lg aspect-[4/5] group"
            >
              {/* Image Layer */}
              <div className="absolute inset-0">
                <Image
                  src={service.cmsImageUrl || (service as any).fallbackImage}
                  alt={service.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top"
                  style={{ objectPosition: service.objectPosition }}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/25 to-transparent" />
              </div>

              {/* Content: name top-left, tagline + View details at bottom */}
              <div className="absolute inset-0 p-3 sm:p-4 flex flex-col justify-between z-10">
                <h3 className="font-serif text-lg sm:text-xl leading-tight" style={{ color: "#fffdf9" }}>
                  {service.title}
                </h3>

                <div className="flex flex-col gap-1.5">
                  <p className="font-sans text-[11px] leading-snug"
                    style={{ color: "rgba(255,253,249,0.78)" }}>
                    {service.tagline}
                  </p>
                  <span className="font-sans text-[10px] uppercase tracking-[0.08em] font-medium"
                    style={{ color: "#f0a46c" }}>
                    View details
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* ── Desktop: Accordion (>= 1024px) ── */}
        <div className="panels-container hidden lg:flex gap-3 h-[540px] xl:h-[600px] w-full">
          {mergedServices.map((service) => {
            const isActive = activeId === service.id;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveId(service.id)}
                onClick={() => setActiveId(service.id)}
                className="service-panel relative overflow-hidden bg-parchment rounded-lg cursor-pointer"
                style={{
                  minWidth: "2.5rem",
                  flex: isActive ? 5 : 1,
                  willChange: "flex",
                  // Spring curve: fast out, soft settle—no rebound
                  transition: "flex 0.28s cubic-bezier(0.25, 1, 0.5, 1)",
                }}
              >
                {/* Image Layer */}
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={service.cmsImageUrl || (service as any).fallbackImage}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    className="accordion-img absolute inset-0 w-full h-full object-cover object-top pointer-events-none"
                    style={{ objectPosition: service.objectPosition }}
                  />
                  
                  {/* Overlay: use opacity not transition-colors to stay compositor-only */}
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundColor: "#17120f",
                      opacity: isActive ? 0.1 : 0.6,
                      transition: "opacity 0.28s ease-out",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent pointer-events-none" />
                </div>

                {/* Content Layer */}
                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between z-10 pointer-events-none">

                  {/* Top: Name */}
                  <h3
                    className="font-serif text-2xl md:text-3xl whitespace-nowrap"
                    style={{ color: "#fffdf9" }}
                  >
                    {service.title}
                  </h3>

                  {/* Bottom: Tagline + View details link — revealed when active */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-end",
                      justifyContent: "space-between",
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? "translateY(0)" : "translateY(6px)",
                      transition: "opacity 0.25s ease-out, transform 0.25s ease-out",
                      pointerEvents: isActive ? "auto" : "none",
                    }}
                  >
                    <p className="font-sans text-[13px] max-w-[65%] leading-snug"
                      style={{ color: "rgba(255,253,249,0.82)" }}>
                      {service.tagline}
                    </p>
                    <Link
                      href={service.href}
                      className="font-sans uppercase text-[11px] font-medium tracking-[0.08em] hover:underline whitespace-nowrap"
                      style={{ color: "#f0a46c" }}
                    >
                      View details
                    </Link>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
