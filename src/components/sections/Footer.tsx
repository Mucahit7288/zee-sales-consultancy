import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ZeeLogo } from "@/components/ui/ZeeLogo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-obsidian pb-28 text-slate-300 md:pb-12">
      <div className="mx-auto max-w-7xl px-5 pt-14 sm:px-8 lg:px-10 lg:pt-16">
        <div className="grid gap-10 border-b border-obsidian-line pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <ZeeLogo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-[1.68] text-slate-300">
              <strong className="font-semibold text-white">
                {siteConfig.brand.name}
              </strong>{" "}
              — {siteConfig.brand.tagline}, founded &amp; led by{" "}
              <strong className="font-semibold text-white">
                {siteConfig.brand.founder}
              </strong>
              . Practical sales consultancy, support, and confidential coaching
              across {siteConfig.contact.coverage}.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-azure-bright">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={`/${link.href}`}
                    className="inline-flex min-h-[32px] items-center text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-azure-bright">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="font-mono text-white transition-colors hover:text-azure-bright"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="break-all transition-colors hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="pt-1 leading-[1.6] text-slate-400">
                {siteConfig.contact.addressLine1}
                <br />
                {siteConfig.contact.addressLine2} {siteConfig.contact.postcode}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="flex flex-col items-start justify-between gap-4 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteConfig.brand.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy/"
              prefetch={false}
              className="transition-colors hover:text-white"
            >
              Privacy Policy (UK GDPR)
            </Link>
            <span>{siteConfig.contact.coverage}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
