"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Service Area", href: "#service-area" },
  { label: "Contact", href: "#contact" },
];

// Cut-corner clip path — a small nod to a fabricated steel plate,
// used sparingly on the one primary action.
const CUT_CORNER = "polygon(0 0, 100% 0, 100% 100%, 14px 100%, 0 calc(100% - 14px))";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-[#0A0A0A]/85 backdrop-blur-2xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)] py-1" 
          : "bg-transparent border-b border-transparent py-4"
      }`}
    >
      {/* Top accent line — scales in on scroll */}
      <div
        className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-rust to-[#F59E0B] origin-left transition-transform duration-700 ease-out ${scrolled ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"}`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <a
            href="#"
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust/50 rounded-sm"
          >
            <div className="w-10 h-10 bg-white/5 border border-white/10 rounded flex items-center justify-center overflow-hidden transition-all duration-500 group-hover:scale-105 group-hover:border-rust/50 group-hover:shadow-[0_0_15px_rgba(217,72,20,0.3)]">
              <Image 
                src="/images/logo.jpg" 
                alt="Ajay Enterprises Logo" 
                width={36} 
                height={36} 
                className="object-contain invert contrast-150 mix-blend-screen scale-[1.2]"
              />
            </div>
            <span className="font-heading text-white text-xl font-800 tracking-widest uppercase">
              Ajay Enterprises
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#A0A0A0] hover:text-white text-[12px] font-heading font-700 uppercase tracking-[0.15em] transition-colors relative after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-[2px] after:bg-rust after:transition-all after:duration-300 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust/50 rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: quiet utility icons + one clear CTA */}
          <div className="flex items-center gap-4 lg:gap-5">
            <div className="hidden lg:flex items-center gap-3 pr-4 border-r border-white/10 mr-1">
              <a
                href="https://maps.app.goo.gl/TfvU4nmFBENG8Ln59"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View store on Google Maps"
                title="Store location"
                className="w-9 h-9 flex items-center justify-center text-[#E0E0E0] hover:text-rust transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust/50 rounded-sm"
              >
                <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.242-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </a>

              <a
                href="tel:+919936921634"
                aria-label="Call us at 99369 21634"
                title="99369 21634"
                className="w-9 h-9 hidden sm:flex items-center justify-center text-[#E0E0E0] hover:text-rust transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust/50 rounded-sm"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </a>
            </div>

            {/* Primary CTA — cut corner with liquid glass styling */}
            <a
              href="https://wa.me/916386616267"
              target="_blank"
              rel="noopener noreferrer"
              style={{ clipPath: CUT_CORNER }}
              className="hidden sm:inline-flex items-center gap-2 bg-rust text-white pl-5 pr-6 py-[10px] font-heading text-[12px] font-800 uppercase tracking-widest hover:bg-[#c4401c] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust/50"
            >
              <svg className="w-[17px] h-[17px]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust/50 rounded-sm"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer — animated */}
      <nav
        className={`lg:hidden absolute w-full bg-[#0A0A0A]/95 backdrop-blur-3xl border-t border-white/10 overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
          mobileOpen ? "max-h-[32rem] opacity-100 shadow-2xl" : "max-h-0 opacity-0"
        }`}
        aria-label="Mobile navigation"
      >
        <div className="max-w-7xl mx-auto px-4 pt-4 pb-6">
          <a
            href="https://wa.me/916386616267"
            target="_blank"
            rel="noopener noreferrer"
            style={{ clipPath: CUT_CORNER }}
            className="flex items-center justify-center gap-2 w-full bg-rust text-white py-4 font-heading text-[12px] uppercase font-800 tracking-widest mb-4"
          >
            <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat on WhatsApp
          </a>

          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-4 text-white font-heading font-700 uppercase text-sm tracking-[0.15em] border-b border-white/10 last:border-0 hover:text-rust transition-colors"
            >
              {link.label}
            </a>
          ))}

          <div className="flex items-center gap-6 pt-6 text-[#A0A0A0] text-sm uppercase tracking-widest font-heading font-700">
            <a href="tel:+919936921634" className="hover:text-rust transition-colors flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Us
            </a>

            <a
              href="https://maps.app.goo.gl/TfvU4nmFBENG8Ln59"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-rust transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.242-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Shop
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}