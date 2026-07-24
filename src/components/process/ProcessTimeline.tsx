"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, FileSearch, Hammer, Check } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/* ── Timeline Steps Data ──────────────────────────────────────────────── */

const STEPS = [
  {
    number: "01",
    title: "Contact",
    subtitle: "Free consultation, on your schedule",
    description:
      "Reach out by phone, text, or form — we respond within 1 hour during business hours. Tell us about your project and we'll schedule a no-pressure inspection at a time that works for you.",
    icon: Phone,
    bullets: [
      "Response within 1 hour",
      "No-pressure consultation",
      "Flexible scheduling",
      "Free property inspection",
    ],
    accent: "from-[#0066CC] to-[#1E40AF]",
  },
  {
    number: "02",
    title: "Estimate",
    subtitle: "Detailed, transparent quote — no surprises",
    description:
      "We inspect every inch, take measurements, and document everything. You receive a detailed, line-item estimate — not a vague ballpark. Materials, labor, timeline, warranty — all spelled out.",
    icon: FileSearch,
    bullets: [
      "Thorough on-site inspection",
      "Line-item transparent pricing",
      "Material options explained",
      "Insurance claim assistance",
    ],
    accent: "from-[#1E40AF] to-[#1E3A5F]",
  },
  {
    number: "03",
    title: "Execution",
    subtitle: "On time, premium materials, guaranteed work",
    description:
      "Our crew arrives on schedule with premium materials. Daily progress updates, meticulous cleanup, and a final walkthrough with you. Work guaranteed — backed by manufacturer and Liberty warranties.",
    icon: Hammer,
    bullets: [
      "Skilled, licensed crew",
      "Premium brand materials",
      "Daily progress updates",
      "Post-job walkthrough & warranty",
    ],
    accent: "from-[#1E3A5F] to-[#0F172A]",
  },
];

/* ── ProcessTimeline Component ────────────────────────────────────────── */

/**
 * Interactive 3-step process timeline with GSAP ScrollTrigger.
 * Desktop: vertical timeline with SVG line that draws on scroll.
 * Mobile: stacked cards with simpler entry animations.
 */
export function ProcessTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);
  const mascotRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !timelineRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      // Get the total length of the SVG path
      const path = lineRef.current!;
      const pathLength = path.getTotalLength();

      // Set initial state: line hidden
      gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      // Animate line drawing on scroll
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 60%",
          end: "bottom 40%",
          scrub: 1.5,
        },
      });

      // Animate each step card
      stepsRef.current.forEach((step, i) => {
        if (!step) return;

        gsap.fromTo(
          step,
          {
            opacity: 0,
            x: i % 2 === 0 ? -60 : 60,
            scale: 0.95,
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: step,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Animate the step number circle
        const circle = step.querySelector(".step-circle");
        if (circle) {
          gsap.fromTo(
            circle,
            { scale: 0, rotation: -90 },
            {
              scale: 1,
              rotation: 0,
              duration: 0.6,
              ease: "back.out(1.7)",
              scrollTrigger: {
                trigger: step,
                start: "top 70%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        // Animate bullets one by one
        const bullets = step.querySelectorAll(".step-bullet");
        gsap.fromTo(
          bullets,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.4,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: step,
              start: "top 65%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Mascot entrance at the end
      if (mascotRef.current) {
        gsap.fromTo(
          mascotRef.current,
          { opacity: 0, x: 100, scale: 0.8 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: mascotRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, timelineRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <div ref={timelineRef} className="relative py-16 md:py-24">
      {/* ── SVG Connecting Line (desktop) ─────────────────────────────── */}
      <svg
        className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-4 hidden md:block pointer-events-none"
        viewBox="0 0 16 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          ref={lineRef}
          d="M8 0 V1000"
          stroke="url(#timeline-gradient)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="timeline-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0066CC" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#1E40AF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#1E3A5F" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>

      {/* ── Steps ─────────────────────────────────────────────────────── */}
      <div className="mx-auto max-w-5xl px-4 md:px-6 lg:px-8 space-y-16 md:space-y-24">
        {STEPS.map((step, i) => (
          <div
            key={step.number}
            ref={(el) => { stepsRef.current[i] = el; }}
            className={cn(
              "relative flex flex-col md:flex-row items-center gap-8 md:gap-16",
              i % 2 === 1 && "md:flex-row-reverse"
            )}
          >
            {/* Step Number Circle */}
            <div className="step-circle relative flex-shrink-0 flex items-center justify-center h-20 w-20 md:h-24 md:w-24 rounded-full border-2 border-[var(--lh-accent-cyan)]/30 bg-[var(--lh-bg-tertiary)] z-10">
              {/* Gradient ring */}
              <div
                className={cn(
                  "absolute inset-0 rounded-full bg-gradient-to-br opacity-20 blur-md",
                  step.accent
                )}
              />
              <div className="relative flex flex-col items-center">
                <step.icon className="h-7 w-7 md:h-8 md:w-8 text-[var(--lh-accent-cyan)]" />
                <span className="text-[10px] font-mono text-[var(--lh-text-disabled)] mt-1">
                  STEP {step.number}
                </span>
              </div>
            </div>

            {/* Content Card */}
            <div
              className={cn(
                "flex-1 p-6 md:p-8 rounded-[var(--lh-radius-lg)]",
                "bg-[var(--lh-surface-elev)] border border-[var(--lh-border-default)]",
                "hover:border-[var(--lh-accent-cyan)]/20 transition-colors duration-500"
              )}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--lh-accent-cyan)] mb-2">
                {step.subtitle}
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-[var(--lh-text-primary)] mb-4">
                {step.title}
              </h3>
              <p className="text-[var(--lh-text-secondary)] leading-relaxed mb-6">
                {step.description}
              </p>

              {/* Bullet points */}
              <ul className="space-y-2.5">
                {step.bullets.map((bullet, j) => (
                  <li
                    key={j}
                    className="step-bullet flex items-start gap-2.5 text-sm text-[var(--lh-text-muted)]"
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

      {/* ── Mascot Finale ─────────────────────────────────────────────── */}
      <div
        ref={mascotRef}
        className="flex flex-col items-center gap-4 mt-16 md:mt-24"
      >
        <Image
          src="/mascot/eagle-hero.png"
          alt="Eddie the Eagle celebrating"
          width={160}
          height={192}
          className="h-32 md:h-40 w-auto drop-shadow-[0_0_40px_rgba(0,102,204,0.2)]"
        />
        <p className="text-center font-display text-lg md:text-xl font-semibold text-[var(--lh-text-secondary)] italic max-w-md">
          &ldquo;And that&rsquo;s how a Liberty project gets done.&rdquo;
        </p>
      </div>
    </div>
  );
}
