import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MOCK_BLOG_POSTS } from "@/lib/mock-data";
import { GlowButton } from "@/components/shared/GlowButton";
import {
  Calendar,
  Clock,
  ArrowLeft,
  User,
  ArrowRight,
  BookOpen,
} from "lucide-react";

export async function generateStaticParams() {
  return MOCK_BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = MOCK_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.title} | Liberty Home Construction Blog`,
    description: post.excerpt,
  };
}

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

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = MOCK_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = MOCK_BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative pt-[var(--lh-header-height)] overflow-hidden">
        <div className="relative aspect-[21/9] md:aspect-[3/1] min-h-[350px]">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          {/* Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,22,40,0.5) 0%, rgba(10,22,40,0.7) 50%, rgba(10,22,40,0.95) 100%)",
            }}
          />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <div className="mx-auto max-w-3xl">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-[#60b4ff] transition-colors mb-5"
              >
                <ArrowLeft className="h-4 w-4" />
                All Articles
              </Link>
              <div className="flex items-center gap-3 mb-3">
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold ${
                    CATEGORY_COLORS[post.category] ||
                    "bg-[var(--lh-accent-cyan)]/90 text-black"
                  }`}
                >
                  {CATEGORY_LABELS[post.category] || post.category}
                </span>
              </div>
              <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-5 text-balance leading-[1.1]">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-white/50">
                <span className="flex items-center gap-1.5">
                  <User className="h-4 w-4 text-[#60b4ff]" />
                  {post.author.name}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#60b4ff]" />
                  {formatDate(post.publishedAt)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#60b4ff]" />
                  {post.readingTime} min read
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Article Body ──────────────────────────────────────────────── */}
      <section className="py-14 md:py-20">
        <article className="mx-auto max-w-3xl px-4 md:px-6 lg:px-8">
          <p className="text-lg text-[var(--lh-text-secondary)] leading-relaxed mb-6">
            {post.excerpt}
          </p>
          <div className="prose prose-lg max-w-none text-[var(--lh-text-muted)]">
            <p>
              This article is a preview. Full content will be available once the
              CMS integration is complete. Stay tuned for detailed, expert advice
              on {post.tags.join(", ")}.
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-10 pt-6 border-t border-[var(--lh-border-default)]">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-full bg-[var(--lh-bg-secondary)] border border-[var(--lh-border-default)] text-xs text-[var(--lh-text-muted)] hover:border-[var(--lh-accent-cyan)]/20 hover:text-[var(--lh-accent-cyan)] transition-all duration-300"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 relative p-8 md:p-10 rounded-[var(--lh-radius-xl)] overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, #0a1628 0%, #0d1f3c 40%, #0f172a 100%)",
              }}
            />
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <div className="absolute top-[-30px] right-[-30px] w-[200px] h-[200px] bg-[radial-gradient(circle,rgba(0,102,204,0.15)_0%,transparent_60%)] pointer-events-none" />

            <div className="relative z-10 text-center">
              <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-3">
                Need help with your roof?
              </h3>
              <p className="text-sm text-white/40 mb-6 max-w-md mx-auto">
                Get a free inspection and estimate — no obligation, no pressure.
              </p>
              <GlowButton href="/free-estimate">Get Free Estimate</GlowButton>
            </div>
          </div>
        </article>
      </section>

      {/* ── Related ───────────────────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="py-14 md:py-20 bg-[var(--lh-bg-secondary)]">
          <div className="mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-display font-bold text-[var(--lh-text-primary)]">
                More Articles
              </h2>
              <Link
                href="/blog"
                className="flex items-center gap-1.5 text-sm text-[var(--lh-accent-cyan)] font-medium hover:gap-2.5 transition-all"
              >
                View All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group block rounded-[var(--lh-radius-xl)] overflow-hidden bg-[var(--lh-surface-elev)] border border-[var(--lh-border-default)] hover:border-[var(--lh-accent-cyan)]/20 hover:-translate-y-1 hover:shadow-[var(--lh-shadow-lg)] transition-all duration-500"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={p.coverImage}
                      alt={p.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="50vw"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-sm font-display font-semibold text-[var(--lh-text-primary)] group-hover:text-[var(--lh-accent-cyan)] transition-colors line-clamp-2">
                      {p.title}
                    </p>
                    <p className="text-xs text-[var(--lh-text-disabled)] mt-2 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {p.readingTime} min read
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
