import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GradientText } from "@/components/shared/GradientText";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { GlowButton } from "@/components/shared/GlowButton";
import { SERVICES, CONTACT } from "@/lib/constants";
import {
  ArrowRight,
  Phone,
  Shield,
  Users,
  Clock,
  Award,
  Star,
  CheckCircle,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Our Services — Roofing, Siding, Gutters & Emergency | Liberty Home Construction",
  description:
    "Liberty Home Construction offers expert roofing, siding, gutter, and 24/7 emergency services across the Chicagoland area. Licensed, insured, family-owned.",
};

const PILLARS = [
  {
    icon: Shield,
    title: "Licensed & Insured",
    description:
      "Full State of Illinois licensing and comprehensive insurance coverage for your protection.",
    stat: "100%",
    statLabel: "Coverage",
  },
  {
    icon: Award,
    title: "Premium Materials",
    description:
      "Top brands: GAF, CertainTeed, Owens Corning. Built to last for decades.",
    stat: "50yr",
    statLabel: "Warranty",
  },
  {
    icon: Users,
    title: "Family-Owned",
    description:
      "Real people, real accountability. We treat your home like ours.",
    stat: "8+",
    statLabel: "Years",
  },
  {
    icon: Clock,
    title: "24/7 Emergency",
    description:
      "Storm damage? Leak? We respond within hours, any time of day or night.",
    stat: "2hr",
    statLabel: "Response",
  },
];

/* Service card image map — real photos from assets */
const SERVICE_IMAGES: Record<string, string> = {
  roofing: "/projects/roofing-real.jpeg",
  siding: "/projects/siding-real.jpeg",
  gutters: "/projects/gutters-real.jpg",
  "emergency-24-7": "/projects/storm-emergency-1.jpg",
};

