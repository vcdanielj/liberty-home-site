"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

/* ── Animation Variants ───────────────────────────────────────────────── */

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/* ── Bento position config ────────────────────────────────────────────── */

/**
 * Desktop bento layout (CSS Grid areas):
 * ┌────────────────────┬───────────┐
 * │   ROOFING (tall)   │  SIDING   │
 * │                    ├───────────┤
 * │                    │  GUTTERS  │
 * ├────────────────────┴───────────┤
 * │       EMERGENCY 24/7           │
 * └────────────────────────────────┘
 */
const BENTO_AREAS = [
  "lg:col-span-7 lg:row-span-2",   // Roofing — large hero card
  "lg:col-span-5 lg:row-span-1",   // Siding
  "lg:col-span-5 lg:row-span-1",   // Gutters
  "lg:col-span-12 lg:row-span-1",  // Emergency — full-width banner
];

const BENTO_MIN_HEIGHTS = [
  "lg:min-h-[420px]", // Roofing
  "lg:min-h-[200px]", // Siding
  "lg:min-h-[200px]", // Gutters
  "lg:min-h-[220px]", // Emergency
];

/* ── Service Card ─────────────────────────────────────────────────────── */

function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES)[number];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  const isEmergency = service.slug === "emergency-24-7";

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      className="h-full"
    >
      <Link
        href={`/services/${service.slug}`}
        className="block h-full group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          className={cn(
            "relative h-full min-h-[280px] sm:min-h-[300px] rounded-[var(--lh-radius-lg)] overflow-hidden",
            "transition-all duration-600 ease-out",
            "hover:-translate-y-1",
            "hover:shadow-[0_25px_60px_rgba(0,0,0,0.25),0_0_40px_rgba(0,102,204,0.1)]"
          )}
        >
          {/* ── Photo Background ───────────────────────────────────── */}
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 40vw"
            className={cn(
              "object-cover transition-transform duration-700 ease-out",
              isHovered ? "scale-105" : "scale-100"
            )}
          />

          {/* ── Dark Gradient Overlay ──────────────────────────────── */}
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-500",
              isHovered ? "opacity-75" : "opacity-85"
            )}
            style={{
              background: isEmergency
                ? "linear-gradient(135deg, rgba(15,23,42,0.75) 0%, rgba(127,29,29,0.6) 50%, rgba(15,23,42,0.85) 100%)"
                : "linear-gradient(180deg, rgba(15,23,42,0.3) 0%, rgba(15,23,42,0.55) 40%, rgba(15,23,42,0.88) 100%)",
            }}
          />

          {/* ── Accent Glow on Hover ──────────────────────────────── */}
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-500",
              isHovered ? "opacity-100" : "opacity-0"
            )}
            style={{
              background:
                "radial-gradient(circle at 50% 80%, rgba(0,102,204,0.15) 0%, transparent 60%)",
            }}
          />

          {/* ── Number Badge ──────────────────────────────────────── */}
          <span className="absolute top-5 right-5 text-xs font-mono text-white/25 z-10">
            0{index + 1}
          </span>

          {/* ── Content — Glass Info Strip ─────────────────────────── */}
          <div className="absolute inset-x-0 bottom-0 z-10 p-5 md:p-7">
            <div
              className={cn(
                "rounded-[var(--lh-radius-md)] p-4 md:p-5",
                "bg-white/[0.07] backdrop-blur-xl border border-white/[0.08]",
                "transition-all duration-500",
                isHovered &&
                  "bg-white/[0.10] border-white/[0.15] shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
              )}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div
                  className={cn(
                    "flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-[var(--lh-radius-md)]",
                    isEmergency
                      ? "bg-red-500/20 text-red-400"
                      : "bg-[rgba(0,102,204,0.15)] text-[#60b4ff]",
                    "transition-all duration-500",
                    "group-hover:scale-110",
                    isEmergency
                      ? "group-hover:shadow-[0_0_20px_rgba(239,68,68,0.25)]"
                      : "group-hover:shadow-[0_0_20px_rgba(0,102,204,0.25)]"
                  )}
                >
                  <ServiceIcon
                    type={
                      service.icon as
                        | "roof"
                        | "siding"
                        | "gutter"
                        | "emergency"
                    }
                    animated={isInView}
                    size={28}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  {/* Title */}
                  <h3
                    className={cn(
                      "text-lg md:text-xl font-display font-semibold text-white",
                      "transition-colors duration-300",
                      isEmergency
                        ? "group-hover:text-red-300"
                        : "group-hover:text-[#80c8ff]"
                    )}
                  >
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-1 text-sm text-white/50 leading-relaxed line-clamp-2">
                    {service.shortDescription}
                  </p>
                </div>
              </div>

              {/* CTA — Slides in on hover */}
              <div
                className={cn(
                  "flex items-center gap-2 mt-3 pt-3 border-t border-white/[0.06]",
                  "transition-all duration-500",
                  isHovered
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-2"
                )}
              >
                <span
                  className={cn(
                    "text-sm font-semibold",
                    isEmergency ? "text-red-400" : "text-[#60b4ff]"
                  )}
                >
                  Explore Service
                </span>
                <ArrowRight
                  className={cn(
                    "h-4 w-4 transition-transform duration-300",
                    isEmergency ? "text-red-400" : "text-[#60b4ff]",
                    "group-hover:translate-x-1"
                  )}
                />
              </div>
            </div>
          </div>

          {/* ── Emergency: Animated pulse ring ────────────────────── */}
          {isEmergency && (
            <div className="absolute top-5 left-5 z-10 flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-red-300">
                Always Available
              </span>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

/* ── ServicesGrid ─────────────────────────────────────────────────────── */

/**
 * Bento-style services grid with real project photos as card backgrounds,
 * dark gradient overlays, glass-effect info strips, and staggered entry.
 * On mobile: horizontal scroll-snap carousel.
 */
export function ServicesGrid() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={containerRef}
      className="py-20 md:py-28 bg-[var(--lh-bg-secondary)] relative overflow-hidden"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title="Total Exterior Protection"
          subtitle="From roof to gutter, we've got every inch of your home covered with premium materials and expert craftsmanship."
          gradient
        />

        {/* ── Bento Grid ─────────────────────────────────────────── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className={cn(
            /* Mobile: horizontal scroll-snap */
            "flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4",
            "scrollbar-hide",
            /* Tablet: 2-column grid */
            "sm:grid sm:grid-cols-2 sm:overflow-visible sm:mx-0 sm:px-0 sm:pb-0",
            /* Desktop: 12-column bento grid */
            "lg:grid-cols-12 lg:gap-5"
          )}
        >
          {SERVICES.map((service, i) => (
            <div
              key={service.slug}
              className={cn(
                /* Mobile carousel card sizing */
                "flex-shrink-0 w-[82vw] snap-center",
                "sm:w-auto sm:flex-shrink-[initial]",
                /* Bento grid placement */
                BENTO_AREAS[i],
                BENTO_MIN_HEIGHTS[i]
              )}
            >
              <ServiceCard service={service} index={i} />
            </div>
          ))}
        </motion.div>

        {/* Mobile scroll indicator dots */}
        <div className="flex justify-center gap-2 mt-4 sm:hidden">
          {SERVICES.map((service) => (
            <div
              key={service.slug}
              className="w-1.5 h-1.5 rounded-full bg-[var(--lh-text-disabled)]/30"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
