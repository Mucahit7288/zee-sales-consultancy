import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ZeeLogo } from "@/components/ui/ZeeLogo";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.brand.name}`,
  description: `UK GDPR privacy notice explaining how ${siteConfig.brand.name} collects, uses, and protects enquiry information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-[74px] max-w-5xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            prefetch={false}
            aria-label={`${siteConfig.brand.name} — Home`}
            className="inline-flex min-h-[44px] items-center"
          >
            <ZeeLogo variant="dark" />
          </Link>
          <Link
            href="/"
            prefetch={false}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-azure"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-14 sm:px-8 sm:py-20">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-azure">
          Legal · UK GDPR Notice
        </p>
        <h1 className="mt-3 font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.75] text-ink-body">
          <section>
            <h2 className="font-serif text-xl font-medium text-ink">
              1. Who We Are
            </h2>
            <p className="mt-2.5">
              {siteConfig.brand.name} ({siteConfig.brand.tagline}) is operated by{" "}
              {siteConfig.brand.founder}, based at{" "}
              {siteConfig.contact.fullAddress}. For any privacy or data queries,
              please contact{" "}
              <a
                href={siteConfig.contact.emailHref}
                className="font-medium text-azure underline underline-offset-2"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or call {siteConfig.contact.phoneDisplay}.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-medium text-ink">
              2. Information We Collect
            </h2>
            <p className="mt-2.5">
              When you contact us through the website enquiry form, email, phone,
              or WhatsApp, we may collect your name, business name or role, email
              address, phone number, service preferences, and any message you
              choose to share.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-medium text-ink">
              3. How We Use Your Information
            </h2>
            <p className="mt-2.5">
              We process personal data solely to respond to your enquiry, arrange
              initial conversations, and deliver any consultancy or coaching
              services you request. Under UK GDPR, our lawful bases are consent
              (when you submit an enquiry) and legitimate interest / contractual
              necessity where services are engaged.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-medium text-ink">
              4. Sharing &amp; Storage
            </h2>
            <p className="mt-2.5">
              We do not sell, rent, or trade your personal information. Enquiry
              submissions may pass through secure email or form-processing
              infrastructure solely to deliver your message to our inbox. We
              retain enquiry records only for as long as reasonably required to
              follow up or fulfil ongoing client work.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-medium text-ink">
              5. Your Rights Under UK GDPR
            </h2>
            <p className="mt-2.5">
              You have the right to request access to, correction of, or deletion
              of the personal data we hold about you, as well as the right to
              withdraw consent at any time. To exercise these rights, please
              email{" "}
              <a
                href={siteConfig.contact.emailHref}
                className="font-medium text-azure underline underline-offset-2"
              >
                {siteConfig.contact.email}
              </a>
              . You also have the right to raise a concern with the UK
              Information Commissioner&apos;s Office (ICO).
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
