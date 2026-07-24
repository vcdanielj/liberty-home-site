"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS, CONTACT } from "@/lib/constants";
import { GlowButton } from "@/components/shared/GlowButton";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-[var(--lh-z-header)] transition-all duration-300",
          isScrolled
            ? "bg-black/95 backdrop-blur-xl shadow-[0_2px_20px_rgba(0,0,0,0.15)]"
            : "bg-black"
        )}
      >
        <div className="mx-auto max-w-[var(--lh-max-width-wide)] px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[var(--lh-header-height)]">
            {/* Logo */}
            <Link href="/" className="relative flex-shrink-0" aria-label="Liberty Home Construction — Home">
              <Image
                src="/logo/liberty-home-full.png"
                alt="Liberty Home Construction Inc."
                width={180}
                height={48}
                className="h-10 md:h-12 w-auto"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => "children" in item && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 px-3.5 py-2 text-[13px] font-medium uppercase tracking-[0.08em] text-white/70 rounded-[var(--lh-radius-md)] transition-all duration-200",
                      "hover:text-white hover:bg-white/[0.08]"
                    )}
                  >
                    {item.label}
                    {"children" in item && (
                      <ChevronDown className="h-3.5 w-3.5 opacity-50" />
                    )}
                  </Link>

                  {/* Dropdown */}
                  {"children" in item && (
                    <AnimatePresence>
                      {openDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 mt-1 w-56 rounded-[var(--lh-radius-lg)] bg-[#111111] border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.4)] p-2"
                        >
                          {(item.children as readonly { label: string; href: string }[]).map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-3 py-2.5 text-sm text-white/60 hover:text-white hover:bg-white/[0.06] rounded-[var(--lh-radius-md)] transition-colors"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>

            {/* Desktop Right Side */}
            <div className="hidden lg:flex items-center gap-3">
              {/* 24/7 Indicator */}
              <div className="flex items-center gap-2 text-sm text-white/50">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--lh-success)] opacity-75 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--lh-success)]" />
                </span>
                <span className="text-[11px] font-medium uppercase tracking-wider">24/7</span>
              </div>

              {/* Divider */}
              <div className="w-px h-5 bg-white/15" />

              {/* Phone */}
              <a
                href={`tel:${CONTACT.phoneRaw}`}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" />
                {CONTACT.phone}
              </a>

              {/* CTA */}
              <GlowButton href="/free-estimate" size="md" showArrow={false}>
                Free Estimate
              </GlowButton>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden flex items-center justify-center h-10 w-10 text-white"
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[calc(var(--lh-z-header)-1)] bg-black/40 backdrop-blur-sm lg:hidden"
            onClick={() => setIsMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-[85vw] max-w-sm z-[var(--lh-z-header)] bg-[#0A0A0A] border-l border-white/10 flex flex-col lg:hidden"
            aria-label="Mobile navigation"
          >
            {/* Close button */}
            <div className="flex justify-end p-4">
              <button
                onClick={() => setIsMobileOpen(false)}
                className="h-10 w-10 flex items-center justify-center text-white/60"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Nav Items */}
            <div className="flex-1 overflow-y-auto px-6 pb-6">
              {NAV_ITEMS.map((item) => (
                <div key={item.label} className="border-b border-white/[0.06]">
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="block py-4 text-lg font-medium uppercase tracking-wider text-white/90 hover:text-[var(--lh-accent-cyan)] transition-colors"
                  >
                    {item.label}
                  </Link>
                  {"children" in item && (
                    <div className="pb-3 pl-4 flex flex-col gap-1">
                      {(item.children as readonly { label: string; href: string }[]).map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setIsMobileOpen(false)}
                          className="block py-2 text-sm text-white/50 hover:text-[var(--lh-accent-cyan)] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* CTA in mobile */}
              <div className="mt-8 space-y-4">
                <GlowButton href="/free-estimate" size="lg" className="w-full">
                  Get Free Estimate
                </GlowButton>
                <a
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="flex items-center justify-center gap-2 h-12 w-full rounded-[var(--lh-radius-pill)] border border-white/15 text-white font-medium hover:bg-white/5 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  {CONTACT.phone}
                </a>
              </div>
            </div>

            {/* Mascot at bottom */}
            <div className="p-6 flex justify-center opacity-15">
              <Image
                src="/mascot/eagle-hero.png"
                alt=""
                width={80}
                height={80}
                className="h-20 w-auto"
                aria-hidden="true"
              />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
