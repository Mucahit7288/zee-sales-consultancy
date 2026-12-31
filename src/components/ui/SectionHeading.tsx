"use client";

import React from "react";
import { motion } from "framer-motion";
import { AnimatedRule, MaskedReveal } from "@/components/ui/MotionPrimitives";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const isCenter = align === "center";

  return (
    <div
      className={`${isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.16em] ${
          isDark ? "text-azure-bright" : "text-azure"
        }`}
      >
        <span>{index}</span>
        <AnimatedRule
          className="w-8 shrink-0"
          barClassName={`h-px w-full ${
            isDark ? "bg-azure-bright/70" : "bg-azure/70"
          }`}
        />
        <span className={isDark ? "text-slate-300" : "text-ink-muted"}>
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-serif text-3xl font-medium leading-[1.14] tracking-[-0.02em] sm:text-4xl lg:text-[2.65rem] ${
          isDark ? "text-white" : "text-ink"
        }`}
      >
        <MaskedReveal delay={0.05}>{title}</MaskedReveal>
      </h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-4 text-base leading-[1.65] sm:text-[17px] ${
            isDark ? "text-slate-300" : "text-ink-body"
          }`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
