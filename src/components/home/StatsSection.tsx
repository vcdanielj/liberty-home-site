"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Home, Award, Clock, Users } from "lucide-react";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { cn } from "@/lib/utils";

const STATS = [
  {
    icon: Home,
    value: 500,
    suffix: "+",
    label: "Homes Protected",
    description: "Roofs, siding & gutters completed",
  },
  {
    icon: Award,
    value: 8,
    suffix: "+",
    label: "Years of Excellence",
    description: "Family-owned since 2017",
  },
  {
    icon: Clock,
    value: 24,
    suffix: "/7",
    label: "Emergency Service",
    description: "Always ready when you need us",
  },
  {
    icon: Users,
    value: 100,
    suffix: "%",
    label: "Satisfaction Rate",
    description: "Based on verified reviews",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const statVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/**
 * Full-bleed stats section with a cinematic photo background,
 * dark overlay, frosted glass card, and animated counters.
 * Creates visual contrast between surrounding light sections.
 */
export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 overflow-hidden"
    >
      {/* ── Photo Background ──────────────────────────────────────── */}
      <Image
        src="/projects/roof-replacement-real.jpeg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        aria-hidden="true"
      />

      {/* ── Dark Overlay ──────────────────────────────────────────── */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,11,20,0.92) 0%, rgba(7,11,20,0.85) 50%, rgba(7,11,20,0.92) 100%)",
        }}
      />

      {/* ── Accent glow ──────────────────────────────────────────── */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(0,102,204,0.08) 0%, transparent 70%)",
        }}
      />

      {/* ── Top/bottom accent lines ──────────────────────────────── */}
      <div className="absolute top-0 left-0 right-0 h-px z-[3] bg-gradient-to-r from-transparent via-[rgba(0,102,204,0.3)] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px z-[3] bg-gradient-to-r from-transparent via-[rgba(0,102,204,0.3)] to-transparent" />

      {/* ── Content ──────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
        {/* Section Label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-white/30 mb-10 md:mb-14"
        >
          Why Homeowners Trust Us
        </motion.p>

        {/* Stats Grid — frosted glass container */}
        <motion.div
          className={cn(
            "rounded-[var(--lh-radius-xl)] p-6 md:p-10",
            "bg-white/[0.04] backdrop-blur-xl border border-white/[0.06]",
            "shadow-[0_16px_64px_rgba(0,0,0,0.3)]"
          )}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={statVariants}
                className="text-center group relative"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-[var(--lh-radius-lg)] bg-[rgba(0,102,204,0.12)] text-[#60b4ff] mb-5 transition-all duration-500 group-hover:bg-[rgba(0,102,204,0.20)] group-hover:scale-110 group-hover:shadow-[0_0_24px_rgba(0,102,204,0.2)]">
                  <stat.icon className="h-7 w-7" />
                </div>

                {/* Number */}
                <div className="flex items-baseline justify-center gap-0.5">
                  <span className="font-display text-3xl md:text-4xl font-bold text-white">
                    <AnimatedCounter end={stat.value} />
                  </span>
                  <span className="font-display text-xl md:text-2xl font-bold text-[#60b4ff]">
                    {stat.suffix}
                  </span>
                </div>

                {/* Label */}
                <p className="text-sm font-semibold text-white/80 mt-2">
                  {stat.label}
                </p>
                <p className="text-xs text-white/35 mt-1">
                  {stat.description}
                </p>

                {/* Divider between stats (hidden on last + mobile) */}
                {i < STATS.length - 1 && (
                  <div className="hidden lg:block absolute right-0 top-[20%] bottom-[20%] w-px bg-gradient-to-b from-transparent via-white/[0.08] to-transparent" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
