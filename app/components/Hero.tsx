"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.12]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#0B0B0D]"
    >
      {/* Full-Bleed Atmospheric Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <Image
          src="/images/hero-worker-grinding.jpg"
          alt="Ajay Enterprises Gorakhpur — heavy steel and metal fabrication workshop"
          fill
          priority
          className="object-cover object-[72%_center] animate-kenburns"
          sizes="100vw"
          quality={95}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/72 to-[#0B0B0D]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-[#0B0B0D]/45" />
      </motion.div>

      {/* Main Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-28 pb-24 lg:pt-36 lg:pb-28"
      >
        <div className="max-w-2xl">
          {/* Minimal Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-8 h-[1.5px] bg-rust" />
            <span className="font-body text-[11px] font-medium tracking-[0.26em] uppercase text-white/75">
              Gorakhpur · Since 2006
            </span>
          </motion.div>

          {/* Clean Display Headline */}
          <h1 className="font-heading text-[3.4rem] sm:text-7xl lg:text-[6.2rem] font-800 text-white tracking-[-0.02em] leading-[0.95] uppercase mb-6">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              Built Strong.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-[#F0A83C] via-[#E06A2B] to-rust"
            >
              Crafted to Last.
            </motion.span>
          </h1>

          {/* Short, Breathable Subhead */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/75 text-base sm:text-lg font-body leading-relaxed max-w-lg mb-10"
          >
            Custom iron gates, grills, aluminium windows, glass railings &amp; steel
            sheds — built and installed across Gorakhpur, Kushinagar &amp; Deoria.
          </motion.p>

          {/* Clean Dual Actions (Not 3 Cluttered Boxes) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="https://wa.me/916386616267?text=Hello%20Ajay%20Enterprises%2C%20I%20need%20a%20free%20quote%20for%20my%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-rust hover:bg-rust-dark text-white px-7 py-3.5 font-body text-sm font-semibold tracking-wide shadow-[0_12px_32px_rgba(209,74,31,0.35)] transition-all duration-300 hover:-translate-y-0.5"
            >
              Get Free Quote
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#gallery"
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/20 text-white px-7 py-3.5 font-body text-sm font-medium tracking-wide backdrop-blur-sm transition-all duration-300"
            >
              Explore Work
            </a>
          </motion.div>

          {/* Quiet Trust Line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 text-white/55 text-xs font-body tracking-wide"
          >
            <span>20+ Years Experience</span>
            <span className="text-white/25">·</span>
            <span>1000+ Projects Delivered</span>
            <span className="text-white/25">·</span>
            <a
              href="https://maps.app.goo.gl/TfvU4nmFBENG8Ln59"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Siktaur, Khorabar, Gorakhpur
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
