"use client";

import BrandLogo from "./BrandLogo";
import { BUSINESS, whatsappLink } from "@/data/business";
import { useLanguage } from "./LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-obsidian overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-16 pb-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-14 mb-14 border-b border-white/10">
          <div>
            <h3 className="font-heading text-3xl md:text-4xl font-800 text-white uppercase tracking-wide mb-2">
              {t.footer.ctaTitle1}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rust to-amber">
                {t.footer.ctaTitle2}
              </span>
            </h3>
            <p className="text-steel font-body text-sm sm:text-base">
              {t.footer.ctaSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappLink(
                `Hi ${BUSINESS.name}, I want to discuss custom fabrication work.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp btn-shine"
            >
              {t.footer.whatsappQuote}
            </a>
            <a href={`tel:${BUSINESS.primaryPhone.raw}`} className="btn-primary btn-shine">
              {t.footer.callNow}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-5 lg:pr-10">
            <a href="#" className="inline-block mb-5">
              <BrandLogo size="footer" />
            </a>
            <p className="text-steel font-body text-sm leading-relaxed">
              {t.footer.about}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-heading text-white text-xs font-800 uppercase tracking-[0.22em] mb-5 flex items-center gap-2.5">
              <span className="w-4 h-[2px] bg-rust" />
              {t.footer.quickLinks}
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: t.nav.services, href: "#services" },
                { label: t.nav.process, href: "#process" },
                { label: t.nav.gallery, href: "#gallery" },
                { label: t.nav.about, href: "#about" },
                { label: t.nav.areas, href: "#service-area" },
                { label: t.nav.contact, href: "#contact" },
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
              {t.footer.directContact}
            </h4>
            <div className="space-y-3 font-body text-sm text-steel">
              <a
                href={`tel:${BUSINESS.primaryPhone.raw}`}
                className="block hover:text-white transition-colors"
              >
                {BUSINESS.primaryPhone.display}
              </a>
              <a
                href={`https://wa.me/${BUSINESS.whatsapp.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#25D366] transition-colors"
              >
                WhatsApp: {BUSINESS.whatsapp.display}
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="block hover:text-white transition-colors"
              >
                {BUSINESS.email}
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-amber transition-colors"
              >
                {BUSINESS.address.short}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-14 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-steel/70 text-xs">
            &copy; {currentYear} {BUSINESS.name}, {BUSINESS.address.city}.{" "}
            {t.footer.rights}
          </p>
          <a
            href="#"
            className="font-heading text-steel hover:text-rust text-[11px] font-800 uppercase tracking-[0.2em] transition-colors"
          >
            {t.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
