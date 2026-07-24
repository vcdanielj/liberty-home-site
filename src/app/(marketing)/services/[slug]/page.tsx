import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { GradientText } from "@/components/shared/GradientText";
import { GlowButton } from "@/components/shared/GlowButton";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { SERVICES, CONTACT } from "@/lib/constants";
import {
  Phone,
  ArrowRight,
  Check,
  ArrowLeft,
  Sparkles,
  Star,
  Shield,
  Clock,
  CheckCircle,
} from "lucide-react";

/* ── Service subtypes data ────────────────────────────────────────────── */

const SERVICE_SUBTYPES: Record<
  string,
  { title: string; bullets: string[]; image?: string }[]
> = {
  roofing: [
    {
      title: "Asphalt Shingles",
      bullets: [
        "Most popular choice",
        "Architectural & 3-tab options",
        "25-50 year warranty",
      ],
      image: "/projects/asfalt-shingle.jpg",
    },
    {
      title: "Metal Roofing",
      bullets: [
        "Standing seam & corrugated",
        "50+ year lifespan",
        "Energy efficient",
      ],
      image: "/projects/metal-roof-real.jpg",
    },
    {
      title: "TPO Flat Roof",
      bullets: [
        "Commercial & residential",
        "UV-resistant membrane",
        "Low maintenance",
      ],
      image: "/projects/tpo-roofing.jpg",
    },
  ],
  siding: [
    {
      title: "Vinyl Siding",
      bullets: [
        "Low maintenance",
        "Wide color selection",
        "Insulated options",
      ],
      image: "/projects/vinyl-siding.jpg",
    },
    {
      title: "Wood Siding",
      bullets: [
        "Cedar shake & clapboard",
        "Natural aesthetic",
        "Stain & paint options",
      ],
      image: "/projects/wood-siding-real.jpg",
    },
  ],
  gutters: [
    {
      title: "Seamless Gutters",
      bullets: [
        "Custom-fabricated on-site",
        "No leaky seams",
        "Multiple colors",
      ],
      image: "/projects/gutters-real.jpg",
    },
    {
      title: "Gutter Guards",
      bullets: [
        "LeafGuard & micro-mesh",
        "Eliminate clogs",
        "Lifetime warranty",
      ],
    },
    {
      title: "Gutter Repair",
      bullets: [
        "Resealing & realignment",
        "Downspout repair",
        "Fascia board repair",
      ],
    },
  ],
  "emergency-24-7": [
    {
      title: "Storm Damage",
      bullets: [
        "Emergency tarping",
        "Insurance documentation",
        "Full roof repair",
      ],
      image: "/projects/storm-emergency-1.jpg",
    },
    {
      title: "Active Leaks",
      bullets: ["24/7 response", "Interior protection", "Permanent fix"],
    },
    {
      title: "Wind Damage",
      bullets: [
        "Missing shingles",
        "Flashing repair",
        "Structural assessment",
      ],
    },
  ],
};

const SERVICE_BENEFITS: Record<string, string[]> = {
  roofing: [
    "Protect your family from the elements",
    "Increase home value by up to 70% ROI",
    "Reduce energy bills with proper ventilation",
    "Peace of mind with manufacturer warranty",
    "Expert installation by certified crews",
    "Free inspection and transparent pricing",
  ],
  siding: [
    "Transform your home's curb appeal overnight",
    "Eliminate painting and maintenance costs",
    "Improve insulation and energy efficiency",
    "Increase property value significantly",
    "Wide variety of styles and colors",
    "Weather-resistant protection year-round",
  ],
  gutters: [
    "Prevent foundation damage from water runoff",
    "Eliminate basement flooding risks",
    "Protect landscaping and driveways",
    "Reduce ice dam formation in winter",
    "Custom-fit seamless installation",
    "Low-maintenance gutter guard options",
  ],
  "emergency-24-7": [
    "2-hour average response time",
    "Insurance claim assistance included",
    "Temporary protection until full repair",
    "No extra charge for after-hours calls",
    "Documented damage for insurance",
    "Full restoration guaranteed",
  ],
};

