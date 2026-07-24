import type { Metadata } from "next";
import Image from "next/image";
import { GlowButton } from "@/components/shared/GlowButton";
import { ReferralForm } from "@/components/forms/ReferralForm";
import { REFERRAL_AMOUNT, CONTACT } from "@/lib/constants";
import {
  DollarSign,
  UserPlus,
  ClipboardCheck,
  Gift,
  Sparkles,
  ArrowRight,
  Phone,
  MessageCircle,
  Shield,
  Infinity,
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: `Earn $${REFERRAL_AMOUNT} — Referral Program | Liberty Home Construction`,
  description: `Know someone who needs a new roof or siding? Refer them to Liberty Home Construction and earn $${REFERRAL_AMOUNT} when they sign. No limits, no catch.`,
};

const STEPS = [
  {
    icon: UserPlus,
    title: "Submit Your Referral",
    description:
      "Fill out the form below with your friend's name and contact information. Takes less than 2 minutes.",
    color: "from-[rgba(0,102,204,0.15)] to-[rgba(0,212,255,0.08)]",
    iconColor: "text-[#60b4ff]",
  },
  {
    icon: ClipboardCheck,
    title: "We Give Them a Free Estimate",
    description:
      "We reach out, schedule an inspection, and provide a transparent, no-obligation quote.",
    color: "from-[rgba(16,185,129,0.15)] to-[rgba(52,211,153,0.08)]",
    iconColor: "text-emerald-400",
  },
  {
    icon: DollarSign,
    title: `You Get $${REFERRAL_AMOUNT} Cash`,
    description: `When they sign a contract with us, we send you $${REFERRAL_AMOUNT} cash. Simple as that.`,
    color: "from-[rgba(234,179,8,0.15)] to-[rgba(250,204,21,0.08)]",
    iconColor: "text-amber-400",
  },
];

const FAQS = [
  {
    q: "How many people can I refer?",
    a: "Unlimited! There's no cap on referrals. Refer 10 people, earn $2,000.",
  },
  {
    q: "When do I get paid?",
    a: "You'll receive your payment within 7 days of your referral signing a contract with us.",
  },
  {
    q: "Does my friend need to mention me?",
    a: "No — as long as you submit the form, we'll track the referral automatically.",
  },
  {
    q: "What services qualify?",
    a: "Any service we offer — roofing, siding, gutters, or emergency repairs. All qualify for the referral bonus.",
  },
];

