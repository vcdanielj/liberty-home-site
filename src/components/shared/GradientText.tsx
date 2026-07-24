import { cn } from "@/lib/utils";

interface GradientTextProps {
  children: React.ReactNode;
  as?: "span" | "h1" | "h2" | "h3" | "h4" | "p";
  className?: string;
}

/**
 * Renders text with the brand gradient (cyan → blue → deep blue).
 * Use for headlines and highlighted text throughout the site.
 */
export function GradientText({
  children,
  as: Component = "span",
  className,
}: GradientTextProps) {
  return (
    <Component
      className={cn(
        "bg-gradient-to-r from-[var(--lh-accent-cyan)] via-[var(--lh-accent-blue)] to-[var(--lh-accent-deep)] bg-clip-text text-transparent",
        className
      )}
    >
      {children}
    </Component>
  );
}
