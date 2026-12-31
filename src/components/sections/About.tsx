"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ZeeLogo } from "@/components/ui/ZeeLogo";
import {
  AnimatedRule,
  ArrowChaseChip,
  MaskedReveal,
  RollingText,
} from "@/components/ui/MotionPrimitives";

export function About() {
  const hasFounderPhoto = Boolean(siteConfig.brand.founderPhotoUrl);

  return (
    <section
      id="about"
      className="relative scroll-mt-20 border-b border-line bg-paper-muted py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative + Finzu-style Top-Hairline Principles Grid */}
          <div className="lg:col-span-7">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-azure">
                <span>03</span>
                <AnimatedRule
                  className="w-8 shrink-0"
                  barClassName="h-px w-full bg-azure/70"
                />
                <span className="text-ink-muted">
                  {siteConfig.brand.founder} · Founder
                </span>
              </div>

              <h2 className="font-serif text-3xl font-medium leading-[1.14] tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.65rem]">
                <MaskedReveal delay={0.05}>
                  <span>Direct, grounded guidance — led personally by </span>
                  <em className="font-normal italic text-azure">
                    {siteConfig.brand.founder}.
                  </em>
                </MaskedReveal>
              </h2>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-4 text-base leading-[1.65] text-ink-body sm:text-[17px]"
              >
                Founded in Canvey Island, Essex,{" "}
                <strong className="font-semibold text-ink">
                  {siteConfig.brand.name}
                </strong>{" "}
                works closely with business owners, directors, and individuals
                who value clear thinking, steady follow-through, and honest
                commercial conversations.
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-[15.5px] leading-[1.72] text-ink-body"
            >
              Rather than forcing every client into a rigid template, each
              engagement is built around what is actually happening in your
              business — strengthening how opportunities are handled, sharpening
              day-to-day sales discipline, or creating a private space for
              leadership and personal clarity.
            </motion.p>

            {/* Finzu-inspired 1px Top-Hairline Editorial Principles Grid */}
            <div className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2">
              {siteConfig.principles.map((item, idx) => (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative pt-5"
                >
                  <AnimatedRule
                    delay={idx * 0.08}
                    className="absolute inset-x-0 top-0"
                    barClassName="h-px w-full bg-line-strong"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-azure transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />

                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-azure">
                    {item.index}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-medium text-ink transition-colors group-hover:text-azure-hover">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-ink-body">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Direct Partnership Credential Card (Real Photo Drop-in Ready) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:pt-8"
          >
            <div className="overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[0_20px_48px_rgba(11,18,32,0.08)]">
              {/* Top Navy Architectural Header / Optional Real Portrait */}
              {hasFounderPhoto ? (
                <div className="aspect-[4/3] w-full overflow-hidden bg-obsidian">
                  <img
                    src={siteConfig.brand.founderPhotoUrl}
                    alt={`${siteConfig.brand.founder}, ${siteConfig.brand.founderRole}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="relative overflow-hidden bg-obsidian px-7 py-9 text-white sm:px-8">
                  <div
                    aria-hidden="true"
                    className="architectural-grid-dark pointer-events-none absolute inset-0 opacity-60"
                  />
                  {/* Diagonal Azure motif echoing the business card */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ x: 40, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute -bottom-8 -right-10 h-32 w-60 -rotate-12 bg-gradient-to-r from-azure/30 to-azure-bright/20"
                  />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3">
                      <ZeeLogo variant="light" compact />
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-200">
                        {siteConfig.brand.name}
                      </span>
                    </div>
                    <p className="mt-7 font-mono text-[10.5px] uppercase tracking-[0.16em] text-azure-bright">
                      Direct 1-to-1 Consultant Access
                    </p>
                    <p className="mt-2 font-serif text-[2rem] font-medium leading-[1.12] tracking-[-0.015em] text-white sm:text-[2.25rem]">
                      {siteConfig.brand.founder}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-slate-200">
                      Founder · {siteConfig.brand.founderRole}
                    </p>
                    <p className="mt-4 max-w-sm border-t border-obsidian-line pt-3.5 text-xs leading-[1.6] text-slate-300">
                      One direct partner from initial call to measurable
                      commercial clarity.
                    </p>
                  </div>
                </div>
              )}

              {/* Interactive Card Detail Rows */}
              <div className="divide-y divide-line">
                {hasFounderPhoto && (
                  <div className="px-7 py-4 sm:px-8">
                    <p className="font-serif text-2xl font-medium text-ink">
                      {siteConfig.brand.founder}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">
                      {siteConfig.brand.founderRole} · {siteConfig.brand.name}
                    </p>
                  </div>
                )}

                <a
                  href={siteConfig.contact.phoneHref}
                  className="group flex items-center justify-between gap-4 px-7 py-4 transition-colors hover:bg-azure-tint/45 sm:px-8"
                >
                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-azure"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                        Direct Line
                      </span>
                      <RollingText className="mt-0.5 font-mono text-sm font-medium text-ink group-hover:text-azure">
                        {siteConfig.contact.phoneDisplay}
                      </RollingText>
                    </div>
                  </div>
                  <ArrowChaseChip
                    direction="up-right"
                    chipClassName="h-7 w-7 bg-paper-muted text-ink-muted md:group-hover:bg-azure md:group-hover:text-white"
                  />
                </a>

                <a
                  href={siteConfig.contact.emailHref}
                  className="group flex items-center justify-between gap-4 px-7 py-4 transition-colors hover:bg-azure-tint/45 sm:px-8"
                >
                  <div className="flex min-w-0 items-start gap-3.5">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-azure"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                        Email
                      </span>
                      <span className="mt-0.5 block break-all text-sm font-medium text-ink transition-colors group-hover:text-azure">
                        {siteConfig.contact.email}
                      </span>
                    </div>
                  </div>
                  <ArrowChaseChip
                    direction="up-right"
                    chipClassName="h-7 w-7 bg-paper-muted text-ink-muted md:group-hover:bg-azure md:group-hover:text-white"
                  />
                </a>

                <div className="flex items-start gap-3.5 px-7 py-4 sm:px-8">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-azure"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Base &amp; Coverage
                    </span>
                    <p className="mt-0.5 text-sm leading-[1.55] text-ink">
                      {siteConfig.contact.addressLine2} (
                      {siteConfig.contact.postcode})
                    </p>
                    <p className="text-xs text-ink-muted">
                      Serving {siteConfig.contact.coverage}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