export default function ReferralsPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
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
        <div className="absolute top-[-80px] right-[20%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(16,185,129,0.08)_0%,transparent_60%)] pointer-events-none" />
        <div className="absolute bottom-[-60px] left-[15%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(0,102,204,0.1)_0%,transparent_65%)] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            {/* Mascot */}
            <div className="flex-shrink-0 relative order-1 lg:order-none">
              {/* Double glow layers */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse,rgba(0,102,204,0.2)_0%,transparent_60%)] scale-150 pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse,rgba(0,212,255,0.08)_0%,transparent_50%)] scale-[2] pointer-events-none" />
              <Image
                src="/mascot/eagle-hero.png"
                alt="Eddie the Eagle — Liberty Home mascot"
                width={320}
                height={384}
                className="relative h-56 md:h-80 w-auto drop-shadow-[0_0_60px_rgba(0,102,204,0.35)] animate-float"
              />

              {/* Floating badge */}
              <div className="absolute -right-2 top-4 md:-right-4 md:top-8">
                <div className="flex items-center gap-1.5 bg-emerald-500/20 backdrop-blur-md border border-emerald-400/30 rounded-full px-3.5 py-1.5 shadow-[0_4px_20px_rgba(16,185,129,0.2)]">
                  <Gift className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-wide">
                    Cash Reward
                  </span>
                </div>
              </div>
            </div>

            {/* Hero text */}
            <div className="flex-1 text-center lg:text-left order-2 lg:order-none">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 bg-white/[0.06] backdrop-blur-sm border border-white/[0.08] rounded-full px-4 py-1.5 mb-5">
                <Sparkles className="h-3.5 w-3.5 text-[#60b4ff]" />
                <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-[#60b4ff]">
                  Referral Program
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-[1.1] text-balance">
                Earn{" "}
                <span className="bg-gradient-to-r from-emerald-400 via-[#60b4ff] to-[#0066CC] bg-clip-text text-transparent">
                  ${REFERRAL_AMOUNT}
                </span>{" "}
                for Every Friend You Refer.
              </h1>

              <p className="text-white/50 text-base md:text-lg max-w-xl leading-relaxed mb-8 mx-auto lg:mx-0">
                Know someone who needs a new roof, siding, or gutters? Send them
                our way and pocket{" "}
                <span className="text-white font-semibold">
                  ${REFERRAL_AMOUNT} cash
                </span>{" "}
                when they sign. No limits. No catch.
              </p>

              {/* Quick value props */}
              <div className="flex flex-wrap items-center gap-4 justify-center lg:justify-start mb-8">
                {[
                  { icon: DollarSign, text: `$${REFERRAL_AMOUNT} per referral` },
                  { icon: Infinity, text: "Unlimited referrals" },
                  { icon: Shield, text: "Paid on signing" },
                ].map((prop) => (
                  <div
                    key={prop.text}
                    className="flex items-center gap-1.5 text-white/40 text-sm"
                  >
                    <prop.icon className="h-3.5 w-3.5 text-emerald-400/70" />
                    <span>{prop.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <a
                  href="#referral-form"
                  className="inline-flex items-center justify-center gap-2.5 font-bold rounded-[var(--lh-radius-pill)] cursor-pointer select-none bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-[0_4px_16px_rgba(16,185,129,0.3)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(16,185,129,0.4)] hover:brightness-105 hover:scale-[1.02] active:scale-[0.98] h-[52px] px-8 text-base"
                >
                  Submit a Referral
                  <ArrowRight className="h-4 w-4" />
                </a>
                <span className="text-white/25 text-sm">
                  Takes less than 2 minutes
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works — Steps ──────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-[var(--lh-bg-secondary)]">
        <div className="mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8">
          <div className="text-center mb-14 md:mb-18">
            <p className="text-[var(--lh-text-muted)] text-xs md:text-sm font-semibold uppercase tracking-[0.15em] mb-3">
              Simple Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--lh-text-primary)] text-balance">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
            {STEPS.map((step, i) => (
              <div key={step.title} className="relative">
                <div className="group h-full p-7 md:p-8 rounded-[var(--lh-radius-xl)] bg-[var(--lh-surface-elev)] border border-[var(--lh-border-default)] hover:border-[var(--lh-accent-cyan)]/20 hover:-translate-y-1 hover:shadow-[var(--lh-shadow-lg)] transition-all duration-500">
                  {/* Step number */}
                  <span className="absolute top-5 right-5 text-[11px] font-mono text-[var(--lh-text-disabled)]">
                    0{i + 1}
                  </span>

                  {/* Icon */}
                  <div
                    className={`flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br ${step.color} border border-[var(--lh-border-subtle)] mb-6 transition-all duration-500 group-hover:scale-110`}
                  >
                    <step.icon className={`h-6 w-6 ${step.iconColor}`} />
                  </div>

                  <h3 className="text-lg font-display font-semibold text-[var(--lh-text-primary)] mb-3 group-hover:text-[var(--lh-accent-cyan)] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--lh-text-muted)] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow connector */}
                {i < STEPS.length - 1 && (
                  <div className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-[var(--lh-bg-secondary)] border border-[var(--lh-border-default)] shadow-sm">
                      <ArrowRight className="h-4 w-4 text-[var(--lh-accent-cyan)]/50" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Referral Form ─────────────────────────────────────────────── */}
      <section id="referral-form" className="py-20 md:py-28 scroll-mt-24">
        <div className="mx-auto max-w-3xl px-4 md:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/50 rounded-full px-4 py-1.5 mb-5">
              <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
              <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-emerald-700">
                Submit Your Referral
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--lh-text-primary)] mb-3 text-balance">
              Refer a Friend & Get{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-[var(--lh-accent-cyan)] bg-clip-text text-transparent">
                ${REFERRAL_AMOUNT}
              </span>
            </h2>
            <p className="text-[var(--lh-text-muted)] text-base max-w-xl mx-auto leading-relaxed">
              Fill out the form below and we&apos;ll take it from here. You&apos;ll be
              notified when your referral signs.
            </p>
          </div>

          {/* Form card */}
          <div className="relative p-6 md:p-10 rounded-[var(--lh-radius-xl)] bg-[var(--lh-surface-elev)] border border-[var(--lh-border-default)] shadow-[var(--lh-shadow-md)]">
            {/* Subtle top gradient accent */}
            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-[var(--lh-radius-xl)] bg-gradient-to-r from-emerald-500 via-[var(--lh-accent-cyan)] to-[var(--lh-accent-blue)]" />

            <ReferralForm />
          </div>

          {/* Trust note */}
          <div className="mt-6 flex items-center justify-center gap-2 text-[var(--lh-text-disabled)]">
            <Shield className="h-4 w-4" />
            <span className="text-xs">
              Your information is secure and will never be shared.
            </span>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ───────────────────────────────────────────────── */}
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

        <div className="relative z-10 mx-auto max-w-3xl px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-[#60b4ff] text-xs md:text-sm font-semibold uppercase tracking-[0.15em] mb-3">
              Common Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white text-balance">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                className="p-6 rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/[0.06] transition-all duration-300 hover:bg-white/[0.06] hover:border-white/[0.1]"
              >
                <h3 className="text-base font-semibold text-white mb-2">
                  {faq.q}
                </h3>
                <p className="text-sm text-white/40 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-[var(--lh-bg-secondary)] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,204,0.04)_0%,transparent_60%)]" />
        <div className="relative z-10 mx-auto max-w-[var(--lh-max-width)] px-4 md:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--lh-text-primary)] mb-5 text-balance">
            Start Earning Today
          </h2>
          <p className="text-[var(--lh-text-secondary)] text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Every friend you refer is ${REFERRAL_AMOUNT} in your pocket. No limits,
            no catch — just real cash for real recommendations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#referral-form"
              className="inline-flex items-center justify-center gap-2.5 font-bold rounded-[var(--lh-radius-pill)] cursor-pointer select-none bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-[0_4px_16px_rgba(16,185,129,0.3)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(16,185,129,0.4)] hover:brightness-105 hover:scale-[1.02] active:scale-[0.98] h-14 px-8 text-base"
            >
              Submit a Referral
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-2 h-14 px-8 rounded-[var(--lh-radius-pill)] border border-[var(--lh-border-default)] text-[var(--lh-text-primary)] font-semibold hover:bg-white transition-all duration-300 text-lg"
            >
              <Phone className="h-5 w-5 text-[var(--lh-accent-cyan)]" />
              {CONTACT.phone}
            </a>
          </div>

          {/* Proof strip */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {[
              { icon: CheckCircle, text: "50+ referrals paid out" },
              { icon: CheckCircle, text: `$${REFERRAL_AMOUNT} per referral` },
              { icon: CheckCircle, text: "Paid within 7 days" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-2 text-[var(--lh-text-muted)]"
              >
                <item.icon className="h-4 w-4 text-emerald-500" />
                <span className="text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
