"use client";

import { useState } from "react";
import { Reveal } from "./MotionPrimitives";
import { BUSINESS, whatsappLink } from "@/data/business";
import { useLanguage } from "./LanguageContext";
import { saveLead, trackEvent } from "@/lib/firebase";

const SERVICE_OPTIONS = [
  "Iron Main Gate",
  "Grills & Jali",
  "Aluminium Windows",
  "Glass & SS Railing",
  "Steel Shed / Structure",
  "Other Custom Work",
];

const PHONE_REGEX = /^[6-9]\d{9}$/;

export default function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState("");
  const [website, setWebsite] = useState(""); // honeypot field
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedUrl(null);

    // Silently ignore bots filling the hidden honeypot input
    if (website.trim() !== "") return;

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, "").slice(-10);

    if (!cleanName) {
      setError("Please enter your name.");
      return;
    }

    if (!PHONE_REGEX.test(cleanPhone)) {
      setError(t.contact.phoneError);
      return;
    }

    setSubmitting(true);

    const waText = [
      `Hello ${BUSINESS.name}, I need a custom fabrication quote:`,
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `Work: ${service}`,
      details.trim() ? `Details: ${details.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = whatsappLink(waText);

    try {
      await saveLead({
        name: cleanName,
        phone: cleanPhone,
        service,
        details: details.trim(),
      });
    } catch {
      // Do not block WhatsApp redirect if Firestore is unconfigured/offline
    }

    trackEvent("quote_submit", { service });
    setSubmittedUrl(url);
    setSubmitting(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 bg-[#0C0C0E] relative border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-body font-medium uppercase tracking-[0.22em] text-rust mb-3">
              {t.contact.eyebrow}
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl font-800 text-white uppercase tracking-tight leading-[1.02] mb-4">
              {t.contact.heading}
            </h2>
            <p className="text-white/60 font-body text-[15px] leading-relaxed mb-10 max-w-sm">
              {t.contact.subtitle}
            </p>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <div className="py-5">
                <p className="text-[11px] font-body uppercase tracking-[0.18em] text-white/45 mb-1.5">
                  {t.contact.phoneLabel}
                </p>
                <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                  <a
                    href={`tel:${BUSINESS.primaryPhone.raw}`}
                    onClick={() => trackEvent("call_click", { location: "contact_primary" })}
                    className="font-body text-lg font-semibold text-white hover:text-rust transition-colors whitespace-nowrap"
                  >
                    {BUSINESS.primaryPhone.display}
                  </a>
                  <a
                    href={`https://wa.me/${BUSINESS.whatsapp.number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("whatsapp_click", { location: "contact_section" })}
                    className="font-body text-[15px] text-white/70 hover:text-[#25D366] transition-colors whitespace-nowrap"
                  >
                    {BUSINESS.whatsapp.display}
                  </a>
                </div>
              </div>

              <div className="py-5">
                <p className="text-[11px] font-body uppercase tracking-[0.18em] text-white/45 mb-1.5">
                  {t.contact.workshopLabel}
                </p>
                <p className="font-body text-[15px] text-white/90 leading-relaxed">
                  {BUSINESS.address.short}
                </p>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("map_click", { location: "contact_section" })}
                  className="inline-block mt-1.5 text-xs font-body font-medium text-rust hover:text-amber transition-colors"
                >
                  {t.contact.openMaps}
                </a>
              </div>

              <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-body uppercase tracking-[0.18em] text-white/45 mb-1">
                    {t.contact.hoursLabel}
                  </p>
                  <p className="font-body text-sm text-white/85 whitespace-nowrap">
                    {BUSINESS.hours.daysEn} · {BUSINESS.hours.time}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-body uppercase tracking-[0.18em] text-white/45 mb-1">
                    {t.contact.emailLabel}
                  </p>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="font-body text-sm text-white/85 hover:text-rust transition-colors whitespace-nowrap"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-xl bg-[#131316] border border-white/[0.08] p-7 sm:p-9">
              <h3 className="font-body text-xl font-semibold text-white mb-1">
                {t.contact.formTitle}
              </h3>
              <p className="text-white/50 font-body text-sm mb-7">
                {t.contact.formSubtitle}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Honeypot field — hidden from humans */}
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.namePlaceholder}
                    aria-label={t.contact.namePlaceholder}
                    className="w-full h-12 rounded-lg bg-white/[0.04] border border-white/[0.1] px-4 text-white font-body text-sm focus:outline-none focus:border-rust transition-colors placeholder:text-white/40"
                  />
                  <input
                    type="tel"
                    required
                    inputMode="numeric"
                    maxLength={14}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contact.phonePlaceholder}
                    aria-label={t.contact.phonePlaceholder}
                    className="w-full h-12 rounded-lg bg-white/[0.04] border border-white/[0.1] px-4 text-white font-body text-sm focus:outline-none focus:border-rust transition-colors placeholder:text-white/40"
                  />
                </div>

                <div className="relative">
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    aria-label="Work Type"
                    className="w-full h-12 appearance-none rounded-lg bg-white/[0.04] border border-white/[0.1] pl-4 pr-10 text-white font-body text-sm focus:outline-none focus:border-rust transition-colors cursor-pointer"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#131316] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                  <svg
                    className="w-4 h-4 text-white/45 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                <textarea
                  rows={3}
                  maxLength={1000}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={t.contact.detailsPlaceholder}
                  aria-label={t.contact.detailsPlaceholder}
                  className="w-full rounded-lg bg-white/[0.04] border border-white/[0.1] px-4 py-3 text-white font-body text-sm focus:outline-none focus:border-rust transition-colors resize-none placeholder:text-white/40"
                />

                {error && (
                  <p role="alert" className="text-red-400 font-body text-xs">
                    {error}
                  </p>
                )}

                {submittedUrl && (
                  <div className="rounded-lg bg-[#25D366]/10 border border-[#25D366]/35 p-3.5 text-sm font-body text-white/90">
                    <p className="font-semibold text-[#4ADE80]">
                      {t.contact.successTitle}
                    </p>
                    <p className="text-xs text-white/70 mt-0.5">
                      {t.contact.successMsg}
                    </p>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 text-xs font-semibold text-[#4ADE80] underline"
                    >
                      {t.contact.openWhatsappFallback}
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 rounded-lg flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1fb858] disabled:opacity-60 text-white font-body text-sm font-semibold transition-colors cursor-pointer"
                >
                  <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  {submitting ? t.contact.sending : t.contact.submit}
                </button>
              </form>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-16">
          <div className="flex items-center justify-between gap-4 mb-3">
            <p className="font-body text-xs text-white/55">
              {t.contact.mapCaption}
            </p>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("map_click", { location: "map_header" })}
              className="font-body text-xs font-medium text-rust hover:text-amber transition-colors whitespace-nowrap"
            >
              {t.contact.openInMaps}
            </a>
          </div>
          <div className="w-full h-[340px] sm:h-[380px] rounded-xl overflow-hidden border border-white/[0.08] bg-[#131316]">
            <iframe
              title={`${BUSINESS.name} Workshop Exact Location`}
              src={BUSINESS.mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
