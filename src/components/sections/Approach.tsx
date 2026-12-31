"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchitecturalBackdrop } from "@/components/ui/ArchitecturalBackdrop";
import { smoothScrollToElement } from "@/lib/smoothScroll";

/**
 * Finzu + Pyzhevsky inspired rounded dark contrast block with a
 * Sticky Left Console (rolling odometer numeral) and Scrolling Right Stages.
 * Note: uses `overflow-x-clip` (never `overflow-hidden`) so `lg:sticky` works reliably.
 */
export function Approach() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const els = stageRefs.current.filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!els.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const idx = Number(
            visible[0].target.getAttribute("data-stage-index")
          );
          if (!Number.isNaN(idx)) {
            setActiveIndex(idx);
          }
        }
      },
      { rootMargin: "-32% 0px -42% 0px", threshold: [0.15, 0.45, 0.75] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const activeStage = siteConfig.approachStages[activeIndex];
  const progressPercent =
    ((activeIndex + 1) / siteConfig.approachStages.length) * 100;

  const jumpToStage = (idx: number) => {
    setActiveIndex(idx);
    const el = stageRefs.current[idx];
    if (el) {
      smoothScrollToElement(el, { block: "center" });
    }
  };

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="scroll-mt-20 bg-surface py-10 sm:py-14 lg:py-16"
    >
      {/* Elevated Rounded Obsidian Container (Finzu chapter style) */}
      <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-x-clip rounded-2xl border border-obsidian-line bg-obsidian px-6 py-16 text-white shadow-[0_28px_72px_rgba(11,18,32,0.16)] sm:px-10 sm:py-20 lg:px-14 lg:py-24">
          <ArchitecturalBackdrop tone="dark" containerRef={sectionRef} />

          <div className="relative z-10 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Sticky Left Console (Desktop) */}
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <SectionHeading
                index="02"
                eyebrow="Zee Sales Consultancy · Approach"
                title="A steady 90-day rhythm built around real execution."
                description="Clear milestones, honest feedback, and direct involvement — without rigid retainers or copied templates."
                tone="dark"
              />

              {/* Live Executive Stage Readout Card */}
              <div className="mt-8 rounded-xl border border-obsidian-line bg-obsidian-soft/90 p-6 backdrop-blur-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                      Current Phase
                    </span>
                    {/* Odometer-style rolling serif stage number */}
                    <div className="relative mt-1 h-[62px] w-24 overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={activeStage.index}
                          initial={{ y: 36, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -36, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="block font-serif text-[3.2rem] font-medium leading-none tracking-[-0.03em] text-azure-bright"
                        >
                          {activeStage.index}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>

                  <span className="rounded-full border border-obsidian-line bg-obsidian px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-200">
                    {activeStage.duration}
                  </span>
                </div>

                {/* Smooth Animated Progress Bar */}
                <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-obsidian-line">
                  <motion.div
                    className="h-full bg-gradient-to-r from-azure to-azure-bright"
                    initial={false}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>

                {/* Active Phase Title & Outcome */}
                <div className="mt-5 min-h-[58px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStage.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.24 }}
                    >
                      <p className="font-serif text-xl font-medium text-white">
                        {activeStage.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-300">
                        Outcome:{" "}
                        <span className="font-medium text-azure-bright">
                          {activeStage.outcome}
                        </span>
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Direct Jump-Select Step Pills */}
                <div className="mt-5 flex items-center gap-2 border-t border-obsidian-line pt-4">
                  {siteConfig.approachStages.map((st, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={st.index}
                        type="button"
                        onClick={() => jumpToStage(idx)}
                        aria-label={`Jump to stage ${st.index}: ${st.title}`}
                        className={`min-h-[38px] flex-1 rounded-[5px] border font-mono text-xs font-medium transition-all ${
                          isActive
                            ? "border-azure-bright bg-azure-bright text-obsidian"
                            : "border-obsidian-line bg-obsidian text-slate-300 hover:border-slate-500 hover:text-white"
                        }`}
                      >
                        {st.index}
                      </button>
                    );
                  })}
                </div>

                {/* Founder accountability line */}
                <p className="mt-4 border-t border-obsidian-line pt-3.5 text-xs text-slate-300">
                  Personally led by{" "}
                  <span className="font-semibold text-white">
                    {siteConfig.brand.founder}
                  </span>
                </p>
              </div>
            </div>

            {/* Scrolling Right Narrative Stages */}
            <div className="space-y-4 lg:col-span-7 lg:space-y-6 lg:py-4">
              {siteConfig.approachStages.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.article
                    key={stage.index}
                    ref={(el) => {
                      stageRefs.current[idx] = el;
                    }}
                    data-stage-index={idx}
                    onMouseEnter={() => setActiveIndex(idx)}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`relative rounded-xl border p-6 transition-all duration-300 sm:p-8 lg:min-h-[210px] ${
                      isActive
                        ? "border-azure-bright/50 bg-obsidian-elevated/95 shadow-[0_14px_38px_rgba(0,0,0,0.28)]"
                        : "border-obsidian-line bg-obsidian-soft/55 hover:border-slate-600/70"
                    }`}
                  >
                    {/* Shared layoutId active accent bar on left edge */}
                    {isActive && (
                      <motion.span
                        layoutId="approach-active-bar"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 32,
                        }}
                        aria-hidden="true"
                        className="absolute inset-y-5 left-0 w-[3px] rounded-r-full bg-azure-bright"
                      />
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-sm font-semibold tracking-[0.12em] transition-colors ${
                            isActive ? "text-azure-bright" : "text-slate-400"
                          }`}
                        >
                          {stage.index}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-px w-5 bg-obsidian-line"
                        />
                        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-slate-300">
                          {stage.phase}
                        </span>
                      </div>

                      <span className="rounded-full border border-obsidian-line bg-obsidian px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-300">
                        {stage.duration}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-medium leading-[1.22] text-white sm:text-[1.7rem]">
                      {stage.title}
                    </h3>

                    <p className="mt-3 max-w-xl text-[15px] leading-[1.7] text-slate-300">
                      {stage.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-obsidian-line pt-4 text-xs">
                      <span className="font-mono uppercase tracking-[0.14em] text-slate-400">
                        Key Outcome
                      </span>
                      <span
                        className={`font-medium transition-colors ${
                          isActive ? "text-azure-bright" : "text-white"
                        }`}
                      >
                        {stage.outcome}
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
