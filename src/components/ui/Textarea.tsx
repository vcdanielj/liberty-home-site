import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
  label?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, label, id, ...props }, ref) => {
    const textareaId = id || props.name;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-medium text-[var(--lh-text-secondary)] mb-2"
          >
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          className={cn(
            "w-full min-h-[120px] px-4 py-3 rounded-[var(--lh-radius-md)] bg-[var(--lh-bg-tertiary)] border border-[var(--lh-border-default)] text-[var(--lh-text-primary)] placeholder:text-[var(--lh-text-muted)] transition-all duration-200 resize-y",
            "hover:border-[var(--lh-border-default)]",
            "focus:outline-none focus:border-[var(--lh-accent-cyan)]/60 focus:ring-1 focus:ring-[var(--lh-accent-cyan)]/30",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error &&
              "border-[var(--lh-danger)] focus:border-[var(--lh-danger)] focus:ring-[var(--lh-danger)]/30",
            className
          )}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${textareaId}-error` : undefined}
          {...props}
        />
        {error && (
          <p
            id={`${textareaId}-error`}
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

Textarea.displayName = "Textarea";

export { Textarea };
