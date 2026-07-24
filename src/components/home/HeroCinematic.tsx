"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, ChevronDown } from "lucide-react";
import { GlowButton } from "@/components/shared/GlowButton";
import { CONTACT } from "@/lib/constants";

/* ── Animation variants ───────────────────────────────────────────────── */

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2, delayChildren: 0.8 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const fadeIn = {
  hidden: { opacity: 0, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const badgeVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: 2,
    },
  },
};

const TRUST_ITEMS = [
  { label: "Licensed & Insured", value: "100%" },
  { label: "Years Experience", value: "8+" },
  { label: "Satisfaction Rate", value: "100%" },
  { label: "Emergency", value: "24/7" },
];

/**
 * Cinematic hero with full-bleed video background, dark overlay,
 * refined thin typography, and staggered entrance animations.
 */
export function HeroCinematic() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  /* ── Scroll-driven parallax ────────────────────────────────────────── */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -50]);

  /* ── Ensure video playback ─────────────────────────────────────────── */
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const tryPlay = () => {
      vid.play().catch(() => {});
    };

    if (vid.readyState >= 3) {
      setVideoReady(true);
      tryPlay();
    } else {
      vid.addEventListener("canplay", () => {
        setVideoReady(true);
        tryPlay();
      }, { once: true });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#070b14" }}
    >
      {/* ── Video Background ───────────────────────────────────────────── */}
      <motion.div className="absolute inset-0 z-0" style={{ y: videoY }}>
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-[120%] object-cover animate-ken-burns"
          style={{
            opacity: videoReady ? 0.45 : 0,
            transition: "opacity 2s ease-out",
          }}
        >
          <source src="/videos/hero-bg-web.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* ── Overlay Layers ─────────────────────────────────────────────── */}
      {/* Base color grading — dark blue tint */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: "linear-gradient(180deg, rgba(7,11,20,0.65) 0%, rgba(7,11,20,0.4) 50%, rgba(7,11,20,0.85) 85%, rgba(7,11,20,1) 100%)",
        }}
      />

      {/* Brand accent — subtle center glow */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 40%, rgba(0,102,204,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Noise texture for cinematic feel */}
      <div
        className="absolute inset-0 z-[3] pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* ── Content ───────────────────────────────────────────────────── */}
      <motion.div
        className="relative z-10 mx-auto max-w-4xl px-6 md:px-8 py-32 md:py-40 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        {/* Eyebrow */}
        <motion.p
          variants={fadeIn}
          className="text-white/40 text-[11px] md:text-xs font-light uppercase tracking-[0.3em] mb-8"
        >
          Family-Owned &middot; Licensed &amp; Insured &middot; Illinois
        </motion.p>

        {/* H1 — Refined, thinner, smaller */}
        <motion.h1 variants={fadeUp} className="mb-6 md:mb-8">
          <span
            className="block font-sans text-[2.5rem] md:text-[3.5rem] lg:text-[4.25rem] font-extralight leading-[1.1] text-white tracking-[-0.02em]"
          >
            Your Trusted Roofing
          </span>
          <span className="block mt-1 md:mt-2">
            <span className="font-sans text-[2.5rem] md:text-[3.5rem] lg:text-[4.25rem] font-extralight leading-[1.1] text-white tracking-[-0.02em]">
              &amp;{" "}
            </span>
            <span
              className="font-sans text-[2.5rem] md:text-[3.5rem] lg:text-[4.25rem] font-normal leading-[1.1] tracking-[-0.02em] bg-gradient-to-r from-[#60b4ff] via-[#3b8eea] to-[#1E60C4] bg-clip-text text-transparent"
            >
              Siding Experts
            </span>
          </span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          variants={fadeUp}
          className="font-sans text-base md:text-lg text-white/50 font-light max-w-xl mx-auto mb-10 md:mb-12 leading-[1.7]"
        >
          Premium craftsmanship and honest estimates. Real protection for the
          home you love — backed by guarantees you can hold us to.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14 md:mb-16"
        >
          <GlowButton href="/free-estimate" size="lg">
            Get My Free Estimate
          </GlowButton>
          <a
            href={`tel:${CONTACT.phoneRaw}`}
            className="group inline-flex items-center gap-2 h-12 px-7 rounded-full border border-white/15 text-white/80 font-normal text-sm bg-white/[0.04] backdrop-blur-md hover:bg-white/[0.08] hover:border-white/25 hover:text-white transition-all duration-400"
          >
            <Phone className="h-4 w-4 text-[#60b4ff] group-hover:text-[#80c8ff] transition-colors duration-300" />
            {CONTACT.phone}
          </a>
        </motion.div>

        {/* Trust Badges — minimal, glass */}
        <motion.div variants={badgeVariants}>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {TRUST_ITEMS.map((item, i) => (
              <div key={item.label} className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-white/80 text-sm md:text-base font-medium leading-tight">
                    {item.value}
                  </p>
                  <p className="text-white/25 text-[10px] md:text-[11px] uppercase tracking-[0.1em] mt-0.5">
                    {item.label}
                  </p>
                </div>
                {i < TRUST_ITEMS.length - 1 && (
                  <div className="hidden md:block w-px h-6 bg-white/10" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* ── Scroll Indicator ──────────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1.5 }}
      >
        <motion.div
          className="flex flex-col items-center gap-1.5"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-[9px] uppercase tracking-[0.3em] text-white/20 font-light">
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 text-white/15" />
        </motion.div>
      </motion.div>
    </section>
  );
}
