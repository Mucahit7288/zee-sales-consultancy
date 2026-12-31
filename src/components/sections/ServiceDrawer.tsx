"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Clock, Users, X } from "lucide-react";
import { ServiceItem } from "@/config/site";
import { InteractiveButton } from "@/components/ui/InteractiveButton";

interface ServiceDrawerProps {
  service: ServiceItem | null;
  onClose: () => void;
  onEnquire: (serviceId: string) => void;
}

export function ServiceDrawer({
  service,
  onClose,
  onEnquire,
}: ServiceDrawerProps) {
  useEffect(() => {
    if (!service) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-drawer-title"
        >
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-obsidian/55 backdrop-blur-[2px]"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col bg-surface shadow-[-16px_0_48px_rgba(11,18,32,0.18)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-8">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-azure">
                  Service {service.index} / 04
                </span>
                <h2
                  id="service-drawer-title"
                  className="mt-1.5 font-serif text-2xl font-medium leading-[1.2] text-ink sm:text-[1.75rem]"
                >
                  {service.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-line bg-paper text-ink transition-colors hover:border-azure hover:text-azure"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
              <p className="border-l-2 border-azure pl-4 font-serif text-lg italic leading-[1.5] text-ink">
                {service.tagline}
              </p>

              <p className="mt-5 text-[15px] leading-[1.7] text-ink-body">
                {service.drawerSummary}
              </p>

              {/* Deliverables */}
              <div className="mt-8">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Key Focus &amp; Deliverables
                </h3>
                <ul className="mt-4 space-y-3">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-[4px] border border-line bg-paper p-3.5 text-sm leading-[1.55] text-ink"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-azure-tint text-azure"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ideal For */}
              <div className="mt-8">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  <Users className="h-3.5 w-3.5 text-azure" aria-hidden="true" />
                  <span>Well Suited For</span>
                </div>
                <ul className="mt-3.5 space-y-2.5">
                  {service.idealFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-body"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-obsidian"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Typical Format */}
              <div className="mt-8 rounded-[4px] border border-line bg-azure-tint/70 p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-azure">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Typical Format</span>
                </div>
                <p className="mt-1.5 text-sm leading-[1.55] text-ink">
                  {service.typicalFormat}
                </p>
              </div>
            </div>

            {/* Sticky Footer Action */}
            <div className="border-t border-line bg-paper px-6 py-5 sm:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-ink sm:w-auto"
                >
                  Back to Services
                </button>
                <InteractiveButton
                  type="button"
                  variant="primary"
                  size="lg"
                  magnetic={false}
                  arrow="right"
                  label="Enquire About This Service"
                  className="w-full sm:flex-1"
                  onClick={() => onEnquire(service.id)}
                />
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
