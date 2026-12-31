"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Faq() {
  const [openId, setOpenId] = useState<string>(siteConfig.faqs[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="faq"
      className="relative scroll-mt-20 border-b border-line bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              index="04"
              eyebrow="Common Questions"
              title="Straight answers before you get in touch."
              description="Practical details about the first conversation, service structure, UK coverage, and confidentiality."
            />
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-line border-y border-line">
              {siteConfig.faqs.map((faq) => {
                const isOpen = openId === faq.id;
                const panelId = `faq-panel-${faq.id}`;
                const triggerId = `faq-trigger-${faq.id}`;

                return (
                  <div key={faq.id}>
                    <button
                      id={triggerId}
                      type="button"
                      onClick={() => toggle(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-azure"
                    >
                      <span className="font-serif text-[1.12rem] font-medium leading-[1.35] text-ink sm:text-[1.22rem]">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                          isOpen
                            ? "border-azure bg-azure text-white"
                            : "border-line bg-paper text-ink"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-8 text-[15px] leading-[1.7] text-ink-body">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
