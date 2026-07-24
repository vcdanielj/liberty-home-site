"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { GlowButton } from "@/components/shared/GlowButton";
import { REFERRAL_AMOUNT } from "@/lib/constants";
import {
  Users,
  FileSignature,
  DollarSign,
  Gift,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const STEPS = [
  {
    icon: Users,
    title: "Tell a Friend",
    desc: "Share Liberty Home with someone who needs roofing, siding, or gutters.",
  },
  {
    icon: FileSignature,
    title: "They Sign",
    desc: "When your referral signs a contract with us, you're locked in.",
  },
  {
    icon: DollarSign,
    title: "Get Paid",
    desc: `You pocket $${REFERRAL_AMOUNT} cash. No limits on how many you refer.`,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/**
 * Referral program teaser — premium dark section with animated steps,
 * hero dollar amount, mascot, and conversion-focused layout.
 */
export function ReferralTeaser() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0a1628 0%, #0d1f3c 40%, #0f172a 70%, #0b1120 100%)",
      }}
    >
      {/* ── Animated Background Mesh ─────────────────────────────── */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial accent glows */}
      <div className="absolute top-[-100px] right-[-100px] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(0,102,204,0.12)_0%,transparent_65%)] pointer-events-none" />
      <div className="absolute bottom-[-80px] left-[-80px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(30,144,255,0.08)_0%,transparent_65%)] pointer-events-none" />
      <div className="absolute top-[40%] left-[50%] w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(0,212,255,0.06)_0%,transparent_70%)] pointer-events-none -translate-x-1/2" />

      {/* Floating dollar particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-white/[0.03] pointer-events-none select-none"
          style={{
            top: `${15 + i * 18}%`,
            left: `${8 + i * 20}%`,
            fontSize: `${28 + i * 12}px`,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 8, -8, 0],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.8,
          }}
        >
          $
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
        {/* ── Top: Mascot + Hero Content ──────────────────────────── */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 mb-16 md:mb-20">
          {/* Mascot */}
          <motion.div
            className="flex-shrink-0 relative order-1 lg:order-none"
            initial={{ opacity: 0, x: -50, scale: 0.9 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {/* Double glow layers behind mascot */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse,rgba(0,102,204,0.2)_0%,transparent_60%)] scale-150 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse,rgba(0,212,255,0.08)_0%,transparent_50%)] scale-[2] pointer-events-none" />
            <Image
              src="/mascot/eagle-hero.png"
              alt="Eddie the Eagle — Liberty Home mascot"
              width={320}
              height={384}
              className="relative h-56 md:h-80 w-auto drop-shadow-[0_0_60px_rgba(0,102,204,0.35)] animate-float"
            />

            {/* Floating badge */}
            <motion.div
              className="absolute -right-2 top-4 md:-right-4 md:top-8"
              initial={{ opacity: 0, scale: 0, rotate: -20 }}
              animate={
                isInView
                  ? { opacity: 1, scale: 1, rotate: 0 }
                  : {}
              }
              transition={{
                duration: 0.5,
                delay: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="flex items-center gap-1.5 bg-emerald-500/20 backdrop-blur-md border border-emerald-400/30 rounded-full px-3.5 py-1.5 shadow-[0_4px_20px_rgba(16,185,129,0.2)]">
                <Gift className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-wide">
                  Cash Reward
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Text Content */}
          <motion.div
            className="flex-1 text-center lg:text-left order-2 lg:order-none"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 bg-white/[0.06] backdrop-blur-sm border border-white/[0.08] rounded-full px-4 py-1.5 mb-5">
              <Sparkles className="h-3.5 w-3.5 text-[#60b4ff]" />
              <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-[#60b4ff]">
                Referral Program
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-[1.15] text-balance">
              Know someone who needs a new roof?
            </h2>

            {/* Giant dollar amount */}
            <div className="flex items-baseline gap-3 justify-center lg:justify-start mb-5">
              <span className="text-xs md:text-sm font-semibold text-white/40 uppercase tracking-wider">
                Earn
              </span>
              <motion.span
                className="font-display text-5xl sm:text-6xl md:text-7xl font-black bg-gradient-to-r from-emerald-400 via-[#60b4ff] to-[#0066CC] bg-clip-text text-transparent"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                ${REFERRAL_AMOUNT}
              </motion.span>
              <span className="text-xs md:text-sm font-semibold text-white/40 uppercase tracking-wider">
                Cash
              </span>
            </div>

            <p className="text-white/50 mb-8 max-w-xl text-base md:text-lg leading-relaxed mx-auto lg:mx-0">
              Refer a friend, neighbor, or family member. When they sign a
              contract, you pocket{" "}
              <span className="text-white font-semibold">${REFERRAL_AMOUNT} cash</span>.
              No limits on how many people you refer. No catch.
            </p>

            {/* CTA Row */}
            <motion.div
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <GlowButton href="/referrals" size="lg">
                Start Referring
              </GlowButton>
              <span className="text-white/30 text-sm hidden sm:inline">
                •
              </span>
              <span className="text-white/40 text-sm">
                Unlimited referrals · Paid on signing
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* ── How It Works Steps ──────────────────────────────────── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6"
        >
          {STEPS.map((step, i) => (
            <motion.div key={step.title} variants={itemVariants}>
              <div className="group relative h-full rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/[0.06] p-6 md:p-8 transition-all duration-500 hover:bg-white/[0.07] hover:border-white/[0.12] hover:shadow-[0_8px_40px_rgba(0,102,204,0.08)]">
                {/* Step Number */}
                <span className="absolute top-4 right-4 text-[11px] font-mono text-white/15">
                  0{i + 1}
                </span>

                {/* Icon */}
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-[rgba(0,102,204,0.15)] to-[rgba(0,212,255,0.08)] border border-white/[0.06] mb-5 transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_24px_rgba(0,102,204,0.15)]">
                  <step.icon className="h-5 w-5 text-[#60b4ff]" />
                </div>

                {/* Content */}
                <h3 className="font-display text-lg font-semibold text-white mb-2 transition-colors duration-300 group-hover:text-[#80c8ff]">
                  {step.title}
                </h3>
                <p className="text-sm text-white/40 leading-relaxed">
                  {step.desc}
                </p>

                {/* Arrow connector (not on last) */}
                {i < STEPS.length - 1 && (
                  <div className="hidden sm:flex absolute -right-3 md:-right-4 top-1/2 -translate-y-1/2 z-20">
                    <div className="flex items-center justify-center h-7 w-7 rounded-full bg-[#0f172a] border border-white/[0.08]">
                      <ArrowRight className="h-3.5 w-3.5 text-[#60b4ff]/60" />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Bottom Social Proof Strip ───────────────────────────── */}
        <motion.div
          className="mt-10 md:mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          {[
            { label: "Referrals paid out", value: "50+" },
            { label: "Per referral", value: `$${REFERRAL_AMOUNT}` },
            { label: "No limits", value: "∞" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-2.5 text-white/30"
            >
              <span className="text-lg md:text-xl font-bold text-[#60b4ff]/60">
                {stat.value}
              </span>
              <span className="text-xs uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
