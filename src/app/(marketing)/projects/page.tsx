import type { Metadata } from "next";
import { GradientText } from "@/components/shared/GradientText";
import { GlowButton } from "@/components/shared/GlowButton";
import { ProjectGalleryGrid } from "@/components/projects/ProjectGalleryGrid";

export const metadata: Metadata = {
  title: "Our Projects — Real Homes, Real Transformations | Liberty Home Construction",
  description:
    "Browse our portfolio of roofing, siding, and gutter projects across the Chicagoland area. Real photos, real results.",
};

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-[calc(var(--lh-header-height)+3rem)] pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[var(--lh-bg-secondary)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(0,102,204,0.04)_0%,transparent_60%)]" />

        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8 text-center">
          <p className="text-[var(--lh-text-muted)] text-xs md:text-sm font-semibold uppercase tracking-[0.2em] mb-6">
            Our Portfolio
          </p>
          <h1 className="font-display text-[length:var(--lh-text-4xl)] md:text-[length:var(--lh-text-hero)] font-bold leading-[1.05] text-[var(--lh-text-primary)] mb-6">
            Real Homes.{" "}
            <GradientText>Real Transformations.</GradientText>
          </h1>
          <p className="text-[length:var(--lh-text-lg)] text-[var(--lh-text-secondary)] max-w-2xl mx-auto leading-relaxed">
            Every project tells a story of quality craftsmanship and satisfied homeowners.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[var(--lh-max-width-wide)] px-4 md:px-6 lg:px-8">
          <ProjectGalleryGrid />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-[var(--lh-bg-secondary)] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,204,0.04)_0%,transparent_60%)]" />
        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8 text-center">
          <h2 className="font-display text-[length:var(--lh-text-3xl)] font-bold text-[var(--lh-text-primary)] mb-5">
            Start your project
          </h2>
          <p className="text-[var(--lh-text-secondary)] max-w-xl mx-auto mb-10">
            Your home could be our next showcase. Get a free estimate today.
          </p>
          <GlowButton href="/free-estimate" size="lg">
            Get Free Estimate
          </GlowButton>
        </div>
      </section>
    </>
  );
}
