"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Award, FileCheck, HeartHandshake } from "lucide-react";
import { cn } from "@/lib/utils";

const GUARANTEES = [
  {
    icon: Shield,
    title: "Licensed & Insured",
    description: "Fully licensed in the State of Illinois. Comprehensive liability and workers' comp insurance on every project.",
    detail: "IL License #104-019475",
  },
  {
    icon: Award,
    title: "Premium Materials",
    description: "We partner with top manufacturers — GAF, CertainTeed, Owens Corning — for materials that outlast and outperform.",
    detail: "Manufacturer warranties included",
  },
  {
    icon: FileCheck,
    title: "Written Warranty",
    description: "Every project comes with a written workmanship warranty. Materials carry their own manufacturer warranty on top.",
    detail: "Up to 50 years on materials",
  },
  {
    icon: HeartHandshake,
    title: "Satisfaction Guarantee",
    description: "We're not done until you're 100% satisfied. Final walkthrough with you before we call it complete.",
    detail: "100% satisfaction or we make it right",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/**
 * Guarantees & certifications block with 4 cards.
 * Showcases license, materials, warranty, and satisfaction guarantee.
 */
export function GuaranteesBadges() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 bg-[var(--lh-bg-secondary)] relative overflow-hidden"
    >
      {/* Gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--lh-accent-cyan)]/15 to-transparent" />

      <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-[var(--lh-accent-cyan)] text-xs md:text-sm font-semibold uppercase tracking-[0.15em] mb-3">
            Our Promise
          </p>
          <h2 className="font-display text-[length:var(--lh-text-3xl)] md:text-[length:var(--lh-text-4xl)] font-bold text-[var(--lh-text-primary)] mb-4">
            Guarantees You Can Count On
          </h2>
          <p className="text-[var(--lh-text-secondary)] max-w-xl mx-auto">
            Every Liberty project is backed by real guarantees — not just promises.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {GUARANTEES.map((item) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              className={cn(
                "group relative p-6 rounded-[var(--lh-radius-lg)]",
                "bg-[var(--lh-bg-tertiary)] border border-[var(--lh-border-subtle)]",
                "hover:border-[var(--lh-accent-cyan)]/20 hover:-translate-y-1",
                "transition-all duration-500"
              )}
            >
              {/* Icon */}
              <div className="flex items-center justify-center h-12 w-12 rounded-[var(--lh-radius-md)] bg-[var(--lh-accent-cyan)]/[0.06] text-[var(--lh-accent-cyan)] mb-4 group-hover:bg-[var(--lh-accent-cyan)]/[0.10] group-hover:scale-110 transition-all duration-500">
                <item.icon className="h-6 w-6" />
              </div>

              <h3 className="text-base font-semibold text-[var(--lh-text-primary)] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--lh-text-muted)] leading-relaxed mb-3">
                {item.description}
              </p>
              <p className="text-xs font-medium text-[var(--lh-accent-cyan)]/70">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
