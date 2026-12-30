"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "@/components/ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const VALUE_TITLE_MAP: Record<string, string> = {
  "uncompromising craftsmanship": "Skilled Stylists",
  "clinical hygiene & safety": "Clean & Hygienic",
  "continuous innovation": "Modern Techniques",
  "warm family hospitality": "Family Friendly",
};

const DEFAULT_VALUES = [
  {
    number: "01",
    title: "Skilled Stylists",
    body: "Every cut, colour, and treatment is executed with precision, never rushed and never guessed.",
  },
  {
    number: "02",
    title: "Family Friendly",
    body: "We remember your name, your last cut, and your kid's first haircut. Every visit feels comfortable and welcoming.",
  },
  {
    number: "03",
    title: "Honest Advice",
    body: "Fair pricing, clear consultations, and no pushy upselling.",
  },
  {
    number: "04",
    title: "Clean & Hygienic",
    body: "Sterilized tools, fresh towels, and single-use kits for every client.",
  },
];

interface AboutValuesProps {
  heading?: string;
  values?: { number: string; title: string; body: string }[];
}

export default function AboutValues({
  heading = "What Matters to Us",
  values: rawValues,
}: AboutValuesProps) {
  const values = (rawValues ?? DEFAULT_VALUES).map((v) => ({
    ...v,
    title: VALUE_TITLE_MAP[v.title.trim().toLowerCase()] || v.title,
  }));
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !gridRef.current) return;

      const cards = gridRef.current.children;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 65%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-linen py-24">
      <div className="container mx-auto px-6 md:px-16 max-w-7xl">
        <SectionHeader
          heading={heading}
          align="center"
        />
        <div 
          ref={gridRef}
          className="mt-16 grid md:grid-cols-2 gap-px bg-obsidian/[0.08] rounded-lg overflow-hidden"
        >
          {values.map((v: { number: string; title: string; body: string }) => (
            <div
              key={v.number}
              className="bg-linen p-10 group hover:bg-parchment transition-colors duration-500 flex flex-col"
            >
              <span className="font-serif text-7xl text-obsidian/[0.06] group-hover:text-roots-orange/20 transition-colors duration-500 leading-none block mb-4">
                {v.number}
              </span>
              <h3 className="font-serif text-2xl text-obsidian mb-4">{v.title}</h3>
              <p className="font-sans text-warm-gray text-sm leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