export default function ServicesPage() {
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
        <div className="absolute bottom-[-60px] right-[10%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(30,144,255,0.06)_0%,transparent_65%)] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8 text-center">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 bg-white/[0.06] backdrop-blur-sm border border-white/[0.08] rounded-full px-4 py-1.5 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-[#60b4ff]" />
            <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-[#60b4ff]">
              What We Do
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-white mb-6 text-balance">
            Total Exterior{" "}
            <span className="bg-gradient-to-r from-[#60b4ff] via-[#0066CC] to-[#1E40AF] bg-clip-text text-transparent">
              Protection.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed mb-10">
            From roof to foundation, we protect every inch of your home with
            expert craftsmanship and premium materials.
          </p>

          {/* Quick stats row */}
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 mb-10">
            {[
              { value: "500+", label: "Projects" },
              { value: "8+", label: "Years" },
              { value: "100%", label: "Satisfaction" },
              { value: "24/7", label: "Emergency" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-[#60b4ff]">
                  {stat.value}
                </p>
                <p className="text-[11px] uppercase tracking-wider text-white/30 mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <GlowButton href="/free-estimate" size="lg">
              Get Free Estimate
            </GlowButton>
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-2 h-[52px] px-7 rounded-[var(--lh-radius-pill)] border border-white/[0.12] text-white font-semibold hover:bg-white/[0.05] transition-all duration-300 text-base"
            >
              <Phone className="h-4.5 w-4.5 text-[#60b4ff]" />
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* ── Services Grid — Photo Cards ──────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title="Expert Solutions for Every Need"
            subtitle="We specialize in four core services, each delivered with the same attention to detail and premium quality."
            gradient
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {SERVICES.map((service, i) => {
              const isEmergency = service.slug === "emergency-24-7";
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className={`group relative overflow-hidden rounded-[var(--lh-radius-xl)] min-h-[340px] sm:min-h-[380px] block transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(0,0,0,0.15),0_0_40px_rgba(0,102,204,0.08)] ${
                    isEmergency ? "sm:col-span-2" : ""
                  }`}
                >
                  {/* Background Image */}
                  <Image
                    src={SERVICE_IMAGES[service.slug] || service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Dark overlay */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-70"
                    style={{
                      background: isEmergency
                        ? "linear-gradient(135deg, rgba(15,23,42,0.75) 0%, rgba(127,29,29,0.5) 50%, rgba(15,23,42,0.85) 100%)"
                        : "linear-gradient(180deg, rgba(15,23,42,0.2) 0%, rgba(15,23,42,0.55) 40%, rgba(15,23,42,0.9) 100%)",
                      opacity: 0.85,
                    }}
                  />

                  {/* Accent glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 80%, rgba(0,102,204,0.12) 0%, transparent 60%)",
                    }}
                  />

                  {/* Number badge */}
                  <span className="absolute top-5 right-5 text-xs font-mono text-white/20 z-10">
                    0{i + 1}
                  </span>

                  {/* Emergency indicator */}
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

                  {/* Content */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-6 md:p-8">
                    <div className="rounded-[var(--lh-radius-lg)] p-5 md:p-6 bg-white/[0.06] backdrop-blur-xl border border-white/[0.08] transition-all duration-500 group-hover:bg-white/[0.10] group-hover:border-white/[0.15]">
                      <div className="flex items-start gap-4">
                        <div
                          className={`flex-shrink-0 flex items-center justify-center h-14 w-14 rounded-[var(--lh-radius-md)] transition-all duration-500 group-hover:scale-110 ${
                            isEmergency
                              ? "bg-red-500/20 text-red-400 group-hover:shadow-[0_0_20px_rgba(239,68,68,0.25)]"
                              : "bg-[rgba(0,102,204,0.15)] text-[#60b4ff] group-hover:shadow-[0_0_20px_rgba(0,102,204,0.25)]"
                          }`}
                        >
                          <ServiceIcon
                            type={
                              service.icon as
                                | "roof"
                                | "siding"
                                | "gutter"
                                | "emergency"
                            }
                            size={30}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-1 transition-colors duration-300 group-hover:text-[#80c8ff]">
                            {service.title}
                          </h2>
                          <p className="text-sm text-white/45 leading-relaxed">
                            {service.shortDescription}
                          </p>
                        </div>
                      </div>

                      {/* CTA slides in */}
                      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/[0.06] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                        <span
                          className={`text-sm font-semibold ${
                            isEmergency ? "text-red-400" : "text-[#60b4ff]"
                          }`}
                        >
                          Explore Service
                        </span>
                        <ArrowRight
                          className={`h-4 w-4 group-hover:translate-x-1 transition-transform duration-300 ${
                            isEmergency ? "text-red-400" : "text-[#60b4ff]"
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Why Liberty — Premium Card Grid ────────────────────────────── */}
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

        {/* Radial glows */}
        <div className="absolute top-[-60px] right-[15%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(0,102,204,0.1)_0%,transparent_60%)] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-14 md:mb-18">
            <div className="inline-flex items-center gap-2 bg-white/[0.06] backdrop-blur-sm border border-white/[0.08] rounded-full px-4 py-1.5 mb-5">
              <Star className="h-3.5 w-3.5 text-[#60b4ff]" />
              <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-[#60b4ff]">
                Why Choose Us
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
              The Liberty Difference
            </h2>
            <p className="text-white/40 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              What sets us apart from every other contractor in the Chicagoland
              area.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLARS.map((pillar, i) => (
              <div
                key={pillar.title}
                className="group relative p-6 md:p-7 rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/[0.06] transition-all duration-500 hover:bg-white/[0.07] hover:border-white/[0.12] hover:shadow-[0_8px_40px_rgba(0,102,204,0.08)]"
              >
                {/* Step number */}
                <span className="absolute top-4 right-4 text-[11px] font-mono text-white/15">
                  0{i + 1}
                </span>

                {/* Icon container */}
                <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-[rgba(0,102,204,0.15)] to-[rgba(0,212,255,0.08)] border border-white/[0.06] mb-5 transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_24px_rgba(0,102,204,0.15)]">
                  <pillar.icon className="h-6 w-6 text-[#60b4ff]" />
                </div>

                {/* Stat */}
                <div className="mb-3">
                  <span className="text-2xl font-bold text-[#60b4ff]">
                    {pillar.stat}
                  </span>
                  <span className="text-xs text-white/30 uppercase tracking-wider ml-1.5">
                    {pillar.statLabel}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-white mb-2 transition-colors duration-300 group-hover:text-[#80c8ff]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-white/35 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Trust badges row */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {[
              "GAF Certified",
              "CertainTeed Partner",
              "BBB A+ Rating",
              "5-Star Google Reviews",
            ].map((badge) => (
              <div key={badge} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400/60" />
                <span className="text-xs text-white/30 uppercase tracking-wider font-medium">
                  {badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-[var(--lh-bg-secondary)] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,204,0.04)_0%,transparent_60%)]" />
        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--lh-text-primary)] mb-5 text-balance">
            Not sure which service you need?
          </h2>
          <p className="text-[var(--lh-text-secondary)] text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            No problem — we&apos;ll inspect your property for free and recommend
            exactly what you need. No pressure, no obligation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <GlowButton href="/free-estimate" size="lg">
              Get Free Inspection
            </GlowButton>
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-2 h-14 px-8 rounded-[var(--lh-radius-pill)] border border-[var(--lh-border-default)] text-[var(--lh-text-primary)] font-semibold hover:bg-[var(--lh-bg-secondary)] transition-all duration-300 text-lg"
            >
              <Phone className="h-5 w-5 text-[var(--lh-accent-cyan)]" />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
