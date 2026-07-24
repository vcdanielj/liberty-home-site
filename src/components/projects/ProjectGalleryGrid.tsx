"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { MapPin, Calendar, ArrowRight, Filter } from "lucide-react";
import { MOCK_PROJECTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Roofing", "Siding", "Gutters", "Emergency 24/7"];

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
};

/**
 * Filterable project gallery grid with animated cards.
 */
export function ProjectGalleryGrid() {
  const [activeFilter, setActiveFilter] = useState("All");
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeFilter === "All"
      ? MOCK_PROJECTS
      : MOCK_PROJECTS.filter((p) => p.service === activeFilter);

  return (
    <div>
      {/* Filter pills */}
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
              activeFilter === filter
                ? "bg-[var(--lh-accent-cyan)] text-black"
                : "bg-[var(--lh-bg-secondary)] text-[var(--lh-text-muted)] border border-[var(--lh-border-default)] hover:bg-[var(--lh-bg-tertiary)] hover:text-[var(--lh-text-primary)]"
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.slug}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              layout
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group block relative overflow-hidden rounded-[var(--lh-radius-lg)] aspect-[4/3]"
              >
                <Image
                  src={project.gallery[0]}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 bg-[var(--lh-accent-deep)]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[var(--lh-accent-deep)]/50 backdrop-blur-md border border-[var(--lh-border-default)] text-[10px] uppercase tracking-wider font-semibold text-[var(--lh-accent-cyan)]">
                  {project.service}
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-lg font-display font-semibold text-white mb-1 group-hover:text-[var(--lh-accent-cyan)] transition-colors">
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
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-[var(--lh-text-muted)] py-16">
          No projects found for this category.
        </p>
      )}
    </div>
  );
}
