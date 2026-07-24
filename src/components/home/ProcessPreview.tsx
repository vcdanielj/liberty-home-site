"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, MessageSquare, FileSearch, Hammer } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    step: "01",
    title: "Contact",
    description:
      "Free consultation, on your schedule. Tell us about your project and we'll take it from there.",
    icon: MessageSquare,
    accent: "from-[#00D4FF] to-[#1E90FF]",
  },
  {
    step: "02",
    title: "Estimate",
    description:
      "Detailed, transparent quote — no surprises. We inspect, measure, and present clear pricing.",
    icon: FileSearch,
    accent: "from-[#1E90FF] to-[#0066CC]",
  },
  {
    step: "03",
    title: "Execution",
    description:
      "On time, premium materials, guaranteed work. Your home is in expert hands.",
    icon: Hammer,
    accent: "from-[#0066CC] to-[#004499]",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const stepVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const lineVariants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.4 },
  },
};

/**
 * Animated 3-step process preview with connecting gradient lines,
 * staggered entrance, and Framer Motion driven animations.
 */
export function ProcessPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section ref={sectionRef} className="py-20 md:py-28 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse,rgba(0,102,204,0.04)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How We Work"
          title="Three Steps. Zero Surprises."
          subtitle="Our proven process keeps you informed and in control at every stage."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 lg:gap-8 max-w-4xl mx-auto relative"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Connecting lines (desktop only) */}
          <div className="hidden md:block absolute top-[38px] left-[calc(16.67%+28px)] right-[calc(16.67%+28px)] h-[2px] z-0">
            <motion.div
              className="h-full bg-gradient-to-r from-[var(--lh-accent-cyan)]/30 via-[var(--lh-accent-blue)]/30 to-[var(--lh-accent-deep)]/30 origin-left"
              variants={lineVariants}
            />
          </div>

          {STEPS.map((item, i) => (
            <motion.div
              key={item.step}
              variants={stepVariants}
              className="relative text-center group"
            >
              {/* Step circle */}
              <div className="relative inline-flex items-center justify-center mb-6">
                {/* Glow ring */}
                <div
                  className={cn(
                    "absolute inset-0 rounded-full bg-gradient-to-br opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-lg scale-150",
                    item.accent
                  )}
                />
                <div
                  className={cn(
                    "relative flex items-center justify-center h-[76px] w-[76px] rounded-full",
                    "border-2 border-[var(--lh-accent-cyan)]/20 group-hover:border-[var(--lh-accent-cyan)]/50",
                    "bg-[var(--lh-bg-tertiary)]",
                    "transition-all duration-500"
                  )}
                >
                  <item.icon className="h-7 w-7 text-[var(--lh-accent-cyan)] transition-transform duration-500 group-hover:scale-110" />
                  {/* Step number badge */}
                  <span className="absolute -top-1 -right-1 flex items-center justify-center h-6 w-6 rounded-full bg-gradient-to-br from-[var(--lh-accent-cyan)] to-[var(--lh-accent-blue)] text-[10px] font-bold text-black">
                    {item.step}
                  </span>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-display font-semibold text-[var(--lh-text-primary)] mb-3 group-hover:text-[var(--lh-accent-cyan)] transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--lh-text-muted)] leading-relaxed max-w-[280px] mx-auto">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12 md:mt-14"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <Link
            href="/process"
            className="inline-flex items-center gap-2 h-11 px-6 text-base font-semibold rounded-[var(--lh-radius-md)] border border-[var(--lh-accent-cyan)]/30 text-[var(--lh-accent-cyan)] hover:bg-[var(--lh-accent-cyan)]/10 hover:border-[var(--lh-accent-cyan)]/60 transition-all duration-300 group"
          >
            See how we work
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
