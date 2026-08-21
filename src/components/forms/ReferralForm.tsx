"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { SERVICES } from "@/lib/constants";
import { Send, CheckCircle, Loader2 } from "lucide-react";

type FormStatus = "idle" | "submitting" | "success" | "error";

const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
  "327674d7-de1d-4092-9655-2a986075b4ac";

/**
 * Referral form with your info, friend's info, and service selection.
 * Directly sends structured referral leads to libertyhome2400@gmail.com via Web3Forms.
 */
export function ReferralForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    const yourName = String(formData.get("yourName") || "Referrer");
    const friendName = String(formData.get("friendName") || "Friend");

    formData.append("access_key", WEB3FORMS_KEY);
    formData.append("from_name", "Liberty Home Construction Website");
    formData.append(
      "subject",
      `New Referral Submission: ${yourName} referred ${friendName}`
    );

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setStatus("success");
      } else {
        // Fallback to internal route if direct Web3Forms responds with an error
        const fallbackRes = await fetch("/api/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            formType: "referral",
            ...Object.fromEntries(formData.entries()),
          }),
        });
        const fallbackResult = await fallbackRes.json();
        if (fallbackRes.ok && fallbackResult.success) {
          setStatus("success");
        } else {
          console.error("Referral submission failed:", result.message || fallbackResult.error);
          setErrorMessage(
            result.message || "Something went wrong. Please try again or call us."
          );
          setStatus("error");
        }
      }
    } catch (err: any) {
      console.error("Referral submission error:", err);
      setErrorMessage("Network error. Please check your connection or call us.");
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
      {/* Honeypot Spam Protection */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
      />

      {/* Your Info */}
      <div>
        <h3 className="text-lg font-semibold text-[var(--lh-text-primary)] mb-4">
          Your Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            name="yourName"
            required
            placeholder="Your Name *"
            className={inputClasses}
            autoComplete="name"
          />
          <input
            name="yourPhone"
            required
            type="tel"
            placeholder="Your Phone *"
            className={inputClasses}
            autoComplete="tel"
          />
          <input
            name="yourEmail"
            required
            type="email"
            placeholder="Your Email *"
            className={cn(inputClasses, "sm:col-span-2")}
            autoComplete="email"
          />
        </div>
      </div>

      {/* Friend's Info */}
      <div>
        <h3 className="text-lg font-semibold text-[var(--lh-text-primary)] mb-4">
          Friend&apos;s Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            name="friendName"
            required
            placeholder="Friend's Name *"
            className={inputClasses}
          />
          <input
            name="friendPhone"
            required
            type="tel"
            placeholder="Friend's Phone *"
            className={inputClasses}
          />
          <input
            name="friendCity"
            required
            placeholder="Friend's City *"
            className={inputClasses}
          />
          <select
            name="service"
            required
            className={cn(inputClasses, "appearance-none cursor-pointer")}
          >
            <option value="">Service Needed *</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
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
          {errorMessage || "Something went wrong. Please try again or call us."}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full h-14 rounded-[var(--lh-radius-pill)] bg-gradient-to-r from-[var(--lh-accent-cyan)] to-[var(--lh-accent-blue)] text-black font-bold text-lg hover:shadow-[0_0_30px_rgba(0,102,204,0.3)] transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> Submitting...
          </>
        ) : (
          <>
            <Send className="h-5 w-5" /> Submit Referral
          </>
        )}
      </button>
    </form>
  );
}
