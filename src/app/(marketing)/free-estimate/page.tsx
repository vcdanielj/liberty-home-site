import type { Metadata } from "next";
import Image from "next/image";
import { EstimateForm } from "@/components/forms/EstimateForm";
import { CONTACT } from "@/lib/constants";
import {
  Phone,
  Clock,
  Shield,
  CheckCircle,
  Sparkles,
  Star,
  FileCheck,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Free Estimate — No Obligation | Liberty Home Construction",
  description:
    "Get a free, no-obligation estimate for your roofing, siding, or gutter project. We'll inspect, measure, and present honest, transparent pricing.",
};

const BENEFITS = [
  { icon: Clock, text: "Response within 1 hour" },
  { icon: Shield, text: "Licensed & insured" },
  { icon: CheckCircle, text: "No obligation" },
];

const EXPECTATIONS = [
  {
    number: "1",
    text: "We contact you within 1 hour to schedule",
    icon: Phone,
  },
  {
    number: "2",
    text: "Free on-site inspection (30-45 min)",
    icon: FileCheck,
  },
  {
    number: "3",
    text: "Detailed written estimate within 24 hours",
    icon: Mail,
  },
  {
    number: "4",
    text: "No obligation — take your time to decide",
    icon: CheckCircle,
  },
];

export default function FreeEstimatePage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative pt-[calc(var(--lh-header-height)+2rem)] pb-16 md:pb-24 overflow-hidden">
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
        <div className="absolute top-[-80px] right-[25%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,102,204,0.12)_0%,transparent_60%)] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8 text-center">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 bg-white/[0.06] backdrop-blur-sm border border-white/[0.08] rounded-full px-4 py-1.5 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-[#60b4ff]" />
            <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-[#60b4ff]">
              Zero Cost · Zero Pressure
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-white mb-6 text-balance">
            Get Your{" "}
            <span className="bg-gradient-to-r from-[#60b4ff] via-[#0066CC] to-[#1E40AF] bg-clip-text text-transparent">
              Free Estimate
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed mb-8">
            Tell us about your project and we&apos;ll schedule a free,
            no-obligation inspection. Transparent pricing, no hidden fees, no
            pressure.
          </p>

          {/* Benefit pills */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {BENEFITS.map((b) => (
              <div
                key={b.text}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/[0.08] text-sm text-white/50"
              >
                <b.icon className="h-4 w-4 text-[#60b4ff]" />
                {b.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Form Section ──────────────────────────────────────────────── */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="relative p-6 md:p-10 rounded-[var(--lh-radius-xl)] bg-[var(--lh-surface-elev)] border border-[var(--lh-border-default)] shadow-[var(--lh-shadow-md)]">
                {/* Gradient accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 rounded-t-[var(--lh-radius-xl)] bg-gradient-to-r from-[var(--lh-accent-cyan)] via-[var(--lh-accent-blue)] to-[var(--lh-accent-deep)]" />

                <EstimateForm />
              </div>

              {/* Trust note */}
              <div className="mt-4 flex items-center justify-center gap-2 text-[var(--lh-text-disabled)]">
                <Shield className="h-4 w-4" />
                <span className="text-xs">
                  Your information is secure and will never be shared.
                </span>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Call card — premium glassmorphic */}
              <div className="relative p-6 md:p-7 rounded-[var(--lh-radius-xl)] overflow-hidden">
                {/* Dark background */}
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
                <div className="absolute top-[-30px] right-[-30px] w-[180px] h-[180px] bg-[radial-gradient(circle,rgba(0,102,204,0.15)_0%,transparent_60%)] pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-white/[0.06] border border-white/[0.08]">
                      <Phone className="h-5 w-5 text-[#60b4ff]" />
                    </div>
                    <h3 className="text-base font-semibold text-white">
                      Prefer to talk?
                    </h3>
                  </div>
                  <p className="text-sm text-white/40 mb-5 leading-relaxed">
                    Call us directly — we answer during business hours and
                    respond to messages within 1 hour.
                  </p>
                  <a
                    href={`tel:${CONTACT.phoneRaw}`}
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-[var(--lh-radius-pill)] bg-gradient-to-r from-[#0066CC] to-[#1E40AF] text-white font-semibold hover:shadow-[0_0_24px_rgba(0,102,204,0.3)] transition-all duration-300 text-base"
                  >
                    <Phone className="h-4 w-4" />
                    {CONTACT.phone}
                  </a>
                </div>
              </div>

              {/* What to expect */}
              <div className="p-6 md:p-7 rounded-[var(--lh-radius-xl)] bg-[var(--lh-surface-elev)] border border-[var(--lh-border-default)] shadow-[var(--lh-shadow-sm)]">
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-[var(--lh-accent-cyan)]/[0.06] border border-[var(--lh-border-subtle)]">
                    <Star className="h-5 w-5 text-[var(--lh-accent-cyan)]" />
                  </div>
                  <h3 className="text-base font-semibold text-[var(--lh-text-primary)]">
                    What to Expect
                  </h3>
                </div>
                <ol className="space-y-4">
                  {EXPECTATIONS.map((item) => (
                    <li key={item.number} className="flex gap-3.5 group">
                      <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-lg bg-[var(--lh-accent-cyan)]/[0.06] text-[var(--lh-accent-cyan)] text-xs font-bold group-hover:bg-[var(--lh-accent-cyan)]/[0.12] transition-colors">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <span className="text-sm text-[var(--lh-text-muted)] leading-relaxed pt-1">
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Mascot */}
              <div className="hidden lg:flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse,rgba(0,102,204,0.1)_0%,transparent_65%)] scale-150 pointer-events-none" />
                  <Image
                    src="/mascot/eagle-hero.png"
                    alt="Eddie the Eagle"
                    width={200}
                    height={240}
                    className="relative h-40 w-auto drop-shadow-[0_0_40px_rgba(0,102,204,0.2)] opacity-80"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
