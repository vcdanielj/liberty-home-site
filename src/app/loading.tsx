export default function Loading() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center px-4">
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

      {/* Radial glow */}
      <div className="absolute top-[30%] left-[40%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(0,102,204,0.1)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 text-center">
        {/* Branded spinner */}
        <div className="mb-8 relative inline-flex items-center justify-center">
          {/* Outer ring */}
          <div className="h-16 w-16 rounded-full border-2 border-white/[0.06]" />
          {/* Spinning gradient ring */}
          <div className="absolute inset-0 h-16 w-16 rounded-full border-2 border-transparent border-t-[#60b4ff] border-r-[#0066CC]/50 animate-spin" />
          {/* Inner dot */}
          <div className="absolute h-2 w-2 rounded-full bg-[#60b4ff] shadow-[0_0_12px_rgba(96,180,255,0.5)]" />
        </div>

        {/* Skeleton content */}
        <div className="w-full max-w-md space-y-4">
          <div className="h-6 w-48 mx-auto rounded-lg bg-white/[0.04] animate-pulse" />
          <div className="h-3 w-64 mx-auto rounded-md bg-white/[0.03] animate-pulse" />
          <div className="h-3 w-52 mx-auto rounded-md bg-white/[0.02] animate-pulse" />
        </div>
      </div>

      {/* Screen reader text */}
      <p className="sr-only">Loading page content…</p>
    </div>
  );
}
