import type { Metadata } from "next";
import Image from "next/image";
import { GlowButton } from "@/components/shared/GlowButton";
import { CONTACT, BUSINESS, SERVICE_AREAS } from "@/lib/constants";
import {
  MapPin,
  Phone,
  Heart,
  Shield,
  Lightbulb,
  Users,
  Sparkles,
  Star,
  CheckCircle,
  Clock,
  Award,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "About Us — Family-Owned. Community-Driven. | Liberty Home Construction",
  description:
    "Learn about Liberty Home Construction — a family-owned roofing and siding company serving the Chicagoland area for 8+ years. Meet our team and learn our values.",
};

const VALUES = [
  {
    icon: Heart,
    title: "Family First",
    description:
      "We're a family business. We treat your home — and your family — like our own. No shortcuts, no compromises.",
    stat: "100%",
    statLabel: "Heart",
  },
  {
    icon: Shield,
    title: "Integrity Always",
    description:
      "Honest pricing, transparent communication, and work we stand behind. If we wouldn't put it on our own home, we won't put it on yours.",
    stat: "Zero",
    statLabel: "Hidden Fees",
  },
  {
    icon: Lightbulb,
    title: "Expert Craft",
    description:
      "8+ years of hands-on experience. Continuous training on the latest materials and techniques. Premium results, every time.",
    stat: "8+",
    statLabel: "Years",
  },
  {
    icon: Users,
    title: "Community Roots",
    description:
      "We live where we work. Our reputation is our livelihood, and every project builds on the trust of our neighbors.",
    stat: "500+",
    statLabel: "Homes",
  },
];

const MILESTONES = [
  {
    year: "2017",
    title: "Founded",
    description:
      "Liberty Home Construction begins as a family dream in the Chicagoland area.",
    icon: Star,
  },
  {
    year: "2019",
    title: "100th Project",
    description:
      "Reached our first major milestone — 100 homes protected.",
    icon: Award,
  },
  {
    year: "2021",
    title: "Emergency Team",
    description:
      "Launched our 24/7 emergency response program for storm damage.",
    icon: Clock,
  },
  {
    year: "2023",
    title: "500+ Homes",
    description:
      "Half a thousand homes protected and counting across Illinois.",
    icon: CheckCircle,
  },
  {
    year: "2025",
    title: "Growing Strong",
    description:
      "Expanded our team and service area while staying true to our family values.",
    icon: Users,
  },
];

