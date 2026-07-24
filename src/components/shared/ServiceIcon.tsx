"use client";

import { cn } from "@/lib/utils";

interface ServiceIconProps {
  type: "roof" | "siding" | "gutter" | "emergency";
  className?: string;
  /** When true, the icon plays the stroke-draw animation */
  animated?: boolean;
  size?: number;
}

/**
 * Custom SVG service icons with stroke-draw animation capability.
 * Each icon is hand-crafted to match the Liberty Home brand.
 * Set animated=true to play the draw-on entrance animation.
 */
export function ServiceIcon({
  type,
  className,
  animated = false,
  size = 40,
}: ServiceIconProps) {
  const iconClass = cn(
    "transition-all duration-500",
    animated && "animate-icon-draw",
    className
  );

  const strokeProps = {
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
    ...(animated && {
      strokeDasharray: 200,
      strokeDashoffset: 200,
      style: {
        animation: "icon-stroke-draw 1.2s ease-out forwards",
      },
    }),
  };

  switch (type) {
    case "roof":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          className={iconClass}
          aria-hidden="true"
        >
          {/* House with prominent roof */}
          <path
            d="M5 22L20 8L35 22"
            {...strokeProps}
            strokeWidth={2}
          />
          <path
            d="M9 20V33H17V26H23V33H31V20"
            {...strokeProps}
          />
          {/* Chimney */}
          <path
            d="M27 13V9H31V17"
            {...strokeProps}
          />
          {/* Roof detail lines */}
          <path
            d="M12 15L20 9L28 15"
            {...strokeProps}
            strokeWidth={1}
            opacity={0.4}
          />
        </svg>
      );

    case "siding":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          className={iconClass}
          aria-hidden="true"
        >
          {/* Wall with horizontal siding panels */}
          <rect x="6" y="6" width="28" height="28" rx="2" {...strokeProps} />
          {/* Siding lines */}
          <line x1="6" y1="12" x2="34" y2="12" {...strokeProps} strokeWidth={1} />
          <line x1="6" y1="18" x2="34" y2="18" {...strokeProps} strokeWidth={1} />
          <line x1="6" y1="24" x2="34" y2="24" {...strokeProps} strokeWidth={1} />
          <line x1="6" y1="30" x2="34" y2="30" {...strokeProps} strokeWidth={1} />
          {/* Staggered joints */}
          <line x1="20" y1="6" x2="20" y2="12" {...strokeProps} strokeWidth={1} opacity={0.6} />
          <line x1="14" y1="12" x2="14" y2="18" {...strokeProps} strokeWidth={1} opacity={0.6} />
          <line x1="26" y1="18" x2="26" y2="24" {...strokeProps} strokeWidth={1} opacity={0.6} />
          <line x1="20" y1="24" x2="20" y2="30" {...strokeProps} strokeWidth={1} opacity={0.6} />
        </svg>
      );

    case "gutter":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          className={iconClass}
          aria-hidden="true"
        >
          {/* Roof edge */}
          <path d="M4 12L20 4L36 12" {...strokeProps} strokeWidth={2} />
          {/* Gutter channel */}
          <path d="M6 12H34V16H6Z" {...strokeProps} />
          {/* Downspout */}
          <path d="M30 16V34" {...strokeProps} strokeWidth={2} />
          <path d="M28 34H32" {...strokeProps} />
          {/* Water drops */}
          <circle cx="30" cy="28" r="1" fill="currentColor" opacity={0.5}>
            {animated && (
              <animate
                attributeName="cy"
                values="22;30;22"
                dur="2s"
                repeatCount="indefinite"
                begin="1.2s"
              />
            )}
          </circle>
          <circle cx="30" cy="24" r="0.7" fill="currentColor" opacity={0.3}>
            {animated && (
              <animate
                attributeName="cy"
                values="18;26;18"
                dur="2.3s"
                repeatCount="indefinite"
                begin="1.5s"
              />
            )}
          </circle>
          {/* Guard mesh hint */}
          <path d="M10 12L14 16M18 12L22 16M26 12L30 16" {...strokeProps} strokeWidth={0.8} opacity={0.3} />
        </svg>
      );

    case "emergency":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          className={iconClass}
          aria-hidden="true"
        >
          {/* Lightning bolt */}
          <path
            d="M22 4L10 22H19L16 36L30 16H21L22 4Z"
            {...strokeProps}
            strokeWidth={2}
          />
          {/* Pulse rings */}
          <circle cx="20" cy="20" r="16" {...strokeProps} strokeWidth={1} opacity={0.2}>
            {animated && (
              <animate
                attributeName="r"
                values="14;18;14"
                dur="2s"
                repeatCount="indefinite"
                begin="1s"
              />
            )}
          </circle>
          <circle cx="20" cy="20" r="18" {...strokeProps} strokeWidth={0.5} opacity={0.1}>
            {animated && (
              <animate
                attributeName="r"
                values="17;20;17"
                dur="2s"
                repeatCount="indefinite"
                begin="1.3s"
              />
            )}
          </circle>
          {/* Clock indicator dots */}
          <circle cx="20" cy="5" r="1" fill="currentColor" opacity={0.3} />
          <circle cx="35" cy="20" r="1" fill="currentColor" opacity={0.3} />
          <circle cx="20" cy="35" r="1" fill="currentColor" opacity={0.3} />
          <circle cx="5" cy="20" r="1" fill="currentColor" opacity={0.3} />
        </svg>
      );
  }
}
