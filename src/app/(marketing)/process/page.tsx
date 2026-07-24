import type { Metadata } from "next";
import { GlowButton } from "@/components/shared/GlowButton";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import { GuaranteesBadges } from "@/components/process/GuaranteesBadges";
import { CONTACT } from "@/lib/constants";
import { Phone, Sparkles, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title:
    "Our Process — Three Steps. Zero Surprises. | Liberty Home Construction",
  description:
    "From first contact to final walkthrough, Liberty Home Construction keeps you informed at every stage. Learn our simple 3-step process for roofing, siding, and gutter projects.",
};

export default function ProcessPage() {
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
        <div className="absolute top-[-80px] left-[30%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,102,204,0.12)_0%,transparent_60%)] pointer-events-none" />
        <div className="absolute bottom-[-60px] right-[20%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(30,144,255,0.06)_0%,transparent_65%)] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8 text-center">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 bg-white/[0.06] backdrop-blur-sm border border-white/[0.08] rounded-full px-4 py-1.5 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-[#60b4ff]" />
            <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-[#60b4ff]">
              How We Work
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-white mb-6 text-balance">
            Three Steps.{" "}
            <span className="bg-gradient-to-r from-[#60b4ff] via-[#0066CC] to-[#1E40AF] bg-clip-text text-transparent">
              Zero Surprises.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed mb-10">
            From first contact to final walkthrough, our proven process keeps
            you informed, in control, and 100% satisfied. No high-pressure
            sales. No hidden fees. Just honest, expert work.
          </p>

          {/* Promise pills */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {[
              "No pressure sales",
              "Transparent pricing",
              "On-time guarantee",
            ].map((text) => (
              <div
                key={text}
                className="flex items-center gap-1.5 text-white/35 text-sm"
              >
                <CheckCircle className="h-3.5 w-3.5 text-emerald-400/60" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interactive Timeline ───────────────────────────────────────── */}
      <section className="bg-[var(--lh-bg-primary)]">
        <div className="mx-auto max-w-[var(--lh-max-width-wide)]">
          <ProcessTimeline />
        </div>
      </section>

      {/* ── Guarantees ─────────────────────────────────────────────────── */}
      <GuaranteesBadges />

      {/* ── Final CTA ──────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--lh-bg-secondary)] to-[var(--lh-bg-primary)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,204,0.04)_0%,transparent_60%)]" />

        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--lh-text-primary)] mb-5 text-balance">
            Ready to start your project?
          </h2>
          <p className="text-[var(--lh-text-secondary)] text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Step 1 is easy — just reach out. Free consultation, free estimate,
            zero pressure.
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
