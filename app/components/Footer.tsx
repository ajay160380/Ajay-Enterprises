"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    const hasViewed = sessionStorage.getItem('ajay_has_viewed');
    
    if (!hasViewed) {
      fetch('/api/views', { method: 'POST' })
        .then((res) => res.json())
        .then((data) => {
          if (data.displayViews !== undefined) {
            setViews(data.displayViews);
            sessionStorage.setItem('ajay_has_viewed', 'true');
          }
        })
        .catch(console.error);
    } else {
      fetch('/api/views')
        .then((res) => res.json())
        .then((data) => {
          if (data.displayViews !== undefined) {
            setViews(data.displayViews);
          }
        })
        .catch(console.error);
    }
  }, []);

  return (
    <footer className="relative bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-rust/20 blur-[150px] opacity-30 pointer-events-none" />
      <div className="absolute inset-0 texture-industrial pointer-events-none opacity-40" />

      {/* Top Gradient Accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-rust to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20 pb-10">
        
        {/* Pre-footer CTA */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-16 mb-16 border-b border-white/10">
          <div>
            <h3 className="font-heading text-3xl md:text-4xl font-800 text-white mb-2 uppercase tracking-wide">
              Ready to forge <span className="text-transparent bg-clip-text bg-gradient-to-r from-rust to-[#F59E0B]">your vision?</span>
            </h3>
            <p className="text-steel font-body text-base max-w-md">
              Let's build something extraordinary. Get in touch for a consultation and custom quote.
            </p>
          </div>
          <a
            href="https://wa.me/916386616267"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3 bg-rust text-white px-8 py-4 font-heading text-[13px] font-800 uppercase tracking-widest overflow-hidden transition-all hover:bg-white hover:text-charcoal"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 16px 100%, 0 calc(100% - 16px))" }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Start a Project
          </a>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-5 pr-0 lg:pr-12">
            <a href="#" className="inline-flex items-center gap-4 mb-6 group">
              <div className="w-12 h-12 bg-white/5 border border-white/10 rounded flex items-center justify-center overflow-hidden transition-all duration-500 group-hover:border-rust/50 group-hover:shadow-[0_0_20px_rgba(217,72,20,0.3)]">
                <Image 
                  src="/images/logo.jpg" 
                  alt="Ajay Enterprises Logo" 
                  width={44} 
                  height={44} 
                  className="object-contain invert contrast-150 mix-blend-screen scale-[1.2]" 
                />
              </div>
              <span className="font-heading text-white text-xl font-800 tracking-widest uppercase">
                Ajay Enterprises
              </span>
            </a>
            <p className="text-steel font-body text-[15px] leading-relaxed mb-8">
              Three decades of relentless engineering and trust in Gorakhpur. Specializing in heavy-duty custom iron, steel, glass, and premium aluminium fabrication for both residential sanctuaries and industrial powerhouses.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3 mb-10 pt-2">
              <div className="w-5 h-[2px] bg-rust shrink-0"></div>
              <h4 className="font-heading text-white text-xs font-800 uppercase tracking-[0.2em] m-0">
                Navigation
              </h4>
            </div>
            <nav className="flex flex-col gap-5">
              {["Services", "About", "Gallery", "Service Area", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(" ", "-")}`}
                  className="font-body text-steel text-[15px] hover:text-white transition-all w-max relative group flex items-center gap-2"
                >
                  <span className="w-0 h-[1px] bg-rust transition-all duration-300 group-hover:w-3"></span>
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-10 pt-2">
              <div className="w-5 h-[2px] bg-rust shrink-0"></div>
              <h4 className="font-heading text-white text-xs font-800 uppercase tracking-[0.2em] m-0">
                Reach Out
              </h4>
            </div>
            <div className="space-y-5 font-body text-steel text-[15px]">
              
              <a href="tel:+919936921634" className="flex items-center gap-3 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-rust group-hover:text-rust transition-all">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                +91 99369 21634
              </a>

              <a href="https://wa.me/916386616267" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#25D366] group-hover:text-[#25D366] transition-all">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                +91 63866 16267
              </a>
              
              <a href="mailto:arunkumar0000p@gmail.com" className="flex items-center gap-3 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-rust group-hover:text-rust transition-all">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                arunkumar0000p@gmail.com
              </a>

            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 relative">
          <div className="flex items-center gap-3">
            <p className="font-body text-steel/60 text-sm">
              &copy; {currentYear} Ajay Enterprises. All rights reserved.
            </p>
            {/* Super stealthy view counter styled like a version number */}
            {views !== null && (
              <span className="font-body text-[10px] text-steel/20 hover:text-steel/80 transition-colors select-none cursor-default">
                v{views}
              </span>
            )}
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-8">
            <a
              href="#"
              className="font-heading text-steel hover:text-rust text-[11px] font-800 uppercase tracking-widest transition-colors flex items-center gap-2"
            >
              Back to Top 
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
