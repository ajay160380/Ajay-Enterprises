"use client";

import { useState } from "react";
import { Reveal } from "./MotionPrimitives";

const SERVICE_OPTIONS = [
  "Iron Main Gate",
  "Grills & Jali",
  "Aluminium Windows",
  "Glass & SS Railing",
  "Steel Shed / Structure",
  "Other Custom Work",
];

const MAPS_URL = "https://maps.app.goo.gl/TfvU4nmFBENG8Ln59";
const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Ajay+enterprises,+Siktaur,+Khorabar,+Gorakhpur,+273010&ll=26.7052941,83.4197232&z=17&output=embed";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Hello Ajay Enterprises, I need a quote:",
      name.trim() ? `Name: ${name.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Work: ${service}`,
      details.trim() ? `Details: ${details.trim()}` : null,
    ].filter(Boolean);

    window.open(
      `https://wa.me/916386616267?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 bg-[#0C0C0E] relative border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left: Clean Open Info List (No Cluttered Boxes) */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-body font-medium uppercase tracking-[0.22em] text-rust mb-3">
              Contact
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl font-800 text-white uppercase tracking-tight leading-[1.02] mb-4">
              Get in Touch
            </h2>
            <p className="text-white/55 font-body text-[15px] leading-relaxed mb-10 max-w-sm">
              Call, message on WhatsApp, or visit our Gorakhpur workshop for a free
              measurement and quote.
            </p>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <div className="py-5">
                <p className="text-[11px] font-body uppercase tracking-[0.18em] text-white/40 mb-1.5">
                  Phone &amp; WhatsApp
                </p>
                <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                  <a
                    href="tel:+919936921634"
                    className="font-body text-lg font-semibold text-white hover:text-rust transition-colors whitespace-nowrap"
                  >
                    +91 99369 21634
                  </a>
                  <a
                    href="https://wa.me/916386616267"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-[15px] text-white/65 hover:text-[#25D366] transition-colors whitespace-nowrap"
                  >
                    +91 63866 16267
                  </a>
                </div>
              </div>

              <div className="py-5">
                <p className="text-[11px] font-body uppercase tracking-[0.18em] text-white/40 mb-1.5">
                  Workshop
                </p>
                <p className="font-body text-[15px] text-white/90 leading-relaxed">
                  Siktaur, Khorabar, Gorakhpur, UP 273010
                </p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-1.5 text-xs font-body font-medium text-rust hover:text-amber transition-colors"
                >
                  Open in Google Maps →
                </a>
              </div>

              <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-body uppercase tracking-[0.18em] text-white/40 mb-1">
                    Hours
                  </p>
                  <p className="font-body text-sm text-white/85 whitespace-nowrap">
                    Mon – Sat · 9 AM – 7 PM
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-body uppercase tracking-[0.18em] text-white/40 mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:arunkumar0000p@gmail.com"
                    className="font-body text-sm text-white/85 hover:text-rust transition-colors whitespace-nowrap"
                  >
                    arunkumar0000p@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Simple, Calm Quote Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-xl bg-[#131316] border border-white/[0.08] p-7 sm:p-9">
              <h3 className="font-body text-xl font-semibold text-white mb-1">
                Request a Quote
              </h3>
              <p className="text-white/45 font-body text-sm mb-7">
                Your message opens directly on WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name *"
                    aria-label="Your Name"
                    className="w-full h-12 rounded-lg bg-white/[0.04] border border-white/[0.1] px-4 text-white font-body text-sm focus:outline-none focus:border-rust transition-colors placeholder:text-white/35"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Mobile Number *"
                    aria-label="Mobile Number"
                    className="w-full h-12 rounded-lg bg-white/[0.04] border border-white/[0.1] px-4 text-white font-body text-sm focus:outline-none focus:border-rust transition-colors placeholder:text-white/35"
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
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Size or requirement (optional)"
                  aria-label="Project details"
                  className="w-full rounded-lg bg-white/[0.04] border border-white/[0.1] px-4 py-3 text-white font-body text-sm focus:outline-none focus:border-rust transition-colors resize-none placeholder:text-white/35"
                />

                <button
                  type="submit"
                  className="w-full h-12 rounded-lg flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1fb858] text-white font-body text-sm font-semibold transition-colors cursor-pointer"
                >
                  <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  {sent ? "Opening WhatsApp..." : "Send on WhatsApp"}
                </button>
              </form>
            </div>
          </Reveal>
        </div>

        {/* Clean Exact Workshop Map */}
        <Reveal delay={0.1} className="mt-16">
          <div className="flex items-center justify-between gap-4 mb-3">
            <p className="font-body text-xs text-white/50">
              Ajay Enterprises Workshop · Siktaur, Khorabar, Gorakhpur
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs font-medium text-rust hover:text-amber transition-colors whitespace-nowrap"
            >
              Open in Maps ↗
            </a>
          </div>
          <div className="w-full h-[340px] sm:h-[380px] rounded-xl overflow-hidden border border-white/[0.08] bg-[#131316]">
            <iframe
              title="Ajay Enterprises Workshop Exact Location"
              src={MAP_EMBED_URL}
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
