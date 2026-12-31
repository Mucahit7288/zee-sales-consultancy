"use client";

import React from "react";
import { motion } from "framer-motion";
import { ServiceItem, siteConfig } from "@/config/site";
import { useFinePointer } from "@/hooks/useFinePointer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowChaseChip, RollingText } from "@/components/ui/MotionPrimitives";

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const isFinePointer = useFinePointer();

  const handleCardMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isFinePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="services"
      className="relative scroll-mt-20 border-b border-line bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="01"
            eyebrow="Zee Sales Consultancy · Services"
            title="Four focused ways we support commercial and personal progress."
            description="Select any pillar below to inspect typical scope, ideal fit, and deliverables. Engagements can stand alone or combine consultancy with ongoing coaching."
          />
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted lg:text-right">
            Led directly by {siteConfig.brand.founder}
            <br className="hidden lg:block" />{" "}
            <span className="text-azure">Select a service for scope</span>
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:gap-7">
          {siteConfig.services.map((service, idx) => (
            <motion.button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service)}
              onMouseMove={handleCardMouseMove}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.56,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[8px] border border-line bg-paper p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:border-azure/45 hover:bg-surface hover:shadow-[0_18px_40px_rgba(11,18,32,0.08)] sm:p-8"
            >
              {/* Zero-rerender desktop cursor sheen */}
              {isFinePointer && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(0, 119, 182, 0.065), transparent 65%)",
                  }}
                />
              )}

              {/* Animated Azure top accent line */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-azure transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-azure">
                    {service.index}
                  </span>
                  <ArrowChaseChip
                    direction="up-right"
                    chipClassName="h-9 w-9 border border-line bg-surface text-ink-muted md:group-hover:border-azure md:group-hover:bg-azure md:group-hover:text-white"
                    iconClassName="h-4 w-4"
                  />
                </div>

                <h3 className="mt-5 font-serif text-2xl font-medium leading-[1.2] tracking-[-0.015em] text-ink transition-colors group-hover:text-azure-hover sm:text-[1.68rem]">
                  {service.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.65] text-ink-body">
                  {service.shortDescription}
                </p>

                <ul className="mt-6 space-y-2 border-t border-line pt-5">
                  {service.deliverables.slice(0, 2).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-[1.5] text-ink-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-azure"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-7 flex items-center justify-between border-t border-line/80 pt-4 text-sm font-medium text-ink transition-colors group-hover:text-azure">
                <RollingText>Explore scope &amp; deliverables</RollingText>
                <span
                  aria-hidden="true"
                  className="font-mono text-xs transition-transform duration-300 group-hover:translate-x-1.5"
                >
                  &rarr;
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
