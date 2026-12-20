"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BrandLogo from "./BrandLogo";
import { useLanguage } from "./LanguageContext";
import { BUSINESS, whatsappLink } from "@/data/business";

export default function Header() {
  const { locale, toggleLocale, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { label: t.nav.services, href: "#services" },
    { label: t.nav.process, href: "#process" },
    { label: t.nav.gallery, href: "#gallery" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.areas, href: "#service-area" },
    { label: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      id="header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? "bg-[#0B0B0D]/90 backdrop-blur-xl border-b border-white/[0.08] py-2"
          : "bg-gradient-to-b from-[#0B0B0D]/75 to-transparent border-b border-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <a href="#" className="shrink-0">
            <BrandLogo size="header" />
          </a>

          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/75 hover:text-white text-[12px] font-body font-medium uppercase tracking-[0.12em] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-rust after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Hindi / English Toggle */}
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={locale === "en" ? "Switch to Hindi" : "Switch to English"}
              className="px-2.5 py-1.5 rounded-full border border-white/20 text-white/85 hover:text-white hover:border-white/50 font-body text-[11px] font-semibold tracking-wider transition-colors cursor-pointer"
            >
              {locale === "en" ? "हिंदी" : "EN"}
            </button>

            <a
              href={`tel:${BUSINESS.primaryPhone.raw}`}
              aria-label={`Call ${BUSINESS.primaryPhone.display}`}
              className="hidden xl:inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors font-body text-[13px] font-medium tracking-wide px-2"
            >
              <svg className="w-3.5 h-3.5 text-rust" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {BUSINESS.primaryPhone.short}
            </a>

            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Workshop Location"
              title="Workshop Location"
              className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full border border-white/15 text-white/75 hover:text-white hover:border-white/40 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.242-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </a>

            <a
              href={whatsappLink(
                `Hi ${BUSINESS.name}, I want a quote for custom fabrication work.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white text-[#0B0B0D] hover:bg-rust hover:text-white px-5 py-2.5 font-body text-[12px] font-semibold tracking-wide transition-all duration-300"
            >
              {t.nav.getQuote}
              <span aria-hidden="true">→</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full border border-white/15 text-white"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#0B0B0D]/98 backdrop-blur-2xl border-t border-white/10 overflow-hidden"
            aria-label="Mobile navigation"
          >
            <div className="max-w-7xl mx-auto px-4 pt-4 pb-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3.5 text-white font-body font-medium text-sm tracking-wide border-b border-white/[0.08] last:border-0 hover:text-rust transition-colors"
                >
                  {link.label}
                  <span className="text-white/40">→</span>
                </a>
              ))}

              <div className="grid grid-cols-2 gap-3 mt-5">
                <a
                  href={`tel:${BUSINESS.primaryPhone.raw}`}
                  className="flex items-center justify-center rounded-lg border border-white/20 text-white py-3 font-body text-xs font-semibold uppercase tracking-wider"
                >
                  {t.nav.callNow}
                </a>
                <a
                  href={whatsappLink(
                    `Hi ${BUSINESS.name}, I want a quote for custom fabrication work.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-lg bg-[#25D366] text-white py-3 font-body text-xs font-semibold uppercase tracking-wider"
                >
                  {t.nav.whatsapp}
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
