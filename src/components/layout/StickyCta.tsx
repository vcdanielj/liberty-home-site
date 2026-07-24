"use client";

import { useEffect, useState } from "react";
import { GlowButton } from "@/components/shared/GlowButton";
import { cn } from "@/lib/utils";

/**
 * Desktop-only floating "Free Estimate" CTA on the right rail.
 * Appears after scrolling past the hero section.
 */
export function StickyCta() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past ~80% of viewport height (hero area)
      setIsVisible(window.scrollY > window.innerHeight * 0.8);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed right-6 bottom-8 z-[var(--lh-z-sticky)] hidden lg:block",
        "transition-all duration-500",
        isVisible
          ? "opacity-100 translate-x-0"
          : "opacity-0 translate-x-8 pointer-events-none"
      )}
    >
      <GlowButton href="/free-estimate" size="md">
        Free Estimate
      </GlowButton>
    </div>
  );
}
