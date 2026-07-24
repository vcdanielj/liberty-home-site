"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronRight,
  Shield,
  Award,
  Zap,
  ArrowUpRight,
} from "lucide-react";
import {
  SITE,
  CONTACT,
  SOCIAL,
  BUSINESS,
  SERVICES,
  SERVICE_AREAS,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

/* ── Inline SVG social icons ───────────────────────────────────────────── */
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48V13a8.16 8.16 0 005.58 2.2V11.8a4.85 4.85 0 01-3.18-1.14V6.69h3.18z" />
    </svg>
  );
}

const FOOTER_LINKS = {
  services: SERVICES.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Process", href: "/process" },
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "Referral Program", href: "/referrals" },
  ],
  resources: [
    { label: "Free Estimate", href: "/free-estimate" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Accessibility", href: "/accessibility-statement" },
  ],
};

const SOCIAL_LINKS = [
  { icon: FacebookIcon, href: SOCIAL.facebook, label: "Facebook" },
  { icon: InstagramIcon, href: SOCIAL.instagram, label: "Instagram" },
  { icon: TikTokIcon, href: SOCIAL.tiktok, label: "TikTok" },
];

const TRUST_BADGES = [
  { icon: Shield, label: "Licensed & Insured" },
  { icon: Award, label: "8+ Years Experience" },
  { icon: Zap, label: "24/7 Emergency" },
];

