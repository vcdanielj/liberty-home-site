import { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  /* base */
  "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 rounded-[var(--lh-radius-md)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lh-accent-cyan)] whitespace-nowrap select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-[var(--lh-accent-cyan)] via-[var(--lh-accent-blue)] to-[var(--lh-accent-deep)] text-white shadow-[var(--lh-shadow-cta)] hover:brightness-110 hover:shadow-[var(--lh-shadow-glow)] active:scale-[0.98]",
        secondary:
          "border border-[var(--lh-accent-cyan)]/30 text-[var(--lh-accent-cyan)] bg-transparent hover:bg-[var(--lh-accent-cyan)]/10 hover:border-[var(--lh-accent-cyan)]/60 active:scale-[0.98]",
        ghost:
          "text-[var(--lh-text-secondary)] bg-transparent hover:bg-[var(--lh-bg-secondary)] hover:text-[var(--lh-text-primary)] active:scale-[0.98]",
        glow:
          "bg-gradient-to-r from-[var(--lh-accent-cyan)] via-[var(--lh-accent-blue)] to-[var(--lh-accent-deep)] text-white shadow-[var(--lh-shadow-cta)] hover:shadow-[0_12px_32px_rgba(0,102,204,0.5)] hover:brightness-110 active:scale-[0.97]",
        emergency:
          "bg-[var(--lh-emergency)] text-white animate-emergency-pulse hover:bg-red-600 active:scale-[0.98]",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-base",
        lg: "h-13 px-8 text-lg",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Show loading spinner */
  loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, disabled, children, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
