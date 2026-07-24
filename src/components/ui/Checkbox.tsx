import { forwardRef } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  error?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const checkboxId = id || props.name;

    return (
      <div className="w-full">
        <label
          htmlFor={checkboxId}
          className={cn(
            "flex items-start gap-3 cursor-pointer group",
            props.disabled && "opacity-50 cursor-not-allowed"
          )}
        >
          <div className="relative flex-shrink-0 mt-0.5">
            <input
              type="checkbox"
              id={checkboxId}
              ref={ref}
              className="peer sr-only"
              aria-invalid={error ? "true" : undefined}
              aria-describedby={error ? `${checkboxId}-error` : undefined}
              {...props}
            />
            <div
              className={cn(
                "h-5 w-5 rounded-[4px] border border-[var(--lh-border-default)] bg-[var(--lh-bg-tertiary)] transition-all duration-200",
                "group-hover:border-white/30",
                "peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--lh-accent-cyan)]/40 peer-focus-visible:ring-offset-1 peer-focus-visible:ring-offset-[var(--lh-bg-primary)]",
                "peer-checked:bg-[var(--lh-accent-cyan)] peer-checked:border-[var(--lh-accent-cyan)]",
                error && "border-[var(--lh-danger)]",
                className
              )}
            >
              <Check className="h-full w-full text-black opacity-0 peer-checked:opacity-100 transition-opacity p-0.5 absolute inset-0" />
            </div>
          </div>
          <span className="text-sm text-[var(--lh-text-secondary)] leading-relaxed">
            {label}
          </span>
        </label>
        {error && (
          <p
            id={`${checkboxId}-error`}
            className="mt-1.5 text-sm text-[var(--lh-danger)] ml-8"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";

export { Checkbox };
