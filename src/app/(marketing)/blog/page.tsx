import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GlowButton } from "@/components/shared/GlowButton";
import { MOCK_BLOG_POSTS } from "@/lib/mock-data";
import { Calendar, Clock, ArrowRight, Sparkles, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog — Expert Roofing & Home Tips | Liberty Home Construction",
  description:
    "Expert insights on roofing, siding, gutters, and home maintenance from the Liberty Home Construction team.",
};

const CATEGORY_LABELS: Record<string, string> = {
  maintenance: "Maintenance",
  materials: "Materials",
  "storm-damage": "Storm Damage",
  tips: "Tips & Tricks",
  news: "Company News",
};

const CATEGORY_COLORS: Record<string, string> = {
  maintenance: "bg-emerald-500/90 text-black",
  materials: "bg-amber-500/90 text-black",
  "storm-damage": "bg-red-500/90 text-white",
  tips: "bg-[var(--lh-accent-cyan)]/90 text-black",
  news: "bg-purple-500/90 text-white",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function BlogPage() {
  const [featured, ...rest] = MOCK_BLOG_POSTS;

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative pt-[calc(var(--lh-header-height)+2rem)] pb-20 md:pb-28 overflow-hidden">
        {/* Dark hero background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #0a1628 0%, #0d1f3c 40%, #0f172a 70%, #0b1120 100%)",
          }}
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Radial glows */}
        <div className="absolute top-[-80px] left-[35%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,102,204,0.12)_0%,transparent_60%)] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8 text-center">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 bg-white/[0.06] backdrop-blur-sm border border-white/[0.08] rounded-full px-4 py-1.5 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-[#60b4ff]" />
            <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-[#60b4ff]">
              From Our Blog
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-white mb-6 text-balance">
            Expert Insights{" "}
            <span className="bg-gradient-to-r from-[#60b4ff] via-[#0066CC] to-[#1E40AF] bg-clip-text text-transparent">
              & Tips
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
            Practical advice for homeowners on roofing, siding, storm
            preparation, and home maintenance.
          </p>
        </div>
      </section>

      {/* ── Featured Post ─────────────────────────────────────────────── */}
      {featured && (
        <section className="py-10 md:py-16">
          <div className="mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
            <Link
              href={`/blog/${featured.slug}`}
              className="group block rounded-[var(--lh-radius-xl)] overflow-hidden bg-[var(--lh-surface-elev)] border border-[var(--lh-border-default)] hover:border-[var(--lh-accent-cyan)]/20 hover:shadow-[var(--lh-shadow-lg)] transition-all duration-500"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[380px] overflow-hidden">
                  <Image
                    src={featured.coverImage}
                    alt={featured.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="50vw"
                  />
                  {/* Featured tag */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-md rounded-full px-3 py-1.5">
                    <BookOpen className="h-3 w-3 text-[#60b4ff]" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-white/80">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="flex flex-col justify-center p-7 md:p-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold ${
                        CATEGORY_COLORS[featured.category] ||
                        "bg-[var(--lh-accent-cyan)]/90 text-black"
                      }`}
                    >
                      {CATEGORY_LABELS[featured.category] || featured.category}
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-[var(--lh-text-primary)] mb-3 group-hover:text-[var(--lh-accent-cyan)] transition-colors text-balance">
                    {featured.title}
                  </h2>
                  <p className="text-[var(--lh-text-muted)] leading-relaxed mb-6 line-clamp-3">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-[var(--lh-text-disabled)]">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(featured.publishedAt)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {featured.readingTime} min read
                    </span>
                  </div>

                  {/* CTA */}
                  <div className="flex items-center gap-2 mt-6 pt-4 border-t border-[var(--lh-border-subtle)]">
                    <span className="text-sm font-semibold text-[var(--lh-accent-cyan)]">
                      Read Article
                    </span>
                    <ArrowRight className="h-4 w-4 text-[var(--lh-accent-cyan)] group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* ── Article Grid ──────────────────────────────────────────────── */}
      {rest.length > 0 && (
        <section className="py-10 md:py-16 pb-20 md:pb-28">
          <div className="mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
            {/* Section header */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-display font-bold text-[var(--lh-text-primary)]">
                All Articles
              </h2>
              <span className="text-xs text-[var(--lh-text-disabled)]">
                {MOCK_BLOG_POSTS.length} articles
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post, i) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group block rounded-[var(--lh-radius-xl)] overflow-hidden bg-[var(--lh-surface-elev)] border border-[var(--lh-border-default)] hover:border-[var(--lh-accent-cyan)]/20 hover:-translate-y-1 hover:shadow-[var(--lh-shadow-lg)] transition-all duration-500"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="33vw"
                    />
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute top-3 left-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold ${
                          CATEGORY_COLORS[post.category] ||
                          "bg-[var(--lh-accent-cyan)]/90 text-black"
                        }`}
                      >
                        {CATEGORY_LABELS[post.category] || post.category}
                      </span>
                    </div>
                    {/* Number badge */}
                    <span className="absolute top-3 right-3 text-xs font-mono text-white/20">
                      0{i + 2}
                    </span>
                  </div>
                  <div className="p-5 md:p-6">
                    <h3 className="text-base font-display font-semibold text-[var(--lh-text-primary)] mb-2 group-hover:text-[var(--lh-accent-cyan)] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[var(--lh-text-muted)] line-clamp-2 mb-4 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-[var(--lh-text-disabled)]">
                      <span>{formatDate(post.publishedAt)}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readingTime} min
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Newsletter CTA ────────────────────────────────────────────── */}
      <section
        className="py-20 md:py-28 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0a1628 0%, #0d1f3c 40%, #0f172a 70%, #0b1120 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-[-60px] left-[30%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(0,102,204,0.1)_0%,transparent_60%)] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-2xl px-4 md:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4 text-balance">
            Need expert help with your home?
          </h2>
          <p className="text-white/40 text-base md:text-lg mb-8 leading-relaxed">
            Skip the research — get a free inspection and honest
            recommendations from our team.
          </p>
          <GlowButton href="/free-estimate" size="lg">
            Get Free Estimate
          </GlowButton>
        </div>
      </section>
    </>
  );
}
