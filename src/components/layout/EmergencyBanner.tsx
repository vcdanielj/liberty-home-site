"use client";

import { useState, useEffect } from "react";
import { X, AlertTriangle, Phone } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "lh-emergency-banner-dismissed";

/**
 * Top emergency banner — red/orange gradient, dismissible.
 * State persisted in sessionStorage so it stays dismissed for the session.
 */
export function EmergencyBanner() {
  const [isDismissed, setIsDismissed] = useState(true); // Start hidden to avoid flash

  useEffect(() => {
    const dismissed = sessionStorage.getItem(STORAGE_KEY);
    setIsDismissed(dismissed === "true");
  }, []);

  const dismiss = () => {
    setIsDismissed(true);
    sessionStorage.setItem(STORAGE_KEY, "true");
  };

  if (isDismissed) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[calc(var(--lh-z-header)+1)] bg-gradient-to-r from-[var(--lh-emergency)] to-orange-600">
      <div className="mx-auto max-w-[var(--lh-max-width-wide)] px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-10 gap-4">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <AlertTriangle className="h-4 w-4 text-white flex-shrink-0 animate-pulse" />
            <p className="text-sm text-white font-medium truncate">
              Storm damage? We&apos;re available 24/7 —{" "}
              <a
                href={`tel:${CONTACT.phoneRaw}`}
                className="underline underline-offset-2 font-bold inline-flex items-center gap-1 hover:opacity-90"
              >
                <Phone className="h-3 w-3" />
                Call Now
              </a>
            </p>
          </div>
          <button
            onClick={dismiss}
            className="flex-shrink-0 h-6 w-6 flex items-center justify-center text-white/70 hover:text-white transition-colors"
            aria-label="Dismiss emergency banner"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
