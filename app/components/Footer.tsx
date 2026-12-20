"use client";

import { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    const hasViewed = sessionStorage.getItem("ajay_has_viewed");

    if (!hasViewed) {
      fetch("/api/views", { method: "POST" })
        .then((res) => res.json())
        .then((data) => {
          if (data.displayViews !== undefined) {
            setViews(data.displayViews);
            sessionStorage.setItem("ajay_has_viewed", "true");
          }
        })
        .catch(() => {});
    } else {
      fetch("/api/views")
        .then((res) => res.json())
        .then((data) => {
          if (data.displayViews !== undefined) {
            setViews(data.displayViews);
          }
        })
        .catch(() => {});
    }
  }, []);

  return (
    <footer className="relative bg-obsidian overflow-hidden border-t border-white/10">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] bg-rust/15 blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 texture-industrial pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-16 pb-10">
        {/* Top CTA strip */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-14 mb-14 border-b border-white/10">
          <div>
            <h3 className="font-heading text-3xl md:text-4xl font-800 text-white uppercase tracking-wide mb-2">
              Need a gate, grill, window or{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rust to-amber">
                steel shed?
              </span>
            </h3>
            <p className="text-steel font-body text-sm sm:text-base">
              Call or WhatsApp directly — free site measurement in Gorakhpur &amp; nearby areas.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://wa.me/916386616267?text=Hi%20Ajay%20Enterprises%2C%20I%20want%20to%20start%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp btn-shine"
            >
              WhatsApp Quote
            </a>
            <a href="tel:+919936921634" className="btn-primary btn-shine">
              Call Now
            </a>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-5 lg:pr-10">
            <a href="#" className="inline-block mb-5">
              <BrandLogo size="footer" />
            </a>
            <p className="text-steel font-body text-sm leading-relaxed">
              Trusted dealer &amp; custom fabricator of Iron, Steel, Glass &amp; Aluminium in
              Gorakhpur, Kushinagar &amp; Deoria. Built for strength, finished with pride.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-heading text-white text-xs font-800 uppercase tracking-[0.22em] mb-5 flex items-center gap-2.5">
              <span className="w-4 h-[2px] bg-rust" />
              Quick Links
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: "Services", href: "#services" },
                { label: "How It Works", href: "#process" },
                { label: "Project Gallery", href: "#gallery" },
                { label: "About Us", href: "#about" },
                { label: "Service Areas", href: "#service-area" },
                { label: "Contact & Map", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-body text-steel text-sm hover:text-amber transition-colors w-max"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-4">
            <h4 className="font-heading text-white text-xs font-800 uppercase tracking-[0.22em] mb-5 flex items-center gap-2.5">
              <span className="w-4 h-[2px] bg-rust" />
              Direct Contact
            </h4>
            <div className="space-y-3 font-body text-sm text-steel">
              <a href="tel:+919936921634" className="block hover:text-white transition-colors">
                📞 +91 99369 21634
              </a>
              <a
                href="https://wa.me/916386616267"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#25D366] transition-colors"
              >
                💬 WhatsApp: +91 63866 16267
              </a>
              <a
                href="mailto:arunkumar0000p@gmail.com"
                className="block hover:text-white transition-colors"
              >
                ✉️ arunkumar0000p@gmail.com
              </a>
              <a
                href="https://maps.app.goo.gl/TfvU4nmFBENG8Ln59"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-amber transition-colors"
              >
                📍 Siktaur, Khorabar, Gorakhpur, UP 273010
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-14 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <p className="font-body text-steel/70 text-xs">
              &copy; {currentYear} Ajay Enterprises, Gorakhpur. All rights reserved.
            </p>
            {views !== null && (
              <span className="font-body text-[10px] text-steel/30 select-none">
                v{views}
              </span>
            )}
          </div>
          <a
            href="#"
            className="font-heading text-steel hover:text-rust text-[11px] font-800 uppercase tracking-[0.2em] transition-colors"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