export default function AboutPage() {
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
        <div className="absolute top-[-80px] left-[20%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,102,204,0.12)_0%,transparent_60%)] pointer-events-none" />
        <div className="absolute bottom-[-60px] right-[15%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(30,144,255,0.06)_0%,transparent_65%)] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            {/* Mascot */}
            <div className="flex-shrink-0 relative order-1 lg:order-none">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse,rgba(0,102,204,0.2)_0%,transparent_60%)] scale-150 pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse,rgba(0,212,255,0.08)_0%,transparent_50%)] scale-[2] pointer-events-none" />
              <Image
                src="/mascot/eagle-hero.png"
                alt="Eddie the Eagle — Liberty Home mascot"
                width={320}
                height={384}
                className="relative h-56 md:h-72 w-auto drop-shadow-[0_0_60px_rgba(0,102,204,0.35)] animate-float"
              />
            </div>

            {/* Hero text */}
            <div className="flex-1 text-center lg:text-left order-2 lg:order-none">
              <div className="inline-flex items-center gap-2 bg-white/[0.06] backdrop-blur-sm border border-white/[0.08] rounded-full px-4 py-1.5 mb-5">
                <Sparkles className="h-3.5 w-3.5 text-[#60b4ff]" />
                <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-[#60b4ff]">
                  Our Story
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-[1.1] text-balance">
                Family-Owned.{" "}
                <span className="bg-gradient-to-r from-[#60b4ff] via-[#0066CC] to-[#1E40AF] bg-clip-text text-transparent">
                  Community-Driven.
                </span>
              </h1>

              <p className="text-white/50 text-base md:text-lg max-w-xl leading-relaxed mb-8 mx-auto lg:mx-0">
                Liberty Home Construction started with a simple belief: every
                homeowner deserves honest work, fair pricing, and a contractor
                they can trust. Eight years later, that belief hasn&apos;t
                changed.
              </p>

              {/* Quick stats row */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 justify-center lg:justify-start">
                {[
                  { value: "500+", label: "Projects" },
                  { value: "8+", label: "Years" },
                  { value: "100%", label: "Satisfaction" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-xl md:text-2xl font-bold text-[#60b4ff]">
                      {stat.value}
                    </p>
                    <p className="text-[11px] uppercase tracking-wider text-white/30 mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Story ─────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-[var(--lh-bg-secondary)]">
        <div className="mx-auto max-w-3xl px-4 md:px-6 lg:px-8">
          <div className="relative">
            {/* Decorative quote */}
            <span className="absolute -top-6 -left-4 text-8xl font-display text-[var(--lh-accent-cyan)]/[0.06] select-none leading-none">
              &ldquo;
            </span>

            <div className="space-y-6">
              <p className="text-[var(--lh-text-secondary)] leading-relaxed text-base md:text-lg">
                We didn&apos;t start with a big budget or a corporate
                headquarters. We started with a truck, our tools, and a
                commitment to doing things right. What we lacked in size, we
                made up for in dedication — showing up early, staying late, and
                never cutting corners.
              </p>
              <p className="text-[var(--lh-text-secondary)] leading-relaxed text-base md:text-lg">
                Over the years, we&apos;ve grown from a two-person crew to a
                team of skilled professionals — but we&apos;ve never lost the
                family touch that started it all. Every project still gets the
                same personal attention, the same premium materials, and the
                same guarantee: if you&apos;re not satisfied, we&apos;re not
                done.
              </p>
              <p className="text-[var(--lh-text-secondary)] leading-relaxed text-base md:text-lg">
                Today, with 500+ homes protected across the Chicagoland area,
                we&apos;re proud to be the contractor families recommend to
                their neighbors. That&apos;s the highest compliment we can
                receive — and the standard we work to maintain every single day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Timeline — Dark Section ────────────────────────────────────── */}
      <section
        className="py-20 md:py-28 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0a1628 0%, #0d1f3c 40%, #0f172a 70%, #0b1120 100%)",
        }}
      >
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-[-60px] right-[15%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(0,102,204,0.1)_0%,transparent_60%)] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
          <div className="text-center mb-14 md:mb-18">
            <div className="inline-flex items-center gap-2 bg-white/[0.06] backdrop-blur-sm border border-white/[0.08] rounded-full px-4 py-1.5 mb-5">
              <Clock className="h-3.5 w-3.5 text-[#60b4ff]" />
              <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-[#60b4ff]">
                Our Journey
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white text-balance">
              8 Years of Excellence
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#60b4ff]/40 via-[#0066CC]/20 to-transparent" />

            <div className="space-y-8">
              {MILESTONES.map((milestone, i) => (
                <div
                  key={milestone.year}
                  className={`relative flex items-start gap-6 md:gap-10 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-white/[0.06] backdrop-blur-sm border border-white/[0.1] shadow-[0_0_20px_rgba(0,102,204,0.15)]">
                      <milestone.icon className="h-5 w-5 text-[#60b4ff]" />
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`ml-20 md:ml-0 md:w-[calc(50%-3rem)] ${
                      i % 2 === 0
                        ? "md:text-right md:pr-8"
                        : "md:text-left md:pl-8"
                    }`}
                  >
                    <div className="p-5 rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/[0.06] transition-all duration-300 hover:bg-white/[0.06] hover:border-white/[0.1]">
                      <span className="text-sm font-mono text-[#60b4ff] font-bold">
                        {milestone.year}
                      </span>
                      <h3 className="text-lg font-semibold text-white mt-1">
                        {milestone.title}
                      </h3>
                      <p className="text-sm text-white/40 mt-1 leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
          <div className="text-center mb-14 md:mb-18">
            <div className="inline-flex items-center gap-2 bg-[var(--lh-accent-cyan)]/[0.06] border border-[var(--lh-accent-cyan)]/10 rounded-full px-4 py-1.5 mb-5">
              <Heart className="h-3.5 w-3.5 text-[var(--lh-accent-cyan)]" />
              <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-[var(--lh-accent-cyan)]">
                What Drives Us
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--lh-text-primary)] text-balance">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {VALUES.map((value, i) => (
              <div
                key={value.title}
                className="group relative p-6 md:p-7 rounded-[var(--lh-radius-xl)] bg-[var(--lh-surface-elev)] border border-[var(--lh-border-default)] hover:border-[var(--lh-accent-cyan)]/20 hover:-translate-y-1 hover:shadow-[var(--lh-shadow-lg)] transition-all duration-500"
              >
                <span className="absolute top-4 right-4 text-[11px] font-mono text-[var(--lh-text-disabled)]">
                  0{i + 1}
                </span>

                <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-[var(--lh-accent-cyan)]/[0.06] border border-[var(--lh-border-subtle)] text-[var(--lh-accent-cyan)] mb-5 group-hover:scale-110 group-hover:shadow-[0_0_24px_rgba(0,102,204,0.1)] transition-all duration-500">
                  <value.icon className="h-6 w-6" />
                </div>

                <div className="mb-3">
                  <span className="text-2xl font-bold text-[var(--lh-accent-cyan)]">
                    {value.stat}
                  </span>
                  <span className="text-xs text-[var(--lh-text-disabled)] uppercase tracking-wider ml-1.5">
                    {value.statLabel}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-[var(--lh-text-primary)] mb-2 group-hover:text-[var(--lh-accent-cyan)] transition-colors">
                  {value.title}
                </h3>
                <p className="text-sm text-[var(--lh-text-muted)] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Service Area ──────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-[var(--lh-bg-secondary)]">
        <div className="mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-[var(--lh-accent-cyan)]/[0.06] border border-[var(--lh-accent-cyan)]/10 rounded-full px-4 py-1.5 mb-5">
            <MapPin className="h-3.5 w-3.5 text-[var(--lh-accent-cyan)]" />
            <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-[var(--lh-accent-cyan)]">
              Where We Work
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--lh-text-primary)] mb-4 text-balance">
            Serving the Chicagoland Area
          </h2>
          <p className="text-[var(--lh-text-secondary)] text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            We proudly serve homeowners across the greater Chicago suburbs and
            surrounding communities.
          </p>

          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {SERVICE_AREAS.map((area) => (
              <div
                key={area}
                className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--lh-surface-elev)] border border-[var(--lh-border-default)] text-sm text-[var(--lh-text-secondary)] hover:border-[var(--lh-accent-cyan)]/20 hover:text-[var(--lh-accent-cyan)] transition-all duration-300"
              >
                <MapPin className="h-3.5 w-3.5 text-[var(--lh-accent-cyan)]" />
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,204,0.04)_0%,transparent_60%)]" />
        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--lh-text-primary)] mb-5 text-balance">
            Let&apos;s protect your home together.
          </h2>
          <p className="text-[var(--lh-text-secondary)] text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Ready to experience the Liberty difference? We&apos;d love to hear
            from you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <GlowButton href="/free-estimate" size="lg">
              Get Free Estimate
            </GlowButton>
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-2 h-14 px-8 rounded-[var(--lh-radius-pill)] border border-[var(--lh-border-default)] text-[var(--lh-text-primary)] font-semibold hover:bg-[var(--lh-bg-secondary)] transition-all duration-300 text-lg"
            >
              <Phone className="h-5 w-5 text-[var(--lh-accent-cyan)]" />
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
