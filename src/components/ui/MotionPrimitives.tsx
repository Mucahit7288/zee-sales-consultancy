"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";

const editorialEase = [0.22, 1, 0.36, 1] as const;

/**
 * Crisp 2px top scroll progress bar tied directly to page scroll.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-azure via-azure-bright to-azure"
    />
  );
}

interface MaskedRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  mode?: "mount" | "view";
  className?: string;
}

/**
 * Tracks whether an element has entered OR already passed above the viewport.
 * Ensures fast anchor glides never leave skipped headings hidden.
 */
function useRevealLatch(
  ref: React.RefObject<HTMLElement | null>,
  mode: "mount" | "view"
): boolean {
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  const [passedOrVisible, setPassedOrVisible] = useState(mode === "mount");

  useEffect(() => {
    if (mode === "mount" || passedOrVisible) return;
    if (isInView) {
      setPassedOrVisible(true);
      return;
    }

    const checkPosition = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        setPassedOrVisible(true);
      }
    };

    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });
    return () => window.removeEventListener("scroll", checkPosition);
  }, [isInView, mode, passedOrVisible, ref]);

  return mode === "mount" || isInView || passedOrVisible;
}

/**
 * Editorial line reveal: observes the outer un-transformed mask container so
 * `useInView` always triggers cleanly and latches open if scrolled past via anchor glide.
 */
export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.72,
  mode = "view",
  className = "",
}: MaskedRevealProps) {
  const maskRef = useRef<HTMLSpanElement>(null);
  const shouldShow = useRevealLatch(maskRef, mode);
  const initial = { y: "105%", opacity: 0.01 };
  const target = { y: "0%", opacity: 1 };

  return (
    <span
      ref={maskRef}
      className={`block overflow-hidden pb-[0.1em] -mb-[0.1em] ${className}`}
    >
      <motion.span
        className="block will-change-transform"
        initial={initial}
        animate={shouldShow ? target : initial}
        transition={{ duration, delay, ease: editorialEase }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface AnimatedRuleProps {
  className?: string;
  barClassName?: string;
  delay?: number;
  mode?: "mount" | "view";
}

/**
 * Hairline 1px architectural rule that draws cleanly from left to right.
 * Observes the outer un-transformed wrapper and latches open if passed via anchor glide.
 */
export function AnimatedRule({
  className = "",
  barClassName = "h-px w-full bg-line-strong",
  delay = 0,
  mode = "view",
}: AnimatedRuleProps) {
  const ruleRef = useRef<HTMLSpanElement>(null);
  const shouldShow = useRevealLatch(ruleRef, mode);

  return (
    <span ref={ruleRef} aria-hidden="true" className={`block ${className}`}>
      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: shouldShow ? 1 : 0 }}
        transition={{ duration: 0.7, delay, ease: editorialEase }}
        className={`block origin-left ${barClassName}`}
      />
    </span>
  );
}

interface RollingTextProps {
  children: string;
  className?: string;
}

/**
 * Pyzhevsky-inspired vertical dual-layer text roll triggered by parent `.group:hover`.
 * Disabled automatically on coarse/mobile widths via `md:` modifiers.
 */
export function RollingText({ children, className = "" }: RollingTextProps) {
  return (
    <span
      className={`relative inline-flex overflow-hidden align-middle leading-[1.3] ${className}`}
    >
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

export type ArrowDirection = "right" | "up-right" | "down-right";

interface ArrowChaseChipProps {
  direction?: ArrowDirection;
  chipClassName?: string;
  iconClassName?: string;
}

const arrowMotionClasses: Record<
  ArrowDirection,
  { out: string; inStart: string }
> = {
  right: {
    out: "md:group-hover:translate-x-4 md:group-hover:opacity-0",
    inStart: "-translate-x-4 opacity-0 md:group-hover:translate-x-0 md:group-hover:opacity-100",
  },
  "up-right": {
    out: "md:group-hover:translate-x-3 md:group-hover:-translate-y-3 md:group-hover:opacity-0",
    inStart:
      "-translate-x-3 translate-y-3 opacity-0 md:group-hover:translate-x-0 md:group-hover:translate-y-0 md:group-hover:opacity-100",
  },
  "down-right": {
    out: "md:group-hover:translate-x-3 md:group-hover:translate-y-3 md:group-hover:opacity-0",
    inStart:
      "-translate-x-3 -translate-y-3 opacity-0 md:group-hover:translate-x-0 md:group-hover:translate-y-0 md:group-hover:opacity-100",
  },
};

/**
 * Finzu-inspired circular arrow badge with a dual-arrow chase animation on `.group:hover`.
 */
export function ArrowChaseChip({
  direction = "right",
  chipClassName = "h-7 w-7 bg-white/15 text-current",
  iconClassName = "h-3.5 w-3.5",
}: ArrowChaseChipProps) {
  const Icon =
    direction === "up-right"
      ? ArrowUpRight
      : direction === "down-right"
        ? ArrowDownRight
        : ArrowRight;

  const motionSpec = arrowMotionClasses[direction];

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-300 ${chipClassName}`}
    >
      <Icon
        className={`transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${iconClassName} ${motionSpec.out}`}
      />
      <Icon
        className={`absolute transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${iconClassName} ${motionSpec.inStart}`}
      />
    </span>
  );
}
