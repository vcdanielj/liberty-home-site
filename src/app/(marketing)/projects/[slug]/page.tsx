import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { GradientText } from "@/components/shared/GradientText";
import { GlowButton } from "@/components/shared/GlowButton";
import { MOCK_PROJECTS } from "@/lib/mock-data";
import { CONTACT } from "@/lib/constants";
import { MapPin, Calendar, Clock, ArrowLeft, Phone, Layers } from "lucide-react";

export async function generateStaticParams() {
  return MOCK_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = MOCK_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — ${project.city}, IL | Liberty Home Construction`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = MOCK_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = MOCK_PROJECTS.filter(
    (p) => p.slug !== slug && p.service === project.service
  ).slice(0, 3);

  return (
    <>
      {/* Hero Image */}
      <section className="relative pt-[var(--lh-header-height)] overflow-hidden">
        <div className="relative aspect-[21/9] md:aspect-[3/1]">
          <Image
            src={project.gallery[0]}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--lh-bg-primary)] via-black/50 to-black/30" />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <div className="mx-auto max-w-[var(--lh-max-width)]">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-[var(--lh-accent-cyan)] transition-colors mb-4"
              >
                <ArrowLeft className="h-4 w-4" />
                All Projects
              </Link>
              <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-3">
                {project.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[var(--lh-accent-cyan)]" />
                  {project.city}, IL
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[var(--lh-accent-cyan)]" />
                  {project.year}
                </span>
                {project.duration && (
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[var(--lh-accent-cyan)]" />
                    {project.duration}
                  </span>
                )}
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--lh-accent-cyan)]/20 text-[var(--lh-accent-cyan)] text-xs font-semibold">
                  {project.service}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-6 lg:px-8">
          <p className="text-[var(--lh-text-secondary)] leading-relaxed text-lg mb-8">
            {project.description}
          </p>

          {project.materials && project.materials.length > 0 && (
            <div className="p-6 rounded-[var(--lh-radius-lg)] bg-[var(--lh-surface-elev)] border border-[var(--lh-border-default)] mb-8">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--lh-text-primary)] mb-3">
                <Layers className="h-4 w-4 text-[var(--lh-accent-cyan)]" />
                Materials Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.materials.map((mat) => (
                  <span
                    key={mat}
                    className="px-3 py-1 rounded-full bg-[var(--lh-bg-secondary)] border border-[var(--lh-border-default)] text-sm text-[var(--lh-text-muted)]"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            <GlowButton href="/free-estimate">
              Start a Similar Project
            </GlowButton>
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[var(--lh-radius-pill)] border border-[var(--lh-border-default)] text-[var(--lh-text-primary)] font-semibold hover:bg-[var(--lh-bg-secondary)] transition-all"
            >
              <Phone className="h-4 w-4 text-[var(--lh-accent-cyan)]" />
              Call Us
            </a>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="py-12 md:py-16 bg-[var(--lh-bg-secondary)]">
          <div className="mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[var(--lh-text-primary)] mb-8 text-center">
              Related Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="group block relative aspect-[4/3] overflow-hidden rounded-[var(--lh-radius-lg)]"
                >
                  <Image
                    src={p.gallery[0]}
                    alt={p.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-sm font-semibold text-white">{p.title}</p>
                    <p className="text-xs text-white/50">{p.city}, IL</p>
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
