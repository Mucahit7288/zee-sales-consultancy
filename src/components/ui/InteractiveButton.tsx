"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useFinePointer } from "@/hooks/useFinePointer";
import {
  ArrowChaseChip,
  ArrowDirection,
  RollingText,
} from "@/components/ui/MotionPrimitives";

type ButtonVariant = "primary" | "dark" | "outline" | "outlineLight" | "ghost";
type ButtonSize = "md" | "lg";

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  arrow?: ArrowDirection | "none";
  label?: string;
  className?: string;
  children?: React.ReactNode;
}

type ButtonProps = SharedProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

type AnchorProps = SharedProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

const variantClasses: Record<
  ButtonVariant,
  { base: string; sweep: string; textHover: string; chip: string; hoverLift: string }
> = {
  primary: {
    base: "bg-azure text-white border border-azure shadow-[0_6px_18px_rgba(0,119,182,0.22)]",
    sweep: "bg-obsidian",
    textHover: "md:group-hover:text-white",
    chip: "h-7 w-7 bg-white/18 text-white md:group-hover:bg-azure-bright md:group-hover:text-obsidian",
    hoverLift: "md:hover:shadow-[0_12px_28px_rgba(11,18,32,0.22)] md:hover:border-obsidian",
  },
  dark: {
    base: "bg-obsidian text-white border border-obsidian shadow-[0_6px_16px_rgba(11,18,32,0.16)]",
    sweep: "bg-azure",
    textHover: "md:group-hover:text-white",
    chip: "h-7 w-7 bg-white/14 text-white md:group-hover:bg-white md:group-hover:text-azure-hover",
    hoverLift: "md:hover:shadow-[0_12px_26px_rgba(0,119,182,0.24)] md:hover:border-azure",
  },
  outline: {
    base: "bg-surface text-ink border border-line-strong",
    sweep: "bg-obsidian",
    textHover: "md:group-hover:text-white",
    chip: "h-7 w-7 bg-paper-muted text-ink md:group-hover:bg-azure-bright md:group-hover:text-obsidian",
    hoverLift: "md:hover:shadow-[0_10px_24px_rgba(11,18,32,0.12)] md:hover:border-obsidian",
  },
  outlineLight: {
    base: "bg-transparent text-white border border-slate-500/70",
    sweep: "bg-azure-bright",
    textHover: "md:group-hover:text-obsidian",
    chip: "h-7 w-7 bg-white/12 text-white md:group-hover:bg-obsidian md:group-hover:text-white",
    hoverLift: "md:hover:border-azure-bright",
  },
  ghost: {
    base: "bg-transparent text-ink border border-transparent",
    sweep: "bg-azure-tint",
    textHover: "md:group-hover:text-azure",
    chip: "h-7 w-7 bg-azure-tint text-azure md:group-hover:bg-azure md:group-hover:text-white",
    hoverLift: "",
  },
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "min-h-[44px] px-4 py-2 text-sm",
  lg: "min-h-[52px] px-6 py-2.5 text-[15px]",
};

export function InteractiveButton(props: ButtonProps | AnchorProps) {
  const {
    variant = "primary",
    size = "md",
    magnetic = true,
    arrow = "none",
    label,
    className = "",
    children,
  } = props;

  const isFinePointer = useFinePointer();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 300, damping: 22, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 300, damping: 22, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!magnetic || !isFinePointer || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * 0.14);
    rawY.set(offsetY * 0.18);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const styleConfig = variantClasses[variant];
  const hasArrow = arrow !== "none";
  const rightPaddingClass = hasArrow
    ? size === "lg"
      ? "pr-3"
      : "pr-2.5"
    : "";

  const sharedClass = `group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-[6px] font-medium tracking-[-0.01em] transition-[color,border-color,box-shadow,transform] duration-300 active:scale-[0.975] ${sizeClasses[size]} ${rightPaddingClass} ${styleConfig.base} ${styleConfig.hoverLift} ${className}`;

  const renderedLabel = label ? (
    <RollingText>{label}</RollingText>
  ) : typeof children === "string" ? (
    <RollingText>{children}</RollingText>
  ) : (
    children
  );

  const innerContent = (
    <>
      {/* Rising liquid-curtain fill layer (Awwwards Finzu/Pyzhevsky style) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-[-10%] bottom-0 h-[145%] translate-y-full rounded-t-[100%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-y-[8%] md:group-hover:rounded-t-[12%] ${styleConfig.sweep}`}
      />
      <span
        className={`relative z-10 inline-flex w-full items-center justify-center gap-3 transition-colors duration-250 ${styleConfig.textHover}`}
      >
        <span className="inline-flex items-center justify-center gap-2">
          {renderedLabel}
        </span>
        {hasArrow && (
          <ArrowChaseChip
            direction={arrow}
            chipClassName={styleConfig.chip}
          />
        )}
      </span>
    </>
  );

  if (typeof props.href === "string") {
    const {
      href,
      variant: _v,
      size: _s,
      magnetic: _m,
      arrow: _a,
      label: _l,
      className: _c,
      children: _ch,
      ...anchorRest
    } = props;
    return (
      <motion.div
        ref={wrapperRef}
        style={isFinePointer && magnetic ? { x, y } : undefined}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="inline-flex max-w-full"
      >
        <a href={href} className={sharedClass} {...anchorRest}>
          {innerContent}
        </a>
      </motion.div>
    );
  }

  const {
    variant: _v,
    size: _s,
    magnetic: _m,
    arrow: _a,
    label: _l,
    className: _c,
    children: _ch,
    type = "button",
    ...buttonRest
  } = props;

  return (
    <motion.div
      ref={wrapperRef}
      style={isFinePointer && magnetic ? { x, y } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-flex max-w-full"
    >
      <button type={type} className={sharedClass} {...buttonRest}>
        {innerContent}
      </button>
    </motion.div>
  );
}
