"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { useFinePointer } from "@/hooks/useFinePointer";
import { ArchitecturalBackdrop } from "@/components/ui/ArchitecturalBackdrop";
import { InteractiveButton } from "@/components/ui/InteractiveButton";
import {
  AnimatedRule,
  MaskedReveal,
  RollingText,
} from "@/components/ui/MotionPrimitives";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const isFinePointer = useFinePointer();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Subtle image-only vertical depth on fine-pointer desktop
  const imageY = useTransform(scrollYProgress, [0, 1], [-12, 22]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-paper pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <ArchitecturalBackdrop tone="light" containerRef={heroRef} />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="mb-6 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 border-l-2 border-azure pl-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted"
            >
              <span className="font-semibold text-azure">
                {siteConfig.brand.name}
              </span>
              <span aria-hidden="true" className="text-line-strong">
                ·
              </span>
              <span>Canvey Island, Essex</span>
              <span aria-hidden="true" className="text-line-strong">
                ·
              </span>
              <span>London &amp; UK</span>
            </motion.div>

            {/* Finzu-inspired mixed roman + italic serif headline with Pyzhevsky masked line reveal */}
            <h1 className="font-serif text-[2.4rem] font-medium leading-[1.07] tracking-[-0.028em] text-ink sm:text-[3.2rem] lg:text-[3.7rem] xl:text-[4rem]">
              <MaskedReveal mode="mount" delay={0.05} duration={0.78}>
                Practical sales consultancy
              </MaskedReveal>
              <MaskedReveal mode="mount" delay={0.14} duration={0.78}>
                <span>and coaching </span>
                <em className="font-normal italic text-azure">
                  built to grow.
                </em>
              </MaskedReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.24, ease }}
              className="mt-6 max-w-xl text-base leading-[1.7] text-ink-body sm:text-[17.5px]"
            >
              <strong className="font-semibold text-ink">
                {siteConfig.brand.name}
              </strong>{" "}
              delivers grounded commercial advisory, hands-on sales support, and
              confidential one-to-one business and personal coaching — led
              directly by{" "}
              <strong className="font-semibold text-ink">
                {siteConfig.brand.founder}
              </strong>
              .
            </motion.p>

            {/* Upgraded Arrow-Chip + Rolling-Text Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.32, ease }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <InteractiveButton
                href="#contact"
                variant="primary"
                size="lg"
                arrow="right"
                label="Start a Conversation"
                className="w-full sm:w-auto"
              />

              <InteractiveButton
                href="#services"
                variant="outline"
                size="lg"
                arrow="down-right"
                label="Explore Services"
                className="w-full sm:w-auto"
              />
            </motion.div>

            {/* Polished Direct Contact Pills */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease }}
              className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-5"
            >
              <a
                href={siteConfig.contact.phoneHref}
                className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-line bg-surface px-4 pr-5 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-azure hover:shadow-[0_6px_18px_rgba(0,119,182,0.1)]"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-azure-tint text-azure transition-colors duration-200 group-hover:bg-azure group-hover:text-white">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <RollingText className="font-mono text-[13px]">
                  {siteConfig.contact.phoneDisplay}
                </RollingText>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-line bg-surface px-4 pr-5 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-[0_6px_18px_rgba(16,185,129,0.1)]"
              >
                <span className="relative inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 transition-colors duration-200 group-hover:bg-emerald-600 group-hover:text-white">
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span
                    aria-hidden="true"
                    className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-white bg-emerald-500"
                  />
                </span>
                <RollingText>WhatsApp Direct</RollingText>
              </a>
            </motion.div>
          </div>

          {/* Right Framed Editorial Photo with Curtain Clip-Path Reveal + Subtle Desktop Parallax */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Architectural offset accent frame */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.28, ease }}
                className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-[6px] border border-azure/40 sm:block"
              />

              <motion.div
                initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                transition={{ duration: 0.95, delay: 0.12, ease }}
                className="group relative overflow-hidden rounded-[6px] border border-line bg-surface shadow-[0_24px_60px_rgba(11,18,32,0.1)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-paper-muted">
                  <motion.div
                    style={isFinePointer ? { y: imageY } : undefined}
                    initial={{ scale: 1.09 }}
                    animate={{ scale: 1.04 }}
                    transition={{ duration: 1.15, delay: 0.12, ease }}
                    className="h-[112%] w-full -mt-[6%]"
                  >
                    <img
                      src={siteConfig.brand.heroImageUrl}
                      alt="Minimalist natural-light consultancy desk with notebook, fountain pen, and glass of water"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.03]"
                      loading="eager"
                    />
                  </motion.div>
                </div>

                {/* Partner nameplate tucked neatly below photo on narrow phones, frosted overlay on sm+ */}
                <div className="border-t border-obsidian-line bg-obsidian px-4 py-3 text-white sm:pointer-events-none sm:absolute sm:bottom-3.5 sm:left-3.5 sm:max-w-[calc(100%-1.75rem)] sm:rounded-lg sm:border sm:border-white/15 sm:bg-obsidian/88 sm:py-2.5 sm:shadow-[0_12px_30px_rgba(11,18,32,0.28)] sm:backdrop-blur-md">
                  <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-azure-bright sm:text-[10px]">
                    {siteConfig.brand.name}
                  </p>
                  <p className="mt-0.5 font-serif text-[17px] font-medium leading-tight text-white sm:text-[18.5px]">
                    {siteConfig.brand.founder}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-300">
                    Founder · {siteConfig.brand.founderRole}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Finzu-style Top-Hairline Scope Strip */}
        <div className="mt-14 grid gap-6 sm:grid-cols-3 lg:mt-16">
          {siteConfig.heroScopes.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36 + idx * 0.08, ease }}
              className="flex flex-col gap-1.5"
            >
              <AnimatedRule
                mode="mount"
                delay={0.3 + idx * 0.09}
                className="mb-3 w-full"
                barClassName="h-px w-full bg-line-strong"
              />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-azure">
                0{idx + 1} / {item.label}
              </span>
              <span className="font-serif text-[1.1rem] font-medium text-ink">
                {item.value}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
