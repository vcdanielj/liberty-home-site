import Link from "next/link";
import Image from "next/image";
import { GlowButton } from "@/components/shared/GlowButton";
import { Home, Wrench, Phone } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center px-4">
      {/* Dark background */}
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
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,102,204,0.1)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(30,144,255,0.06)_0%,transparent_65%)] pointer-events-none" />

      <div className="relative z-10 text-center max-w-lg">
        {/* Mascot */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse,rgba(0,102,204,0.15)_0%,transparent_60%)] scale-150 pointer-events-none" />
            <Image
              src="/mascot/eagle-hero.png"
              alt="Eddie the Eagle looking confused"
              width={180}
              height={216}
              className="relative h-44 w-auto drop-shadow-[0_0_60px_rgba(0,102,204,0.3)] rotate-[-5deg]"
            />
          </div>
        </div>

        {/* 404 */}
        <h1 className="font-display text-8xl md:text-9xl font-bold bg-gradient-to-r from-[#60b4ff] via-[#0066CC] to-[#1E40AF] bg-clip-text text-transparent mb-4">
          404
        </h1>

        <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
          Looks like this page flew away.
        </h2>

        <p className="text-white/40 mb-10 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <GlowButton href="/" showArrow={false}>
            <Home className="h-4 w-4" />
            Back to Home
          </GlowButton>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-[var(--lh-radius-pill)] border border-white/[0.1] text-white/70 font-medium hover:text-white hover:bg-white/[0.05] transition-all duration-300"
          >
            <Wrench className="h-4 w-4" />
            Our Services
          </Link>
          <Link
            href="/free-estimate"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-[var(--lh-radius-pill)] border border-white/[0.1] text-white/70 font-medium hover:text-white hover:bg-white/[0.05] transition-all duration-300"
          >
            <Phone className="h-4 w-4" />
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
