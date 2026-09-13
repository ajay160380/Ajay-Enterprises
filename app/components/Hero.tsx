"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[95vh] flex items-center overflow-hidden bg-charcoal">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-worker-grinding.jpg"
          alt="Ajay Enterprises Workshop - structural steel fabrication"
          fill
          priority
          className="object-cover object-[70%_center]"
          sizes="100vw"
          quality={100}
        />
        {/* Massive dark gradient from left to right for text legibility */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/70 to-transparent"
        />
        {/* Subtle vignette from bottom */}
        <div 
          className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80"
        />
        {/* Texture overlay */}
        <div className="absolute inset-0 texture-industrial mix-blend-overlay opacity-30 pointer-events-none" />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-32 pb-24 lg:pt-40 lg:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-[2px] bg-rust" />
            <span className="eyebrow text-rust tracking-[0.3em] font-800">ESTABLISHED 1994</span>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-[5.5rem] font-800 text-white tracking-tight leading-[1.05] mb-8" style={{ textShadow: "0 10px 40px rgba(0,0,0,0.5)" }}>
            Precision Metal &<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rust to-[#F59E0B]">
              Glass Fabrication.
            </span>
          </h1>

          {/* Supporting line */}
          <div className="flex items-start gap-6 mb-14">
            <div className="w-1 h-20 bg-rust/50 mt-1 shrink-0" />
            <p className="text-[#E0E0E0] text-lg sm:text-xl font-body leading-relaxed max-w-xl">
              Three decades of trusted industrial and residential metalwork in Gorakhpur. Built for strength, engineered to last.
            </p>
          </div>

          {/* Premium CTAs */}
          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
            <a 
              href="#contact" 
              className="group flex items-center justify-center gap-3 bg-rust text-white px-8 py-4.5 rounded-sm font-heading text-sm font-800 uppercase tracking-[0.15em] hover:bg-[#c4401c] hover:shadow-[0_0_30px_rgba(217,72,20,0.4)] transition-all w-full sm:w-auto"
            >
              Request a Quote
              <svg className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            
            <a 
              href="#gallery" 
              className="group flex items-center justify-center gap-3 bg-white/5 backdrop-blur-sm border border-white/20 text-white px-8 py-4.5 rounded-sm font-heading text-sm font-800 uppercase tracking-[0.15em] hover:bg-white hover:text-charcoal transition-all duration-300 w-full sm:w-auto"
            >
              Explore Our Work
            </a>
          </div>

          {/* Trust indicator */}
          <div className="mt-16 flex items-center gap-4 opacity-70">
            <div className="flex -space-x-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#111] bg-charcoal flex items-center justify-center">
                  <svg className="w-5 h-5 text-rust" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
              ))}
            </div>
            <p className="text-sm font-heading font-700 text-white tracking-widest uppercase">
              1000+ Completed Projects
            </p>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
