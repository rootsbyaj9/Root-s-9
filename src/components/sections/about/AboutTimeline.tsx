"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "@/components/ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_MILESTONES = [
  { year: "2018", event: "Opened our first family salon in Uppal, Hyderabad." },
  { year: "2022", event: "Expanded to Tarnaka with a full bridal studio and tattoo artistry." },
  { year: "2026", event: "Opened our third branch at Yamjal Road serving families across Hyderabad." },
];

interface AboutTimelineProps {
  heading?: string;
  milestones?: { year: string; event: string }[];
}

export default function AboutTimeline({
  heading = "Eight years of growing together.",
  milestones: rawMilestones,
}: AboutTimelineProps) {
  const milestones = (rawMilestones ?? DEFAULT_MILESTONES).map((m) => ({
    ...m,
    event: m.event
      .replace(/Opened first ever premium family salon opened in Uppal\.?/i, "Opened our first family salon in Uppal.")
      .replace(/\s{2,}/g, " ")
      .replace(/across Hyderabad$/, "across Hyderabad.")
      .trim(),
  }));
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const milestonesRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !lineRef.current || !milestonesRef.current) return;

      // Draw the vertical line on scroll
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: milestonesRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: true,
          },
        }
      );

      // Fade in milestones
      const milestones = gsap.utils.toArray(milestonesRef.current.children) as HTMLElement[];
      
      milestones.forEach((milestone, i) => {
        const direction = i % 2 === 0 ? -50 : 50; // Slide in from left or right alternately
        const isMobile = window.innerWidth < 768; // On mobile, just slide up
        
        gsap.fromTo(
          milestone,
          { opacity: 0, x: isMobile ? 0 : direction, y: isMobile ? 30 : 0 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: milestone,
              start: "top 70%",
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} data-theme="dark" className="bg-obsidian py-24">
      <div className="container mx-auto px-6 md:px-16 max-w-7xl">
        <SectionHeader
          eyebrow="OUR JOURNEY"
          heading={heading}
          align="center"
          className="[&_.eyebrow]:text-roots-orange/70 [&_h2]:text-parchment"
        />
        
        <div className="mt-20 relative">
          {/* Vertical line drawn via GSAP */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-parchment/10 overflow-hidden">
             <div ref={lineRef} className="w-full h-full bg-roots-orange/50" />
          </div>

          <div ref={milestonesRef} className="flex flex-col gap-16 md:gap-24 relative z-10">
            {milestones.map((m: { year: string; event: string }, i: number) => (
              <div
                key={m.year}
                className={`flex flex-col md:grid md:grid-cols-2 md:gap-16 items-center ${
                  i % 2 === 0 ? "" : "md:[direction:rtl]"
                }`}
              >
                <div className={`md:[direction:ltr] ${i % 2 === 0 ? "md:text-right" : ""}`}>
                  <span className="font-serif text-6xl md:text-8xl text-roots-orange/25 leading-none block">
                    {m.year}
                  </span>
                </div>

                <div className="md:[direction:ltr] mt-4 md:mt-0 relative group">
                  {/* Subtle hover connector logic (optional visual polish) */}
                  <div className="hidden md:block absolute top-1/2 -ml-10 w-4 h-4 rounded-full bg-obsidian border-2 border-roots-orange/30 group-hover:bg-roots-orange transition-colors duration-300" style={{ left: i % 2 === 0 ? '-3.3rem' : 'auto', right: i % 2 !== 0 ? '-39rem' : 'auto' }}></div>
                  <p className="font-sans text-parchment/80 text-base md:text-lg leading-relaxed max-w-sm">
                    {m.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
