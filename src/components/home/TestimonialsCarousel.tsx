"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MOCK_TESTIMONIALS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

/* ── Platform icons ───────────────────────────────────────────────────── */

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function YelpIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#D32323" aria-hidden="true">
      <path d="M12.74 19.15l-1.5-4.63a.63.63 0 01.36-.77l4.56-1.66a.63.63 0 01.82.53l.06 4.89a.63.63 0 01-.72.63l-3.12-.52a.63.63 0 01-.46-.47zm-3.69-4.2l-4.15-2.4a.63.63 0 01-.15-.96l3.32-3.55a.63.63 0 01.99.02l2.33 3.04a.63.63 0 01-.09.86l-1.5 2.91a.63.63 0 01-.75.08zm3.44-8.55L11.22 2a.63.63 0 01.43-.77l3.08-.72a.63.63 0 01.77.53l.55 4.86a.63.63 0 01-.58.71l-2.5.18a.63.63 0 01-.48-.39z" />
    </svg>
  );
}

function BbbIcon({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center font-bold text-[10px] text-white bg-[#005A8C] rounded-sm", className)} style={{ width: "1em", height: "1em", fontSize: "inherit" }}>
      A+
    </div>
  );
}

const PLATFORM_ICONS = {
  google: GoogleIcon,
  yelp: YelpIcon,
  bbb: BbbIcon,
  direct: null,
};

const PLATFORM_LABELS: Record<string, string> = {
  google: "Google",
  yelp: "Yelp",
  bbb: "BBB",
  direct: "Direct",
};

/* ── Star Rating ──────────────────────────────────────────────────────── */

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "h-4 w-4",
            i < rating
              ? "fill-[#FBBF24] text-[#FBBF24]"
              : "fill-[var(--lh-bg-tertiary)] text-[var(--lh-bg-tertiary)]"
          )}
        />
      ))}
    </div>
  );
}

/* ── Testimonial Card ─────────────────────────────────────────────────── */

function TestimonialCard({
  testimonial,
  isActive,
}: {
  testimonial: (typeof MOCK_TESTIMONIALS)[number];
  isActive: boolean;
}) {
  const PlatformIcon = testimonial.platform ? PLATFORM_ICONS[testimonial.platform] : null;

  return (
    <motion.div
      className={cn(
        "relative flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)] p-6 md:p-8",
        "bg-[var(--lh-surface-elev)] rounded-[var(--lh-radius-lg)]",
        "border border-[var(--lh-border-default)]",
        "transition-all duration-500"
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
    >
      {/* Quote icon */}
      <Quote className="absolute top-4 right-4 h-8 w-8 text-[var(--lh-accent-cyan)]/20" />

      <div className="relative z-10 flex flex-col gap-4 h-full">
        {/* Stars */}
        <StarRating rating={testimonial.rating} />

        {/* Text */}
        <p className="text-sm text-[var(--lh-text-secondary)] leading-relaxed flex-1 italic">
          &ldquo;{testimonial.text}&rdquo;
        </p>

        {/* Author */}
        <div className="flex items-center justify-between pt-4 border-t border-[var(--lh-border-default)]">
          <div className="flex items-center gap-3">
            {/* Avatar initials */}
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-[var(--lh-accent-cyan)]/20 to-[var(--lh-accent-blue)]/20 text-[var(--lh-accent-cyan)] text-sm font-bold">
              {testimonial.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--lh-text-primary)]">
                {testimonial.name}
              </p>
              <p className="text-xs text-[var(--lh-text-muted)]">
                {testimonial.city}
              </p>
            </div>
          </div>

          {/* Platform badge */}
          {PlatformIcon && testimonial.platform && (
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-[var(--lh-bg-secondary)] text-xs text-[var(--lh-text-muted)]">
              <PlatformIcon className="h-4 w-4" />
              <span>{PLATFORM_LABELS[testimonial.platform]}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ── Testimonials Carousel ────────────────────────────────────────────── */

const AUTOPLAY_INTERVAL = 6000;

/**
 * Testimonials carousel with autoplay, star ratings, platform badges,
 * and aggregate rating display. Auto-pauses on hover.
 */
export function TestimonialsCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [currentPage, setCurrentPage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Number of cards visible at once
  const getCardsPerPage = useCallback(() => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }, []);

  const [cardsPerPage, setCardsPerPage] = useState(3);

  useEffect(() => {
    setCardsPerPage(getCardsPerPage());
    const handleResize = () => setCardsPerPage(getCardsPerPage());
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, [getCardsPerPage]);

  const totalPages = Math.ceil(MOCK_TESTIMONIALS.length / cardsPerPage);

  // Autoplay
  useEffect(() => {
    if (isPaused || !isInView) return;
    const timer = setInterval(() => {
      setCurrentPage((p) => (p + 1) % totalPages);
    }, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, isInView, totalPages]);

  const visibleTestimonials = MOCK_TESTIMONIALS.slice(
    currentPage * cardsPerPage,
    currentPage * cardsPerPage + cardsPerPage
  );

  const avgRating = (
    MOCK_TESTIMONIALS.reduce((acc, t) => acc + t.rating, 0) /
    MOCK_TESTIMONIALS.length
  ).toFixed(1);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background accent */}
      <div className="absolute top-0 left-[20%] w-[600px] h-[400px] bg-[radial-gradient(ellipse,rgba(0,102,204,0.04)_0%,transparent_65%)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What Homeowners Say"
          title="Real Reviews. Real Results."
          subtitle={`${avgRating} ★ average rating across ${MOCK_TESTIMONIALS.length} reviews on Google, Yelp & BBB.`}
          gradient
        />

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              className="flex gap-6"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
            >
              {visibleTestimonials.map((testimonial) => (
                <TestimonialCard
                  key={testimonial.name}
                  testimonial={testimonial}
                  isActive={true}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={() =>
                  setCurrentPage((p) => (p - 1 + totalPages) % totalPages)
                }
                className="flex items-center justify-center h-10 w-10 rounded-full border border-[var(--lh-border-default)] text-[var(--lh-text-secondary)] hover:bg-[var(--lh-bg-secondary)] hover:border-[var(--lh-accent-cyan)]/30 transition-all"
                aria-label="Previous testimonials"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all duration-300",
                      i === currentPage
                        ? "w-6 bg-[var(--lh-accent-cyan)]"
                        : "bg-[var(--lh-border-default)] hover:bg-[var(--lh-text-disabled)]"
                    )}
                    aria-label={`Go to page ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() =>
                  setCurrentPage((p) => (p + 1) % totalPages)
                }
                className="flex items-center justify-center h-10 w-10 rounded-full border border-[var(--lh-border-default)] text-[var(--lh-text-secondary)] hover:bg-[var(--lh-bg-secondary)] hover:border-[var(--lh-accent-cyan)]/30 transition-all"
                aria-label="Next testimonials"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        {/* Platform badges */}
        <div className="flex items-center justify-center gap-6 mt-10 pt-8 border-t border-[var(--lh-border-subtle)]">
          {(["google", "yelp", "bbb"] as const).map((platform) => {
            const Icon = PLATFORM_ICONS[platform];
            const count = MOCK_TESTIMONIALS.filter(
              (t) => t.platform === platform
            ).length;
            return Icon ? (
              <div
                key={platform}
                className="flex items-center gap-2 text-sm text-[var(--lh-text-muted)]"
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{PLATFORM_LABELS[platform]}</span>
                <span className="text-xs text-[var(--lh-text-disabled)]">
                  ({count})
                </span>
              </div>
            ) : null;
          })}
        </div>
      </div>
    </section>
  );
}
