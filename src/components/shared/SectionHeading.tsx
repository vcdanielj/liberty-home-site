import { cn } from "@/lib/utils";
import { GradientText } from "./GradientText";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  gradient?: boolean;
  align?: "left" | "center";
  className?: string;
}

/**
 * Standardized section heading with optional eyebrow and subtitle.
 * Used across all page sections for visual consistency.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  gradient = false,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl mb-12 md:mb-16",
        align === "center" && "mx-auto text-center",
        align === "left" && "text-left",
        className
      )}
    >
      {eyebrow && (
        <p className="text-[var(--lh-text-muted)] text-xs md:text-sm font-semibold uppercase tracking-[0.15em] mb-3 md:mb-4">
          {eyebrow}
        </p>
      )}
      {gradient ? (
        <GradientText
          as="h2"
          className="font-display text-[length:var(--lh-text-3xl)] font-bold leading-[1.1] text-balance"
        >
          {title}
        </GradientText>
      ) : (
        <h2 className="font-display text-[length:var(--lh-text-3xl)] font-bold leading-[1.1] text-[var(--lh-text-primary)] text-balance">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="mt-4 md:mt-5 text-[length:var(--lh-text-lg)] text-[var(--lh-text-secondary)] leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
