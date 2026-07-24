"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MOCK_BLOG_POSTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const CATEGORY_LABELS: Record<string, string> = {
  maintenance: "Maintenance",
  materials: "Materials",
  "storm-damage": "Storm Damage",
  tips: "Tips & Tricks",
  news: "Company News",
};

/**
 * Blog preview section showing the 3 latest posts.
 * Features cover image, category badge, reading time, and date.
 */
export function BlogPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <section ref={sectionRef} className="py-20 md:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 right-[10%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(30,144,255,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="From Our Blog"
          title="Expert Insights & Tips"
          subtitle="Stay informed with the latest roofing, siding, and home maintenance advice from the Liberty Home team."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {MOCK_BLOG_POSTS.map((post, i) => (
            <motion.article key={post.slug} variants={cardVariants}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block h-full rounded-[var(--lh-radius-lg)] overflow-hidden bg-[var(--lh-surface-elev)] border border-[var(--lh-border-default)] hover:border-[var(--lh-accent-cyan)]/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--lh-shadow-lg)]"
              >
                {/* Cover image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                  {/* Category badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[var(--lh-accent-cyan)]/90 text-[10px] uppercase tracking-wider font-bold text-black">
                    {CATEGORY_LABELS[post.category] || post.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 md:p-6 flex flex-col gap-3">
                  <h3 className="text-base font-display font-semibold text-[var(--lh-text-primary)] leading-snug group-hover:text-[var(--lh-accent-cyan)] transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-sm text-[var(--lh-text-muted)] leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-[var(--lh-text-disabled)] mt-auto pt-3 border-t border-[var(--lh-border-subtle)]">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(post.publishedAt)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readingTime} min read
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          className="text-center mt-10 md:mt-12"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 h-11 px-6 text-base font-semibold rounded-[var(--lh-radius-md)] border border-[var(--lh-accent-cyan)]/30 text-[var(--lh-accent-cyan)] hover:bg-[var(--lh-accent-cyan)]/10 hover:border-[var(--lh-accent-cyan)]/60 transition-all duration-300 group"
          >
            Read more articles
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