/* Service hero images — real project photos */
const SERVICE_HERO_IMAGES: Record<string, string> = {
  roofing: "/projects/roofing-real.jpeg",
  siding: "/projects/siding-real.jpeg",
  gutters: "/projects/gutters-real.jpg",
  "emergency-24-7": "/projects/storm-emergency-1.jpg",
};

/* ── Static params for SSG ────────────────────────────────────────────── */

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

/* ── Metadata ─────────────────────────────────────────────────────────── */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} Services — Liberty Home Construction`,
    description: service.shortDescription,
  };
}

/* ── Page ─────────────────────────────────────────────────────────────── */

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const subtypes = SERVICE_SUBTYPES[slug] || [];
  const benefits = SERVICE_BENEFITS[slug] || [];
  const heroImage = SERVICE_HERO_IMAGES[slug] || service.image;
  const isEmergency = slug === "emergency-24-7";

  return (
    <>
      {/* ── Hero with Photo Background ─────────────────────────────── */}
      <section className="relative pt-[calc(var(--lh-header-height)+1rem)] pb-20 md:pb-28 min-h-[500px] md:min-h-[600px] flex items-end overflow-hidden">
        {/* Background image */}
        <Image
          src={heroImage}
          alt={service.title}
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />

        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: isEmergency
              ? "linear-gradient(180deg, rgba(15,23,42,0.6) 0%, rgba(127,29,29,0.3) 30%, rgba(15,23,42,0.92) 100%)"
              : "linear-gradient(180deg, rgba(15,23,42,0.5) 0%, rgba(15,23,42,0.7) 50%, rgba(15,23,42,0.95) 100%)",
          }}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 w-full mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
          {/* Back link */}
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-[#60b4ff] transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>

          <div className="flex flex-col md:flex-row items-start md:items-end gap-6 md:gap-10">
            {/* Icon */}
            <div
              className={`flex items-center justify-center h-20 w-20 md:h-24 md:w-24 rounded-2xl backdrop-blur-md border transition-all ${
                isEmergency
                  ? "bg-red-500/15 border-red-400/20 text-red-400"
                  : "bg-white/[0.08] border-white/[0.1] text-[#60b4ff]"
              }`}
            >
              <ServiceIcon
                type={
                  service.icon as "roof" | "siding" | "gutter" | "emergency"
                }
                size={44}
              />
            </div>

            <div className="flex-1">
              {/* Emergency badge */}
              {isEmergency && (
                <div className="flex items-center gap-2 mb-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-red-300">
                    24/7 · Always Available
                  </span>
                </div>
              )}

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3 leading-[1.1]">
                {service.title}
              </h1>
              <p className="text-base md:text-lg text-white/50 max-w-xl leading-relaxed mb-6">
                {service.shortDescription}
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <GlowButton href="/free-estimate" size="lg">
                  Get Free Estimate
                </GlowButton>
                <a
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors text-base font-medium"
                >
                  <Phone className="h-4 w-4 text-[#60b4ff]" />
                  {CONTACT.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Service Types — Photo Cards ────────────────────────────── */}
      {subtypes.length > 0 && (
        <section className="py-20 md:py-28 bg-[var(--lh-bg-secondary)]">
          <div className="mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
            <div className="text-center mb-14 md:mb-18">
              <div className="inline-flex items-center gap-2 bg-[var(--lh-accent-cyan)]/[0.06] border border-[var(--lh-accent-cyan)]/10 rounded-full px-4 py-1.5 mb-5">
                <Sparkles className="h-3.5 w-3.5 text-[var(--lh-accent-cyan)]" />
                <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-[var(--lh-accent-cyan)]">
                  Options
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--lh-text-primary)] text-balance">
                <GradientText>{service.title} Solutions</GradientText>
              </h2>
              <p className="mt-4 text-[var(--lh-text-secondary)] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                We offer multiple options to fit your home, budget, and
                aesthetic preferences.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {subtypes.map((subtype, i) => (
                <div
                  key={subtype.title}
                  className="group relative overflow-hidden rounded-[var(--lh-radius-xl)] bg-[var(--lh-surface-elev)] border border-[var(--lh-border-default)] hover:border-[var(--lh-accent-cyan)]/25 hover:-translate-y-1 hover:shadow-[var(--lh-shadow-lg)] transition-all duration-500"
                >
                  {/* Photo if available */}
                  {subtype.image && (
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={subtype.image}
                        alt={subtype.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/80" />
                    </div>
                  )}

                  <div className="p-6 md:p-7">
                    {/* Step number */}
                    <span className="text-[11px] font-mono text-[var(--lh-text-disabled)] mb-3 block">
                      0{i + 1}
                    </span>

                    <h3 className="text-lg font-display font-semibold text-[var(--lh-text-primary)] mb-4 group-hover:text-[var(--lh-accent-cyan)] transition-colors">
                      {subtype.title}
                    </h3>
                    <ul className="space-y-2.5">
                      {subtype.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-[var(--lh-text-muted)]"
                        >
                          <Check className="h-4 w-4 text-[var(--lh-accent-cyan)] mt-0.5 flex-shrink-0" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Benefits — Dark Section ───────────────────────────────── */}
      {benefits.length > 0 && (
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
          <div className="absolute top-[-60px] left-[30%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(0,102,204,0.1)_0%,transparent_60%)] pointer-events-none" />

          <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
            <div className="text-center mb-14 md:mb-18">
              <div className="inline-flex items-center gap-2 bg-white/[0.06] backdrop-blur-sm border border-white/[0.08] rounded-full px-4 py-1.5 mb-5">
                <Star className="h-3.5 w-3.5 text-[#60b4ff]" />
                <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-[#60b4ff]">
                  Why {service.title}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white text-balance">
                Benefits for Your Home
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {benefits.map((benefit, i) => (
                <div
                  key={benefit}
                  className="group flex items-start gap-4 p-5 rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/[0.06] transition-all duration-300 hover:bg-white/[0.06] hover:border-white/[0.1]"
                >
                  <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-[rgba(0,102,204,0.15)] to-[rgba(0,212,255,0.08)] border border-white/[0.06] flex-shrink-0 transition-all duration-500 group-hover:scale-110">
                    <CheckCircle className="h-5 w-5 text-[#60b4ff]" />
                  </div>
                  <p className="text-sm text-white/50 leading-relaxed pt-2">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {[
                { icon: Shield, text: "Licensed & Insured" },
                { icon: Clock, text: "On-time guarantee" },
                { icon: Star, text: "5-star rated" },
              ].map((badge) => (
                <div
                  key={badge.text}
                  className="flex items-center gap-2 text-white/25"
                >
                  <badge.icon className="h-4 w-4 text-emerald-400/50" />
                  <span className="text-xs uppercase tracking-wider font-medium">
                    {badge.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Process Link ──────────────────────────────────────────── */}
      <section className="py-14 md:py-16 bg-[var(--lh-bg-secondary)]">
        <div className="mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 p-8 rounded-[var(--lh-radius-xl)] bg-[var(--lh-surface-elev)] border border-[var(--lh-border-default)] shadow-[var(--lh-shadow-sm)]">
            <p className="text-[var(--lh-text-secondary)] text-center sm:text-left">
              Want to know exactly how a{" "}
              {service.title.toLowerCase()} project works?
            </p>
            <Link
              href="/process"
              className="inline-flex items-center gap-2 text-[var(--lh-accent-cyan)] font-semibold hover:gap-3 transition-all whitespace-nowrap"
            >
              See our 3-step process
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,204,0.04)_0%,transparent_60%)]" />
        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--lh-text-primary)] mb-5 text-balance">
            Ready to get started?
          </h2>
          <p className="text-[var(--lh-text-secondary)] text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Get a free, no-obligation estimate for your{" "}
            {service.title.toLowerCase()} project. We&apos;ll inspect, measure,
            and present honest pricing.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <GlowButton href="/free-estimate" size="lg">
              Get Free Estimate
            </GlowButton>
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-2 h-14 px-8 rounded-[var(--lh-radius-pill)] border border-[var(--lh-border-default)] text-[var(--lh-text-primary)] font-semibold hover:bg-[var(--lh-bg-secondary)] transition-all text-lg"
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
