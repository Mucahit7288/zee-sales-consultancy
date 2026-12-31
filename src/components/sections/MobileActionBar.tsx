"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";

/**
 * Floating Obsidian frosted-glass pill dock for mobile devices.
 * Safe-area aware with >=46px tap targets and spring press feedback.
 */
export function MobileActionBar() {
  return (
    <motion.div
      aria-label="Quick contact actions"
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-3 z-30 md:hidden"
      style={{ bottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-white/15 bg-obsidian/92 p-1.5 shadow-[0_18px_42px_rgba(11,18,32,0.38)] backdrop-blur-xl">
        <motion.a
          href={siteConfig.contact.phoneHref}
          whileTap={{ scale: 0.94 }}
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-white/8 px-2 text-xs font-semibold text-white transition-colors active:bg-white/16"
        >
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-azure-bright/20 text-azure-bright">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>Call</span>
        </motion.a>

        <motion.a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.94 }}
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-white/8 px-2 text-xs font-semibold text-white transition-colors active:bg-white/16"
        >
          <span className="relative inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-obsidian bg-emerald-400"
            />
          </span>
          <span>WhatsApp</span>
        </motion.a>

        <motion.a
          href="#contact"
          whileTap={{ scale: 0.94 }}
          className="flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-azure to-[#0284C7] px-2 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(0,119,182,0.4)] transition-colors active:brightness-110"
        >
          <span>Enquire</span>
          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20">
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </span>
        </motion.a>
      </div>
    </motion.div>
  );
}
