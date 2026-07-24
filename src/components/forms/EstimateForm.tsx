"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { SERVICES } from "@/lib/constants";
import { Send, CheckCircle, Loader2, Phone } from "lucide-react";
import { CONTACT } from "@/lib/constants";

type FormStatus = "idle" | "submitting" | "success" | "error";

/**
 * Free estimate request form with name, phone, email, zip, service, and message.
 * Frontend-only for now — backend integration with Resend in a future sprint.
 */
export function EstimateForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formType: "estimate",
          ...data,
        }),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setStatus("success");
      } else {
        console.error("Submission failed:", result.error);
        setStatus("error");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-12 px-6 rounded-[var(--lh-radius-xl)] bg-[var(--lh-surface-elev)] border border-[var(--lh-accent-cyan)]/20">
        <CheckCircle className="h-16 w-16 text-[var(--lh-accent-cyan)] mx-auto mb-4" />
        <h3 className="text-2xl font-display font-bold text-[var(--lh-text-primary)] mb-2">
          Request Received!
        </h3>
        <p className="text-[var(--lh-text-muted)] max-w-md mx-auto mb-6">
          Thank you! We&apos;ll contact you within 1 business hour to schedule your free inspection.
        </p>
        <a
          href={`tel:${CONTACT.phoneRaw}`}
          className="inline-flex items-center gap-2 text-[var(--lh-accent-cyan)] font-semibold hover:underline"
        >
          <Phone className="h-4 w-4" />
          Need it sooner? Call us now
        </a>
      </div>
    );
  }

  const inputClasses =
    "w-full h-12 px-4 rounded-[var(--lh-radius-md)] bg-[var(--lh-bg-tertiary)] border border-[var(--lh-border-default)] text-[var(--lh-text-primary)] text-sm placeholder:text-[var(--lh-text-disabled)] focus:outline-none focus:border-[var(--lh-accent-cyan)]/50 focus:ring-1 focus:ring-[var(--lh-accent-cyan)]/30 transition-all";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input name="name" required placeholder="Full Name *" className={inputClasses} />
        <input name="phone" required type="tel" placeholder="Phone Number *" className={inputClasses} />
        <input name="email" type="email" placeholder="Email (optional)" className={inputClasses} />
        <input name="zip" required placeholder="Zip Code *" pattern="[0-9]{5}" className={inputClasses} />
      </div>

      <select name="service" required className={cn(inputClasses, "appearance-none cursor-pointer")}>
        <option value="">Select a Service *</option>
        {SERVICES.map((s) => (
          <option key={s.slug} value={s.slug}>{s.title}</option>
        ))}
        <option value="not-sure">Not Sure — Help Me Decide</option>
      </select>

      <textarea
        name="message"
        rows={4}
        placeholder="Tell us about your project (optional)"
        className={cn(inputClasses, "h-auto py-3 resize-none")}
      />

      {status === "error" && (
        <p className="text-sm text-red-500 text-center font-medium">
          Something went wrong. Please try again or call us.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full h-14 rounded-[var(--lh-radius-pill)] bg-gradient-to-r from-[var(--lh-accent-cyan)] to-[var(--lh-accent-blue)] text-black font-bold text-lg hover:shadow-[0_0_30px_rgba(0,102,204,0.3)] transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {status === "submitting" ? (
          <><Loader2 className="h-5 w-5 animate-spin" /> Sending...</>
        ) : (
          <><Send className="h-5 w-5" /> Get My Free Estimate</>
        )}
      </button>

      <p className="text-xs text-center text-[var(--lh-text-disabled)]">
        No spam, no obligation. We&apos;ll contact you to schedule a convenient time.
      </p>
    </form>
  );
}
