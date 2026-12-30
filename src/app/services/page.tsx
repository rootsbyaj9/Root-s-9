import type { Metadata } from "next";
import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesContent from "@/components/sections/services/ServicesContent";
import ServicesCTA from "@/components/sections/services/ServicesCTA";
import ScrollToTop from "@/components/ui/ScrollToTop";
import { client } from "@/sanity/client";
import { getServiceCategoriesQuery } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Hair, Skin & Bridal Services in Hyderabad | Root's The Family Salon",
  description:
    "Explore the service menu at Root's The Family Salon. Hair, skin, bridal, tattoo and grooming services for women and men at three branches in Hyderabad.",
  openGraph: {
    title: "Hair, Skin & Bridal Services in Hyderabad | Root's The Family Salon",
    description:
      "Hair, skin, bridal, tattoo and grooming services for the whole family across three Hyderabad branches.",
    type: "website",
  },
  alternates: {
    canonical: "/services",
  },
};

export const revalidate = 60;

export default async function ServicesPage() {
  // Fetch service categories from Sanity CMS (falls back to FALLBACK_CATEGORIES if null)
  const cmsCategories = await client?.fetch(getServiceCategoriesQuery).catch(() => null) ?? [];

  return (
    <>
      {/* Desktop: full hero. Mobile & Tablet: hidden — tabs show first instead */}
      <div className="hidden lg:block">
        <ServicesHero />
      </div>

      {/* Mobile & Tablet compact header — gives context without burying the menu */}
      <div className="lg:hidden bg-parchment pt-[100px] pb-6 px-6 border-b border-obsidian/10">
        <p className="font-serif text-4xl text-obsidian" role="heading" aria-level={2}>
          Our Services<span className="italic">.</span>
        </p>
      </div>

      <ServicesContent cmsCategories={cmsCategories} />
      <ServicesCTA />
      <ScrollToTop />
    </>
  );
}
