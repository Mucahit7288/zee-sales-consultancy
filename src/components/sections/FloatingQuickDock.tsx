"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone, X } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { ArrowChaseChip, RollingText } from "@/components/ui/MotionPrimitives";

/**
 * Pyzhevsky-inspired compact bottom-right floating quick-contact dock for desktop.
 * Reveals gracefully after scrolling past the hero and hides automatically
 * when `#contact` enters the viewport (or when manually dismissed).
 */
export function FloatingQuickDock() {
  const [pastHero, setPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const contactEl = document.getElementById("contact");
    if (!contactEl || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setContactVisible(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.12 }
    );

    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  const visible = pastHero && !contactVisible && !dismissed;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Quick contact dock"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-30 hidden items-center gap-1.5 rounded-full border border-white/15 bg-obsidian/92 p-1.5 pl-2 text-white shadow-[0_18px_46px_rgba(11,18,32,0.34)] backdrop-blur-xl md:flex"
        >
          <a
            href={siteConfig.contact.phoneHref}
            className="group inline-flex min-h-[40px] items-center gap-2 rounded-full px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
            aria-label={`Call ${siteConfig.contact.phoneDisplay}`}
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-azure-bright/20 text-azure-bright transition-colors group-hover:bg-azure-bright group-hover:text-obsidian">
              <Phone className="h-3 w-3" aria-hidden="true" />
            </span>
            <RollingText className="font-mono text-[11.5px]">
              {siteConfig.contact.phoneDisplay}
            </RollingText>
          </a>

          <span aria-hidden="true" className="h-5 w-px bg-white/15" />

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[40px] items-center gap-2 rounded-full px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Message on WhatsApp"
          >
            <span className="relative inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 transition-colors group-hover:bg-emerald-500 group-hover:text-white">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span
                aria-hidden="true"
                className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-obsidian bg-emerald-400"
              />
            </span>
            <RollingText>WhatsApp</RollingText>
          </a>

          <a
            href="#contact"
            className="group inline-flex min-h-[40px] items-center gap-2 rounded-full bg-gradient-to-r from-azure to-[#0284C7] pl-4 pr-1.5 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(0,119,182,0.35)] transition-all hover:brightness-110"
          >
            <RollingText>Enquire</RollingText>
            <ArrowChaseChip
              direction="right"
              chipClassName="h-7 w-7 bg-white/20 text-white md:group-hover:bg-white md:group-hover:text-azure-hover"
            />
          </a>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss quick contact bar"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
