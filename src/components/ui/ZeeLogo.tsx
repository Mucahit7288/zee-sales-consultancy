import React from "react";

interface ZeeLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

/**
 * Bespoke geometric SVG brand mark inspired by the sharp diagonal
 * azure-and-obsidian band on the Zee Sales Consultancy business card.
 */
export function ZeeLogo({
  variant = "dark",
  compact = false,
  className = "",
}: ZeeLogoProps) {
  const isLight = variant === "light";
  const primaryText = isLight ? "text-white" : "text-ink";
  const subText = isLight ? "text-slate-300" : "text-ink-muted";
  const markInk = isLight ? "#FFFFFF" : "#0B1220";
  const markAzure = isLight ? "#38BDF8" : "#0077B6";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Architectural outer frame */}
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="4"
          stroke={isLight ? "#1E2D45" : "#E2E8F0"}
          strokeWidth="1.25"
          fill={isLight ? "#131D31" : "#FFFFFF"}
        />
        {/* Upper crisp bar */}
        <path d="M9 11H31L26.5 16.5H9V11Z" fill={markInk} />
        {/* Diagonal ribbon (card-inspired cerulean accent) */}
        <path d="M31 11L15 29H9L25 11H31Z" fill={markAzure} />
        {/* Lower structural anchor bar */}
        <path d="M13.5 23.5H31V29H9L13.5 23.5Z" fill={markInk} />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif text-[18px] font-semibold tracking-[-0.015em] ${primaryText}`}
          >
            Zee Sales Consultancy
          </span>
          <span
            className={`mt-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.15em] sm:text-[10px] ${subText}`}
          >
            Business &amp; Coaching Services
          </span>
        </span>
      )}
    </span>
  );
}
