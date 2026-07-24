"use client";

import { Shield, Clock, Award, Zap } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";
import { cn } from "@/lib/utils";

interface TrustBadgesProps {
  className?: string;
  compact?: boolean;
}

const BADGES = [
  {
    icon: Shield,
    label: "Licensed & Insured",
    stat: "100",
    suffix: "%",
  },
  {
    icon: Clock,
    label: "Years Experience",
    stat: "8",
    suffix: "+",
  },
  {
    icon: Award,
    label: "Satisfaction Guarantee",
    stat: "100",
    suffix: "%",
  },
  {
    icon: Zap,
    label: "Emergency Response",
    stat: "24/7",
    suffix: "",
    isStatic: true,
  },
] as const;

/**
 * Horizontal trust badges strip shown below the hero and in key conversion areas.
 * Each badge has an animated counter and icon.
 */
export function TrustBadges({ className, compact = false }: TrustBadgesProps) {
  return (
    <div
      className={cn(
        "grid gap-4",
        compact
          ? "grid-cols-2 md:grid-cols-4"
          : "grid-cols-2 md:grid-cols-4",
        className
      )}
    >
      {BADGES.map((badge) => (
        <div
          key={badge.label}
          className={cn(
            "flex items-center gap-3 rounded-[var(--lh-radius-md)] bg-white/[0.03] border border-[var(--lh-border-default)] transition-colors duration-300 hover:border-[var(--lh-accent-cyan)]/20",
            compact ? "px-3 py-2.5" : "px-4 py-3.5"
          )}
        >
          <badge.icon
            className={cn(
              "flex-shrink-0 text-[var(--lh-accent-cyan)]",
              compact ? "h-5 w-5" : "h-6 w-6"
            )}
          />
          <div>
            <p
              className={cn(
                "font-display font-bold text-[var(--lh-text-primary)] leading-tight",
                compact ? "text-sm" : "text-base"
              )}
            >
              {"isStatic" in badge ? (
                badge.stat
              ) : (
                <AnimatedCounter
                  end={parseInt(badge.stat)}
                  suffix={badge.suffix}
                  duration={1500}
                />
              )}
            </p>
            <p
              className={cn(
                "text-[var(--lh-text-muted)] leading-tight",
                compact ? "text-xs" : "text-xs md:text-sm"
              )}
            >
              {badge.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
