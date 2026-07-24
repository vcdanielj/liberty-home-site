"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { SERVICES } from "@/lib/constants";
import { Send, CheckCircle, Loader2 } from "lucide-react";

type FormStatus = "idle" | "submitting" | "success" | "error";

/**
 * Referral form with your info, friend's info, and service selection.
 * Frontend-only for now — backend integration in a future sprint.
 */
export function ReferralForm() {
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
          formType: "referral",
          ...data,
        }),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setStatus("success");
      } else {
        console.error("Referral submission failed:", result.error);
        setStatus("error");
      }
    } catch (err) {
      console.error("Referral submission error:", err);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-12 px-6 rounded-[var(--lh-radius-xl)] bg-[var(--lh-surface-elev)] border border-[var(--lh-accent-cyan)]/20">
        <CheckCircle className="h-16 w-16 text-[var(--lh-accent-cyan)] mx-auto mb-4" />
        <h3 className="text-2xl font-display font-bold text-[var(--lh-text-primary)] mb-2">
          Referral Submitted!
        </h3>
        <p className="text-[var(--lh-text-muted)] max-w-md mx-auto">
          Thank you! We&apos;ll reach out to your friend within 24 hours. When they sign, you get $200.
        </p>
      </div>
    );
  }

  const inputClasses =
    "w-full h-12 px-4 rounded-[var(--lh-radius-md)] bg-[var(--lh-bg-tertiary)] border border-[var(--lh-border-default)] text-[var(--lh-text-primary)] text-sm placeholder:text-[var(--lh-text-disabled)] focus:outline-none focus:border-[var(--lh-accent-cyan)]/50 focus:ring-1 focus:ring-[var(--lh-accent-cyan)]/30 transition-all";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Your Info */}
      <div>
        <h3 className="text-lg font-semibold text-[var(--lh-text-primary)] mb-4">
          Your Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input name="yourName" required placeholder="Your Name *" className={inputClasses} />
          <input name="yourPhone" required type="tel" placeholder="Your Phone *" className={inputClasses} />
          <input name="yourEmail" required type="email" placeholder="Your Email *" className={cn(inputClasses, "sm:col-span-2")} />
        </div>
      </div>

      {/* Friend's Info */}
      <div>
        <h3 className="text-lg font-semibold text-[var(--lh-text-primary)] mb-4">
          Friend&apos;s Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input name="friendName" required placeholder="Friend's Name *" className={inputClasses} />
          <input name="friendPhone" required type="tel" placeholder="Friend's Phone *" className={inputClasses} />
          <input name="friendCity" required placeholder="Friend's City *" className={inputClasses} />
          <select name="service" required className={cn(inputClasses, "appearance-none cursor-pointer")}>
            <option value="">Service Needed *</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>{s.title}</option>
            ))}
            <option value="not-sure">Not Sure</option>
          </select>
        </div>
      </div>

      {/* Notes */}
      <textarea
        name="notes"
        rows={3}
        placeholder="Additional notes (optional)"
        className={cn(inputClasses, "h-auto py-3 resize-none")}
      />

      {/* Consent */}
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          required
          className="mt-1 h-4 w-4 rounded border-[var(--lh-border-default)] bg-[var(--lh-bg-tertiary)] text-[var(--lh-accent-cyan)] focus:ring-[var(--lh-accent-cyan)]/30"
        />
        <span className="text-sm text-[var(--lh-text-muted)]">
          I confirm my friend has agreed to be contacted by Liberty Home Construction. *
        </span>
      </label>

      {status === "error" && (
        <p className="text-sm text-red-500 text-center font-medium">
          Something went wrong. Please try again or call us.
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full h-14 rounded-[var(--lh-radius-pill)] bg-gradient-to-r from-[var(--lh-accent-cyan)] to-[var(--lh-accent-blue)] text-black font-bold text-lg hover:shadow-[0_0_30px_rgba(0,102,204,0.3)] transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {status === "submitting" ? (
          <><Loader2 className="h-5 w-5 animate-spin" /> Submitting...</>
        ) : (
          <><Send className="h-5 w-5" /> Submit Referral</>
        )}
      </button>
    </form>
  );
}
