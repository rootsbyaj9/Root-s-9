"use client";

/**
 * SkarCredit.tsx
 *
 * Animated footer credit: "Made with [cycling word] by skar"
 * Words cycle on an interval with a vertical-flip CSS animation.
 *
 * Props:
 *   accentColor — hex/css color for the animated word highlight
 *   words       — array of strings to cycle through
 *   className   — extra classes on the wrapper <p>
 */

import { cn } from "@/lib/utils";

interface SkarCreditProps {
  accentColor?: string;
  words?: string[];
  className?: string;
}

export default function SkarCredit({ className }: SkarCreditProps) {
  return (
    <p className={cn("select-none", className)}>
      Website by{" "}
      <a
        href="https://www.skarcreation.in/"
        target="_blank"
        rel="noopener noreferrer"
        className="border-b pb-px font-medium transition-colors duration-200 text-parchment/70 border-parchment/25 hover:text-roots-orange hover:border-roots-orange"
      >
        Skar Creations
      </a>
    </p>
  );
}
