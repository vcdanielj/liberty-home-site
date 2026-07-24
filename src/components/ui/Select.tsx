import { forwardRef } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: string;
  label?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, label, id, options, placeholder, ...props }, ref) => {
    const selectId = id || props.name;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium text-[var(--lh-text-secondary)] mb-2"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <select
            id={selectId}
            ref={ref}
            className={cn(
              "w-full h-11 px-4 pr-10 rounded-[var(--lh-radius-md)] bg-[var(--lh-bg-tertiary)] border border-[var(--lh-border-default)] text-[var(--lh-text-primary)] transition-all duration-200 appearance-none cursor-pointer",
              "hover:border-[var(--lh-border-default)]",
              "focus:outline-none focus:border-[var(--lh-accent-cyan)]/60 focus:ring-1 focus:ring-[var(--lh-accent-cyan)]/30",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              error &&
                "border-[var(--lh-danger)] focus:border-[var(--lh-danger)] focus:ring-[var(--lh-danger)]/30",
              className
            )}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? `${selectId}-error` : undefined}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--lh-text-muted)] pointer-events-none" />
        </div>
        {error && (
          <p
            id={`${selectId}-error`}
            className="mt-1.5 text-sm text-[var(--lh-danger)]"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

export { Select };
