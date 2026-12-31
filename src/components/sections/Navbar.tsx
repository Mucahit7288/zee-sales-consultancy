"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ZeeLogo } from "@/components/ui/ZeeLogo";
import { InteractiveButton } from "@/components/ui/InteractiveButton";
import { RollingText, ScrollProgressBar } from "@/components/ui/MotionPrimitives";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy for section links
  useEffect(() => {
    const ids = siteConfig.navLinks.map((l) => l.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Escape & body scroll lock for mobile drawer
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <ScrollProgressBar />

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-line bg-surface/92 shadow-[0_8px_28px_rgba(11,18,32,0.06)] backdrop-blur-lg"
            : "border-b border-transparent bg-paper/90 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <a
            href="#top"
            aria-label={`${siteConfig.brand.name} — Back to top`}
            className="inline-flex min-h-[44px] items-center rounded-[4px] transition-opacity hover:opacity-85"
          >
            <ZeeLogo variant="dark" />
          </a>

          {/* Desktop Navigation with Pyzhevsky-style text roll + layoutId indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {siteConfig.navLinks.map((link) => {
              const isActive = activeId === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`group relative inline-flex min-h-[44px] items-center px-3.5 text-sm font-medium transition-colors ${
                    isActive ? "text-azure" : "text-ink-body hover:text-ink"
                  }`}
                >
                  <RollingText>{link.label}</RollingText>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      aria-hidden="true"
                      className="absolute bottom-2 left-3.5 right-3.5 h-[2px] rounded-full bg-azure"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={siteConfig.contact.phoneHref}
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-line bg-surface px-3.5 font-mono text-xs font-medium tracking-tight text-ink transition-all duration-200 hover:border-azure hover:bg-azure-tint/50 hover:text-azure"
              aria-label={`Call ${siteConfig.contact.phoneDisplay}`}
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-azure-tint text-azure transition-colors duration-200 group-hover:bg-azure group-hover:text-white">
                <Phone className="h-3 w-3" aria-hidden="true" />
              </span>
              <RollingText>{siteConfig.contact.phoneDisplay}</RollingText>
            </a>

            <InteractiveButton
              href="#contact"
              variant="dark"
              size="md"
              arrow="right"
              label="Start a Conversation"
            />
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-line bg-surface text-ink transition-colors hover:border-azure hover:text-azure lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-obsidian text-white lg:hidden"
          >
            <div className="flex h-[76px] items-center justify-between border-b border-obsidian-line px-5 sm:px-8">
              <ZeeLogo variant="light" />
              <button
                type="button"
                onClick={() => {
                    document.body.style.overflow = "";
                    setMenuOpen(false);
                  }}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-obsidian-line bg-obsidian-soft text-white transition-colors hover:border-azure-bright"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile primary links"
              className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-8"
            >
              <ul className="divide-y divide-obsidian-line border-y border-obsidian-line">
                {siteConfig.navLinks.map((link, idx) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.05 + idx * 0.04,
                      duration: 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={() => {
                    document.body.style.overflow = "";
                    setMenuOpen(false);
                  }}
                      className="flex min-h-[58px] items-center justify-between py-3 font-serif text-2xl font-medium text-white transition-colors hover:text-azure-bright"
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-azure-bright">
                        0{idx + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                  Direct Contact
                </p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex min-h-[48px] items-center gap-3 rounded-[6px] border border-obsidian-line bg-obsidian-soft px-4 font-mono text-sm text-white"
                >
                  <Phone className="h-4 w-4 text-azure-bright" aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
                <InteractiveButton
                  href="#contact"
                  variant="primary"
                  size="lg"
                  magnetic={false}
                  arrow="right"
                  label="Start a Conversation"
                  className="w-full"
                  onClick={() => {
                    document.body.style.overflow = "";
                    setMenuOpen(false);
                  }}
                />
                <p className="pt-2 text-xs leading-relaxed text-slate-400">
                  {siteConfig.contact.fullAddress}
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
