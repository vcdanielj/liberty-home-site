import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface GlowButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  size?: "md" | "lg";
  className?: string;
  showArrow?: boolean;
  type?: "button" | "submit";
}

/**
 * Primary CTA button with gradient background and subtle shadow.
 * Elegant styling for the light theme.
 */
export function GlowButton({
  children,
  href,
  onClick,
  size = "lg",
  className,
  showArrow = true,
  type = "button",
}: GlowButtonProps) {
  const classes = cn(
    "group relative inline-flex items-center justify-center gap-2.5 font-bold rounded-[var(--lh-radius-pill)] cursor-pointer select-none",
    "bg-gradient-to-r from-[var(--lh-accent-cyan)] to-[var(--lh-accent-blue)]",
    "text-white shadow-[var(--lh-shadow-cta)]",
    "transition-all duration-300",
    "hover:shadow-[var(--lh-shadow-lg)] hover:brightness-105 hover:scale-[1.02]",
    "active:scale-[0.98]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lh-accent-cyan)]",
    size === "md" && "h-11 px-6 text-sm",
    size === "lg" && "h-13 px-8 text-base",
    className
  );

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
