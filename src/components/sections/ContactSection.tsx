"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InteractiveButton } from "@/components/ui/InteractiveButton";
import { ArrowChaseChip, RollingText } from "@/components/ui/MotionPrimitives";
import { EssexMapWrapper } from "@/components/sections/EssexMapWrapper";

interface ContactSectionProps {
  selectedServices: string[];
  onToggleService: (serviceId: string) => void;
  onResetServices: () => void;
}

interface FieldErrors {
  fullName?: string;
  contactInfo?: string;
  consent?: string;
}

export function ContactSection({
  selectedServices,
  onToggleService,
  onResetServices,
}: ContactSectionProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [preferredChannel, setPreferredChannel] = useState<string>(
    siteConfig.preferredChannels[0]
  );
  const [preferredTime, setPreferredTime] = useState<string>(
    siteConfig.preferredTimes[0]
  );

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<
    "idle" | "sent" | "prepared" | "error"
  >("idle");
  const [submitErrorMsg, setSubmitErrorMsg] = useState("");
  const [mailtoBackupHref, setMailtoBackupHref] = useState("");

  useEffect(() => {
    if (errors.fullName && fullName.trim()) {
      setErrors((prev) => ({ ...prev, fullName: undefined }));
    }
    if (errors.contactInfo && (email.trim() || phone.trim())) {
      setErrors((prev) => ({ ...prev, contactInfo: undefined }));
    }
    if (errors.consent && consent) {
      setErrors((prev) => ({ ...prev, consent: undefined }));
    }
  }, [fullName, email, phone, consent, errors]);

  const serviceLabels = selectedServices
    .map((id) => siteConfig.services.find((s) => s.id === id)?.shortTitle)
    .filter((v): v is string => Boolean(v));

  const buildMailtoHref = () => {
    const subject = `Enquiry — ${serviceLabels.length ? serviceLabels.join(", ") : "General Consultation"}`;
    const bodyLines = [
      `Name: ${fullName.trim()}`,
      company.trim() ? `Business / Role: ${company.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Interested In: ${serviceLabels.length ? serviceLabels.join(", ") : "Not specified"}`,
      `Preferred Channel: ${preferredChannel}`,
      `Preferred Time: ${preferredTime}`,
      "",
      "Message:",
      message.trim() || "(No additional notes provided)",
    ].filter((line): line is string => line !== null);

    return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitErrorMsg("");

    const nextErrors: FieldErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = "Please enter your name.";
    }
    if (!email.trim() && !phone.trim()) {
      nextErrors.contactInfo =
        "Please provide either an email address or a phone number.";
    }
    if (!consent) {
      nextErrors.consent =
        "Please confirm consent so we can reply to your enquiry.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const preparedMailto = buildMailtoHref();
    setMailtoBackupHref(preparedMailto);

    if (siteConfig.form.web3FormsAccessKey) {
      setSubmitting(true);
      try {
        const res = await fetch(siteConfig.form.endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: siteConfig.form.web3FormsAccessKey,
            subject: `New Website Enquiry — ${siteConfig.brand.name}`,
            from_name: fullName.trim(),
            name: fullName.trim(),
            company: company.trim() || "Not provided",
            email: email.trim() || "Not provided",
            phone: phone.trim() || "Not provided",
            services: serviceLabels.join(", ") || "General enquiry",
            preferred_channel: preferredChannel,
            preferred_time: preferredTime,
            message: message.trim() || "No additional notes provided.",
          }),
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(
            data.message || "Unable to send your enquiry right now."
          );
        }
        setSubmitState("sent");
      } catch (err) {
        setSubmitState("error");
        setSubmitErrorMsg(
          err instanceof Error
            ? err.message
            : "Something went wrong sending the form. You can email or call directly below."
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmitState("prepared");
  };

  const resetForm = () => {
    setSubmitState("idle");
    setStep(1);
    setFullName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setMessage("");
    setConsent(false);
    setErrors({});
    onResetServices();
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 bg-paper-muted pb-28 pt-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="05"
          eyebrow={`Speak With ${siteConfig.brand.founder}`}
          title={`Start a confidential conversation with ${siteConfig.brand.name}.`}
          description="Tell us briefly what you would like to focus on and how you prefer to be contacted — or reach Mehmet Hasan Akdogan directly by phone, WhatsApp, or email."
        />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: 2-Step Smart Enquiry Form */}
          <div className="rounded-xl border border-line-strong bg-surface p-6 shadow-[0_18px_46px_rgba(11,18,32,0.06)] sm:p-8 lg:col-span-7">
            {submitState === "sent" || submitState === "prepared" ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-6"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-azure-tint text-azure">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-medium text-ink">
                  {submitState === "sent"
                    ? "Thank you — your enquiry has been sent."
                    : "Your enquiry summary is ready to send."}
                </h3>
                <p className="mt-3 max-w-lg text-[15px] leading-[1.68] text-ink-body">
                  {submitState === "sent"
                    ? `Thank you, ${fullName}. Mehmet Hasan Akdogan will respond via ${preferredChannel.toLowerCase()} as soon as possible.`
                    : `Click below to open your pre-filled email to ${siteConfig.contact.email}, or message us directly on WhatsApp for an immediate reply.`}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  {submitState === "prepared" && (
                    <InteractiveButton
                      href={mailtoBackupHref}
                      variant="primary"
                      size="lg"
                      magnetic={false}
                      arrow="up-right"
                      label="Open Pre-Filled Email"
                    />
                  )}

                  <InteractiveButton
                    href={getWhatsAppUrl(
                      `Hello Mehmet, my name is ${fullName.trim()}. I would like to discuss ${
                        serviceLabels.length
                          ? serviceLabels.join(", ")
                          : "Zee Sales Consultancy services"
                      }. Preferred time: ${preferredTime}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="dark"
                    size="lg"
                    magnetic={false}
                    arrow="up-right"
                    label="Send via WhatsApp"
                  />

                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex min-h-[52px] items-center justify-center rounded-[6px] border border-line-strong bg-paper px-5 text-sm font-medium text-ink transition-colors hover:border-ink"
                  >
                    Start another enquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Step Indicator */}
                <div className="mb-7 flex items-center justify-between border-b border-line pb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-[4px] font-mono text-xs font-semibold transition-colors ${
                        step === 1
                          ? "bg-obsidian text-white"
                          : "bg-azure-tint text-azure"
                      }`}
                    >
                      01
                    </span>
                    <span
                      className={`text-xs font-medium uppercase tracking-[0.12em] ${
                        step === 1 ? "text-ink" : "text-ink-muted"
                      }`}
                    >
                      Scope
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-5 bg-line-strong"
                    />
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-[4px] font-mono text-xs font-semibold transition-colors ${
                        step === 2
                          ? "bg-obsidian text-white"
                          : "bg-paper-muted text-ink-muted"
                      }`}
                    >
                      02
                    </span>
                    <span
                      className={`text-xs font-medium uppercase tracking-[0.12em] ${
                        step === 2 ? "text-ink" : "text-ink-muted"
                      }`}
                    >
                      Details
                    </span>
                  </div>

                  <span className="hidden font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted sm:inline">
                    Step {step} of 2
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  {step === 1 ? (
                    <motion.div
                      key="enquiry-step-1"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 12 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-6"
                    >
                      {/* Service Selection Pills */}
                      <div>
                        <label className="block text-sm font-medium text-ink">
                          What would you like to discuss?
                        </label>
                        <p className="mt-1 text-xs text-ink-muted">
                          Select one or more areas (optional).
                        </p>
                        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                          {siteConfig.services.map((service) => {
                            const active = selectedServices.includes(service.id);
                            return (
                              <button
                                key={service.id}
                                type="button"
                                onClick={() => onToggleService(service.id)}
                                aria-pressed={active}
                                className={`flex min-h-[48px] items-center justify-between gap-2 rounded-[6px] border px-3.5 py-2.5 text-left text-sm font-medium transition-all active:scale-[0.985] ${
                                  active
                                    ? "border-azure bg-azure-tint text-azure-hover shadow-[0_4px_12px_rgba(0,119,182,0.1)]"
                                    : "border-line bg-paper text-ink hover:border-line-strong hover:bg-surface"
                                }`}
                              >
                                <span>{service.shortTitle}</span>
                                <span
                                  aria-hidden="true"
                                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                                    active
                                      ? "border-azure bg-azure text-white"
                                      : "border-line-strong bg-surface"
                                  }`}
                                >
                                  {active && <Check className="h-3.5 w-3.5" />}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Preferred Contact Channel */}
                      <div>
                        <span className="block text-sm font-medium text-ink">
                          Preferred way to reach you
                        </span>
                        <div className="mt-2.5 flex flex-wrap gap-2.5">
                          {siteConfig.preferredChannels.map((channel) => {
                            const active = preferredChannel === channel;
                            return (
                              <button
                                key={channel}
                                type="button"
                                onClick={() => setPreferredChannel(channel)}
                                aria-pressed={active}
                                className={`min-h-[44px] rounded-full border px-4.5 text-sm font-medium transition-all active:scale-[0.97] ${
                                  active
                                    ? "border-obsidian bg-obsidian text-white shadow-[0_6px_14px_rgba(11,18,32,0.14)]"
                                    : "border-line bg-paper text-ink-body hover:border-line-strong hover:text-ink"
                                }`}
                              >
                                {channel}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Preferred Time Window */}
                      <div>
                        <span className="block text-sm font-medium text-ink">
                          Best time to speak
                        </span>
                        <div className="mt-2.5 flex flex-wrap gap-2.5">
                          {siteConfig.preferredTimes.map((time) => {
                            const active = preferredTime === time;
                            return (
                              <button
                                key={time}
                                type="button"
                                onClick={() => setPreferredTime(time)}
                                aria-pressed={active}
                                className={`min-h-[44px] rounded-full border px-4 text-sm font-medium transition-all active:scale-[0.97] ${
                                  active
                                    ? "border-obsidian bg-obsidian text-white shadow-[0_6px_14px_rgba(11,18,32,0.14)]"
                                    : "border-line bg-paper text-ink-body hover:border-line-strong hover:text-ink"
                                }`}
                              >
                                {time}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="pt-2">
                        <InteractiveButton
                          type="button"
                          variant="primary"
                          size="lg"
                          magnetic={false}
                          arrow="right"
                          label="Continue to Your Details"
                          className="w-full sm:w-auto"
                          onClick={() => setStep(2)}
                        />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="enquiry-step-2"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-4"
                    >
                      {/* Selected Scope Summary */}
                      <div className="rounded-[6px] border border-line bg-paper p-3 text-xs text-ink-body">
                        <span className="font-mono uppercase tracking-[0.12em] text-azure">
                          Selected:
                        </span>{" "}
                        {serviceLabels.length
                          ? serviceLabels.join(", ")
                          : "General enquiry"}{" "}
                        · {preferredChannel} · {preferredTime}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="enquiry-name"
                            className="block text-sm font-medium text-ink"
                          >
                            Full name <span className="text-azure">*</span>
                          </label>
                          <input
                            id="enquiry-name"
                            type="text"
                            autoComplete="name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Your name"
                            aria-invalid={Boolean(errors.fullName)}
                            aria-describedby={
                              errors.fullName ? "err-name" : undefined
                            }
                            className="mt-1.5 h-11 w-full rounded-[6px] border border-line-strong bg-surface px-3.5 text-sm text-ink placeholder:text-slate-400 focus:border-azure focus:outline-none"
                          />
                          {errors.fullName && (
                            <p
                              id="err-name"
                              role="alert"
                              className="mt-1 text-xs font-medium text-red-700"
                            >
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="enquiry-company"
                            className="block text-sm font-medium text-ink"
                          >
                            Business / role{" "}
                            <span className="text-xs font-normal text-ink-muted">
                              (optional)
                            </span>
                          </label>
                          <input
                            id="enquiry-company"
                            type="text"
                            autoComplete="organization"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Company name or role"
                            className="mt-1.5 h-11 w-full rounded-[6px] border border-line-strong bg-surface px-3.5 text-sm text-ink placeholder:text-slate-400 focus:border-azure focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="enquiry-email"
                            className="block text-sm font-medium text-ink"
                          >
                            Email address
                          </label>
                          <input
                            id="enquiry-email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@company.co.uk"
                            className="mt-1.5 h-11 w-full rounded-[6px] border border-line-strong bg-surface px-3.5 text-sm text-ink placeholder:text-slate-400 focus:border-azure focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="enquiry-phone"
                            className="block text-sm font-medium text-ink"
                          >
                            Phone number
                          </label>
                          <input
                            id="enquiry-phone"
                            type="tel"
                            autoComplete="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="07..."
                            className="mt-1.5 h-11 w-full rounded-[6px] border border-line-strong bg-surface px-3.5 text-sm text-ink placeholder:text-slate-400 focus:border-azure focus:outline-none"
                          />
                        </div>
                      </div>

                      {errors.contactInfo && (
                        <p
                          role="alert"
                          className="text-xs font-medium text-red-700"
                        >
                          {errors.contactInfo}
                        </p>
                      )}

                      <div>
                        <label
                          htmlFor="enquiry-message"
                          className="block text-sm font-medium text-ink"
                        >
                          How can we help?{" "}
                          <span className="text-xs font-normal text-ink-muted">
                            (optional)
                          </span>
                        </label>
                        <textarea
                          id="enquiry-message"
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="A brief note on your current goals, challenge, or question..."
                          className="mt-1.5 w-full rounded-[6px] border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-azure focus:outline-none"
                        />
                      </div>

                      <div className="pt-1">
                        <label className="flex cursor-pointer items-start gap-3 text-xs leading-[1.55] text-ink-body">
                          <input
                            type="checkbox"
                            checked={consent}
                            onChange={(e) => setConsent(e.target.checked)}
                            className="mt-0.5 h-4 w-4 shrink-0 rounded-[2px] border-line-strong accent-azure"
                          />
                          <span>
                            I agree to {siteConfig.brand.name} storing these
                            details solely to respond to my enquiry, in line
                            with the{" "}
                            <Link
                              href="/privacy-policy/"
                              prefetch={false}
                              className="font-medium text-azure underline underline-offset-2 hover:text-azure-hover"
                            >
                              Privacy Policy
                            </Link>
                            .
                          </span>
                        </label>
                        {errors.consent && (
                          <p
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-red-700"
                          >
                            {errors.consent}
                          </p>
                        )}
                      </div>

                      {submitState === "error" && (
                        <div
                          role="alert"
                          className="rounded-[6px] border border-red-200 bg-red-50 p-3 text-xs text-red-800"
                        >
                          <p>{submitErrorMsg}</p>
                          <a
                            href={mailtoBackupHref}
                            className="mt-1.5 inline-block font-semibold underline"
                          >
                            Click here to send via your email app instead
                          </a>
                        </div>
                      )}

                      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[6px] border border-line-strong bg-paper px-4 text-sm font-medium text-ink transition-colors hover:border-ink"
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          <span>Back</span>
                        </button>

                        <InteractiveButton
                          type="submit"
                          variant="primary"
                          size="lg"
                          magnetic={false}
                          disabled={submitting}
                          arrow="right"
                          label={
                            submitting
                              ? "Sending Enquiry…"
                              : "Request Initial Conversation"
                          }
                          className="w-full sm:flex-1"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            )}
          </div>

          {/* Right: Interactive Map + Tactile Kinetic Contact Tiles */}
          <div className="space-y-5 lg:col-span-5">
            {/* Map Card */}
            <div className="overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[0_18px_46px_rgba(11,18,32,0.06)]">
              <EssexMapWrapper />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface px-5 py-4">
                <div>
                  <p className="font-serif text-[15px] font-medium text-ink">
                    {siteConfig.brand.name}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-muted">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-azure"
                      aria-hidden="true"
                    />
                    <span>
                      {siteConfig.contact.addressLine1},{" "}
                      {siteConfig.contact.addressLine2} ·{" "}
                      {siteConfig.contact.postcode}
                    </span>
                  </p>
                </div>

                <InteractiveButton
                  href={siteConfig.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="md"
                  magnetic={false}
                  arrow="up-right"
                  label="Directions"
                />
              </div>
            </div>

            {/* Upgraded Direct Contact Cards (Kinetic Hover Sweep + Arrow Chase Chip) */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={siteConfig.contact.phoneHref}
                className="group relative flex min-h-[70px] items-center justify-between gap-4 overflow-hidden rounded-xl border border-line bg-surface px-5 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-azure/60 hover:shadow-[0_12px_28px_rgba(0,119,182,0.1)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-azure-tint/70 to-transparent transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-x-0"
                />
                <div className="relative z-10 flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-azure-tint text-azure transition-colors duration-300 group-hover:bg-azure group-hover:text-white">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Call Direct
                    </span>
                    <RollingText className="font-mono text-sm font-semibold text-ink">
                      {siteConfig.contact.phoneDisplay}
                    </RollingText>
                  </div>
                </div>
                <ArrowChaseChip
                  direction="up-right"
                  chipClassName="relative z-10 h-8 w-8 bg-paper-muted text-ink-muted md:group-hover:bg-obsidian md:group-hover:text-white"
                />
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex min-h-[70px] items-center justify-between gap-4 overflow-hidden rounded-xl border border-line bg-surface px-5 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-[0_12px_28px_rgba(16,185,129,0.12)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-emerald-50 to-transparent transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-x-0"
                />
                <div className="relative z-10 flex items-center gap-4">
                  <span className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span
                      aria-hidden="true"
                      className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500"
                    />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      WhatsApp
                    </span>
                    <RollingText className="text-sm font-semibold text-ink">
                      Start a quick message
                    </RollingText>
                  </div>
                </div>
                <ArrowChaseChip
                  direction="up-right"
                  chipClassName="relative z-10 h-8 w-8 bg-paper-muted text-ink-muted md:group-hover:bg-emerald-600 md:group-hover:text-white"
                />
              </a>

              <a
                href={siteConfig.contact.emailHref}
                className="group relative flex min-h-[70px] items-center justify-between gap-4 overflow-hidden rounded-xl border border-line bg-surface px-5 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-azure/60 hover:shadow-[0_12px_28px_rgba(0,119,182,0.1)] sm:col-span-2 lg:col-span-1"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-azure-tint/70 to-transparent transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-x-0"
                />
                <div className="relative z-10 flex min-w-0 items-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-azure-tint text-azure transition-colors duration-300 group-hover:bg-obsidian group-hover:text-white">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Email
                    </span>
                    <span className="block truncate text-sm font-semibold text-ink">
                      {siteConfig.contact.email}
                    </span>
                  </div>
                </div>
                <ArrowChaseChip
                  direction="up-right"
                  chipClassName="relative z-10 h-8 w-8 bg-paper-muted text-ink-muted md:group-hover:bg-obsidian md:group-hover:text-white"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