/* ── Animated link component ──────────────────────────────────────────── */
function FooterLink({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-1.5 text-sm text-white/50 hover:text-white transition-colors duration-300"
      >
        <span className="relative">
          {children}
          <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-[#0066CC] to-[#1E40AF] transition-all duration-300 group-hover:w-full" />
        </span>
        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 translate-x-[-2px] transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0" />
      </a>
    );
  }

  return (
    <Link
      href={href}
      className="group flex items-center gap-1.5 text-sm text-white/50 hover:text-white transition-colors duration-300"
    >
      <ChevronRight className="h-3 w-3 text-[#0066CC]/0 group-hover:text-[#0066CC] transition-all duration-300 -translate-x-1 group-hover:translate-x-0" />
      <span className="relative -translate-x-2.5 group-hover:translate-x-0 transition-transform duration-300">
        {children}
        <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-[#0066CC] to-[#1E40AF] transition-all duration-300 group-hover:w-full" />
      </span>
    </Link>
  );
}

export function Footer() {
  const [isEagleHovered, setIsEagleHovered] = useState(false);
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { once: true, margin: "-80px" });

  return (
    <footer ref={footerRef} className="relative mt-auto overflow-hidden">
      {/* ── CTA Ribbon ─────────────────────────────────────────────────── */}
      <div className="relative bg-gradient-to-r from-[#0066CC] via-[#1E40AF] to-[#1E3A5F] overflow-hidden">
        {/* Animated shimmer overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.3) 50%, transparent 75%)",
            backgroundSize: "200% 100%",
            animation: "shimmer 3s ease-in-out infinite",
          }}
        />
        <div className="relative mx-auto max-w-[var(--lh-max-width-wide)] px-4 md:px-6 lg:px-8 py-5 md:py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center justify-center h-10 w-10 rounded-full bg-white/15 backdrop-blur-sm">
              <Phone className="h-5 w-5 text-white" />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-white/90 text-sm font-medium">
                Need a free estimate? Let&apos;s talk about your project.
              </p>
              <p className="text-white/60 text-xs mt-0.5">
                Licensed &amp; insured — serving the Chicagoland area
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-[#1E3A5F] font-semibold text-sm hover:bg-white/90 transition-all duration-300 hover:shadow-lg hover:shadow-white/20"
            >
              <Phone className="h-4 w-4" />
              {CONTACT.phone}
            </a>
            <Link
              href="/free-estimate"
              className="inline-flex items-center gap-1.5 h-11 px-6 rounded-full border border-white/30 text-white font-medium text-sm hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              Free Estimate
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* ── Main Footer Body ───────────────────────────────────────────── */}
      <div className="relative bg-[#0C1B2E]">
        {/* Decorative gradient orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#0066CC]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-[#1E40AF]/4 blur-[100px] pointer-events-none" />

        {/* Subtle dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative mx-auto max-w-[var(--lh-max-width-wide)] px-4 md:px-6 lg:px-8 pt-16 md:pt-20 pb-8">
          {/* ── Top Row: Brand + Trust Badges ────────────────────────── */}
          <motion.div
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 md:mb-16 pb-10 md:pb-12 border-b border-white/[0.06]"
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="max-w-md">
              <Link href="/" aria-label="Liberty Home Construction — Home" className="group flex items-center gap-4 mb-5">
                {/* Eagle mascot */}
                <div className="relative flex-shrink-0">
                  <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-[#0066CC]/20 to-[#1E40AF]/10 blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                  <Image
                    src="/mascot/eagle-hero.png"
                    alt=""
                    width={72}
                    height={86}
                    className="relative h-[72px] w-auto drop-shadow-[0_4px_12px_rgba(0,102,204,0.3)] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                {/* Brand text lockup */}
                <div>
                  <h2 className="text-xl font-bold tracking-tight leading-tight">
                    <span className="bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent">
                      Liberty Home
                    </span>
                    <br />
                    <span className="text-sm font-semibold tracking-[0.08em] uppercase bg-gradient-to-r from-[#00B4D8] to-[#0066CC] bg-clip-text text-transparent">
                      Construction Inc.
                    </span>
                  </h2>
                </div>
              </Link>
              <p className="text-[15px] text-white/50 leading-relaxed">
                Family-owned. Fully insured. 8+ years protecting Illinois homes
                with premium craftsmanship and honest service.
              </p>

              {/* Social Icons */}
              <div className="flex gap-2.5 mt-6">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="group relative flex items-center justify-center h-10 w-10 rounded-xl bg-white/[0.06] text-white/50 hover:text-white border border-white/[0.06] hover:border-white/15 transition-all duration-300 hover:bg-white/[0.1] hover:shadow-lg hover:shadow-[#0066CC]/10"
                  >
                    <social.icon className="h-[18px] w-[18px] relative z-10" />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#0066CC]/20 to-[#1E40AF]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </a>
                ))}
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3">
              {TRUST_BADGES.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] backdrop-blur-sm"
                >
                  <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-br from-[#0066CC]/20 to-[#1E40AF]/20">
                    <badge.icon className="h-4 w-4 text-[#0066CC]" />
                  </div>
                  <span className="text-sm text-white/60 font-medium">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Navigation Grid ──────────────────────────────────────── */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-10 lg:gap-12 mb-14 md:mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {/* Services */}
            <div>
              <h3 className="text-[11px] font-bold text-white/30 uppercase tracking-[0.15em] mb-5">
                Services
              </h3>
              <ul className="space-y-3">
                {FOOTER_LINKS.services.map((link) => (
                  <li key={link.href}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-[11px] font-bold text-white/30 uppercase tracking-[0.15em] mb-5">
                Company
              </h3>
              <ul className="space-y-3">
                {FOOTER_LINKS.company.map((link) => (
                  <li key={link.href}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-[11px] font-bold text-white/30 uppercase tracking-[0.15em] mb-5">
                Resources
              </h3>
              <ul className="space-y-3">
                {FOOTER_LINKS.resources.map((link) => (
                  <li key={link.href}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact — glassmorphic card */}
            <div className="col-span-2 md:col-span-1 lg:col-span-2">
              <h3 className="text-[11px] font-bold text-white/30 uppercase tracking-[0.15em] mb-5">
                Get In Touch
              </h3>
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 space-y-4 backdrop-blur-sm">
                <a
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="group flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-gradient-to-br from-[#0066CC]/20 to-[#1E40AF]/20 group-hover:from-[#0066CC]/30 group-hover:to-[#1E40AF]/30 transition-all duration-300">
                    <Phone className="h-4 w-4 text-[#0066CC]" />
                  </div>
                  <div>
                    <p className="text-white/80 font-medium">{CONTACT.phone}</p>
                    <p className="text-xs text-white/40">Tap to call</p>
                  </div>
                </a>

                <a
                  href={`mailto:${CONTACT.email}`}
                  className="group flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-gradient-to-br from-[#0066CC]/20 to-[#1E40AF]/20 group-hover:from-[#0066CC]/30 group-hover:to-[#1E40AF]/30 transition-all duration-300">
                    <Mail className="h-4 w-4 text-[#0066CC]" />
                  </div>
                  <div>
                    <p className="text-white/80 font-medium text-xs break-all">
                      {CONTACT.email}
                    </p>
                    <p className="text-xs text-white/40">Email us anytime</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-sm text-white/50">
                  <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-gradient-to-br from-[#0066CC]/20 to-[#1E40AF]/20 flex-shrink-0 mt-0.5">
                    <MapPin className="h-4 w-4 text-[#0066CC]" />
                  </div>
                  <div>
                    <p className="text-white/80 font-medium text-xs">
                      {CONTACT.address.full}
                    </p>
                    <p className="text-xs text-white/40">Main office</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.06]">
                  <div className="flex items-start gap-3 text-sm text-white/50">
                    <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-gradient-to-br from-[#0066CC]/20 to-[#1E40AF]/20 flex-shrink-0">
                      <Clock className="h-4 w-4 text-[#0066CC]" />
                    </div>
                    <div className="text-xs space-y-0.5">
                      <p className="text-white/60">{BUSINESS.hours.weekday}</p>
                      <p className="text-white/60">
                        {BUSINESS.hours.saturday}
                      </p>
                      <p className="text-[#0066CC] font-semibold mt-1">
                        {BUSINESS.hours.emergency}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Service Areas ────────────────────────────────────────── */}
          <motion.div
            className="mb-12 md:mb-14 pb-10 md:pb-12 border-b border-white/[0.06]"
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.5,
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <h3 className="text-[11px] font-bold text-white/30 uppercase tracking-[0.15em] mb-4">
              Service Areas
            </h3>
            <div className="flex flex-wrap gap-2">
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs text-white/40 bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] hover:text-white/60 hover:border-white/[0.1] transition-all duration-300 cursor-default"
                >
                  <MapPin className="h-2.5 w-2.5" />
                  {area}, IL
                </span>
              ))}
            </div>
          </motion.div>

          {/* ── Bottom Bar ───────────────────────────────────────────── */}
          <motion.div
            className="flex flex-col md:flex-row items-center justify-between gap-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <p className="text-xs text-white/30">
              © {currentYear} {SITE.name}. All rights reserved. Licensed &amp;
              Insured.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy-policy"
                className="text-xs text-white/30 hover:text-white/60 transition-colors duration-300"
              >
                Privacy
              </Link>
              <Link
                href="/terms-of-service"
                className="text-xs text-white/30 hover:text-white/60 transition-colors duration-300"
              >
                Terms
              </Link>
              <Link
                href="/accessibility-statement"
                className="text-xs text-white/30 hover:text-white/60 transition-colors duration-300"
              >
                Accessibility
              </Link>
              <p className="text-xs text-white/20">
                Serving Elgin, IL &amp; the greater Chicagoland area
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Easter Egg: Mascot peeking from bottom-right ─────────────── */}
      <div
        className="absolute bottom-0 right-4 md:right-8 pointer-events-auto cursor-pointer z-10"
        onMouseEnter={() => setIsEagleHovered(true)}
        onMouseLeave={() => setIsEagleHovered(false)}
        aria-hidden="true"
      >
        <div
          className={cn(
            "transition-transform duration-500 ease-out",
            isEagleHovered ? "translate-y-0" : "translate-y-[60%]"
          )}
        >
          <Image
            src="/mascot/eagle-hero.png"
            alt=""
            width={80}
            height={96}
            className="h-24 w-auto opacity-30 hover:opacity-70 transition-opacity duration-300 brightness-0 invert"
          />
        </div>
      </div>
    </footer>
  );
}
