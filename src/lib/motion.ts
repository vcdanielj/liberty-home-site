import type { Variants, Transition } from "framer-motion";

/* ==========================================================================
   Liberty Home Construction — Motion Configuration
   Shared Framer Motion variants and transition presets
   ========================================================================== */

// ── Transition Presets ────────────────────────────────────────────────────

export const transitionPresets = {
  fast: { duration: 0.15, ease: [0.16, 1, 0.3, 1] as const } satisfies Transition,
  normal: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const } satisfies Transition,
  slow: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } satisfies Transition,
  spring: { type: "spring", stiffness: 300, damping: 24 } satisfies Transition,
  springBouncy: { type: "spring", stiffness: 400, damping: 17 } satisfies Transition,
} as const;

// ── Variants ──────────────────────────────────────────────────────────────

/** Fade in from below — for sections entering viewport */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/** Fade in from above */
export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/** Simple fade */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/** Scale up from slightly smaller */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] as const },
  },
};

/** Slide from left */
export const slideFromLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/** Slide from right */
export const slideFromRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/** Stagger container — wrap children that use individual variants */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

/** Stagger container with faster pace */
export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

/** Card hover effect — lift + glow */
export const cardHover: Variants = {
  rest: {
    scale: 1,
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5)",
  },
  hover: {
    scale: 1.02,
    boxShadow:
      "0 16px 48px rgba(0, 0, 0, 0.6), 0 0 32px rgba(0, 212, 255, 0.15)",
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const },
  },
};

// ── Viewport Settings ─────────────────────────────────────────────────────

/** Default whileInView settings — animate once, with some margin */
export const viewportOnce = {
  once: true,
  margin: "-80px",
} as const;
