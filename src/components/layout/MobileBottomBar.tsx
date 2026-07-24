"use client";

import { useEffect, useState } from "react";
import { Phone, MessageSquare, FileText } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Fixed bottom bar on mobile with Call, Text, and Quote actions.
 * Appears after first scroll-down, hidden on desktop.
 */
export function MobileBottomBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const actions = [
    {
      label: "Call",
      icon: Phone,
      href: `tel:${CONTACT.phoneRaw}`,
      color: "text-[var(--lh-success)]",
    },
    {
      label: "Text",
      icon: MessageSquare,
      href: `sms:${CONTACT.phoneRaw}`,
      color: "text-[var(--lh-accent-cyan)]",
    },
    {
      label: "Quote",
      icon: FileText,
      href: "/free-estimate",
      color: "text-[var(--lh-warning)]",
    },
  ];

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-[var(--lh-z-sticky)] lg:hidden",
        "transition-transform duration-300",
        isVisible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <div className="glass border-t border-white/10">
        <div className="grid grid-cols-3 h-[var(--lh-mobile-bar-height)]">
          {actions.map((action) => {
            const isExternal = action.href.startsWith("tel:") || action.href.startsWith("sms:");
            const Component = isExternal ? "a" : "a";

            return (
              <a
                key={action.label}
                href={action.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 text-[var(--lh-text-secondary)] active:bg-white/5 transition-colors",
                  "hover:text-[var(--lh-text-primary)]"
                )}
              >
                <action.icon className={cn("h-5 w-5", action.color)} />
                <span className="text-xs font-medium">{action.label}</span>
              </a>
            );
          })}
        </div>
      </div>
      {/* Safe area spacer for devices with home indicator */}
      <div className="bg-[var(--lh-bg-primary)]/80 h-[env(safe-area-inset-bottom)]" />
    </div>
  );
}
