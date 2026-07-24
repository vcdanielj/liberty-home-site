"use client";

import Image from "next/image";
import Link from "next/link";
import { RefreshCw, Home, AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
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

      {/* Radial glow — red tinted for error */}
      <div className="absolute top-[30%] left-[35%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(220,38,38,0.08)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 text-center max-w-md">
        {/* Mascot */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse,rgba(220,38,38,0.1)_0%,transparent_60%)] scale-150 pointer-events-none" />
            <Image
              src="/mascot/eagle-hero.png"
              alt="Eddie the Eagle encountered an error"
              width={140}
              height={168}
              className="relative h-36 w-auto drop-shadow-[0_0_40px_rgba(220,38,38,0.2)] opacity-80"
            />
          </div>
        </div>

        {/* Error icon */}
        <div className="flex items-center justify-center h-14 w-14 rounded-2xl bg-red-500/10 border border-red-500/20 mx-auto mb-5">
          <AlertTriangle className="h-7 w-7 text-red-400" />
        </div>

        <h1 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
          Something went wrong
        </h1>

        <p className="text-white/40 mb-8 leading-relaxed">
          We hit a snag loading this page. Our team has been notified. Try
          refreshing, or head back home.
        </p>

        <div className="flex items-center justify-center gap-3">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 h-12 px-6 font-semibold rounded-[var(--lh-radius-pill)] bg-gradient-to-r from-[#0066CC] to-[#1E40AF] text-white hover:shadow-[0_0_24px_rgba(0,102,204,0.3)] transition-all duration-300"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 h-12 px-6 font-semibold rounded-[var(--lh-radius-pill)] border border-white/[0.1] text-white/70 hover:text-white hover:bg-white/[0.05] transition-all duration-300"
          >
            <Home className="h-4 w-4" />
            Go Home
          </Link>
        </div>

        {/* Debug info in dev */}
        {process.env.NODE_ENV === "development" && (
          <details className="mt-8 text-left">
            <summary className="text-xs text-white/20 cursor-pointer hover:text-white/40 transition-colors">
              Error details
            </summary>
            <pre className="mt-2 text-xs text-red-400/80 bg-white/[0.04] p-4 rounded-xl overflow-auto border border-white/[0.06]">
              {error.message}
            </pre>
          </details>
        )}
      </div>
    </div>
  );
}
