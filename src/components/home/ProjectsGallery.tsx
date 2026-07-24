"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MOCK_PROJECTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/* ─── Grid layout pattern (6 cards, 0 gaps) ────────────────────────
 *  Row 1:  [ ─────── card 0 ─────── ] [ card 1 ]        (2 cols + 1 col)
 *  Row 2:  [ card 2 ] [ card 3 ] [ card 4 ]              (1+1+1)
 *  Row 3:  [ card 5 ] [ ─────── card 6 (CTA) ────── ]    (1 col + 2 cols)
 *
 *  Since we only have 6 project cards (indices 0-5), we mirror the span:
 *  - card 0 → col-span-2  (left-heavy)
 *  - card 5 → col-span-2  (right-heavy, starting at col 2)
 *  - cards 1-4 → 1 col each
 *
 *  BUT to avoid an empty cell in row 3 col 1, we insert a "View All" card
 *  in position 5 (1 col), and make the actual last project span 2 cols.
 *  ──────────────────────────────────────────────────────────────────── */

/**
 * Featured projects gallery with hover overlay showing title, city, year.
 * Uses a 6-card + CTA bento grid with zero empty spaces.
 */
export function ProjectsGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 bg-[var(--lh-bg-secondary)] relative overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[var(--lh-max-width-wide)] px-4 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Work"
          title="Featured Projects"
          subtitle="Real homes, real transformations. Browse our latest work across the Chicagoland area."
          gradient
        />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 auto-rows-[280px] md:auto-rows-[320px]"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {MOCK_PROJECTS.map((project, i) => (
            <motion.div
              key={project.slug}
              variants={cardVariants}
              className={cn(
                "group relative overflow-hidden rounded-[var(--lh-radius-lg)]",
                /* Row 1: first card spans 2 cols */
                i === 0 && "lg:col-span-2",
                /* Row 3: last card spans 2 cols from the right */
                i === MOCK_PROJECTS.length - 1 && "lg:col-span-2"
              )}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="block relative w-full h-full"
              >
                {/* Image — fills the entire card height */}
                <Image
                  src={project.gallery[0]}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                {/* Default overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Service badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[var(--lh-accent-deep)]/40 backdrop-blur-md border border-[var(--lh-border-default)] text-[10px] uppercase tracking-wider font-semibold text-[var(--lh-accent-cyan)]">
                  {project.service}
                </div>

                {/* Content (always visible at bottom) */}
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                  <h3 className="text-lg font-display font-semibold text-white mb-1 group-hover:text-[var(--lh-accent-cyan)] transition-colors duration-300">
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-3 text-xs text-white/60">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {project.city}, IL
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {project.year}
                    </span>
                  </div>

                  {/* Expanded content on hover */}
                  <div className="overflow-hidden max-h-0 group-hover:max-h-24 transition-all duration-500 ease-out">
                    <p className="text-xs text-white/50 leading-relaxed mt-3 line-clamp-2">
                      {project.description}
                    </p>
                    {project.duration && (
                      <p className="text-[10px] text-[var(--lh-accent-cyan)]/70 mt-2 font-medium">
                        Duration: {project.duration}
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}

          {/* ── Row 3, Col 3: CTA tile fills the remaining cell ── */}
          <motion.div
            variants={cardVariants}
            className="relative overflow-hidden rounded-[var(--lh-radius-lg)] lg:row-start-3 lg:col-start-3 flex flex-col items-center justify-center text-center gap-4 bg-gradient-to-br from-[var(--lh-accent-deep)] to-[#0a1628] border border-[var(--lh-border-default)]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(96,180,255,0.08),transparent_70%)]" />
            <div className="relative z-10 px-6">
              <p className="text-3xl font-display font-bold text-white mb-1">
                500<span className="text-[var(--lh-accent-cyan)]">+</span>
              </p>
              <p className="text-xs text-white/50 uppercase tracking-wider mb-4">
                Projects completed
              </p>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 h-10 px-5 text-sm font-semibold rounded-[var(--lh-radius-md)] bg-[var(--lh-accent-cyan)]/10 border border-[var(--lh-accent-cyan)]/30 text-[var(--lh-accent-cyan)] hover:bg-[var(--lh-accent-cyan)]/20 hover:border-[var(--lh-accent-cyan)]/60 transition-all duration-300 group"
              >
                View all
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* View All CTA */}
        <motion.div
          className="text-center mt-10 md:mt-12"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.5,
            delay: 0.6,
            ease: [0.16, 1, 0.3, 1] as const,
          }}
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 h-11 px-6 text-base font-semibold rounded-[var(--lh-radius-md)] border border-[var(--lh-accent-cyan)]/30 text-[var(--lh-accent-cyan)] hover:bg-[var(--lh-accent-cyan)]/10 hover:border-[var(--lh-accent-cyan)]/60 transition-all duration-300 group"
          >
            View all projects
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
