"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone } from "lucide-react";
import { GlowButton } from "@/components/shared/GlowButton";
import { CONTACT } from "@/lib/constants";

/**
 * Final CTA section with animated entrance, gradient background,
 * and dual call-to-action buttons.
 */
export function FinalCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 relative overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--lh-bg-primary)] to-[var(--lh-bg-secondary)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,204,0.04)_0%,transparent_60%)]" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8 text-center">
        <motion.h2
          className="font-display text-[length:var(--lh-text-3xl)] md:text-[length:var(--lh-text-4xl)] font-bold text-[var(--lh-text-primary)] mb-5 text-balance"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
        >
          Ready to protect what matters?
        </motion.h2>

        <motion.p
          className="text-[length:var(--lh-text-lg)] text-[var(--lh-text-secondary)] max-w-xl mx-auto mb-10 md:mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] as const }}
        >
          Get a free, no-obligation estimate. We&apos;ll inspect your property
          and give you honest, transparent pricing.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <GlowButton href="/free-estimate" size="lg">
            Get Free Estimate
          </GlowButton>
          <a
            href={`tel:${CONTACT.phoneRaw}`}
            className="inline-flex items-center gap-2 h-14 px-8 rounded-[var(--lh-radius-pill)] border border-[var(--lh-border-default)] text-[var(--lh-text-primary)] font-semibold hover:bg-[var(--lh-bg-secondary)] hover:border-white/25 transition-all duration-300 text-lg"
          >
            <Phone className="h-5 w-5 text-[var(--lh-accent-cyan)]" />
            Call Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
