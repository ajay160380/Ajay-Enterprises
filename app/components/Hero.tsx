"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BUSINESS, whatsappLink } from "@/data/business";
import { useLanguage } from "./LanguageContext";

export default function Hero() {
  const { t } = useLanguage();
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
      {/* Background — parallax & Ken Burns disabled on mobile/reduced-motion via CSS */}
      <motion.div
        style={{ y: bgY }}
        className="hero-parallax-layer absolute inset-0 z-0"
      >
        <Image
          src="/images/hero-worker-grinding.webp"
          alt={`${BUSINESS.name} ${BUSINESS.address.city} — custom steel and metal fabrication workshop`}
          width={1376}
          height={768}
          priority
          className="w-full h-full object-cover object-[72%_center] animate-kenburns"
          sizes="100vw"
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/72 to-[#0B0B0D]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-[#0B0B0D]/45" />
      </motion.div>

      <motion.div
        style={{ opacity: contentOpacity }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-28 pb-24 lg:pt-36 lg:pb-28"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-8 h-[1.5px] bg-rust" />
            <span className="font-body text-[11px] font-medium tracking-[0.26em] uppercase text-white/75">
              {t.hero.eyebrow} {BUSINESS.foundedYear}
            </span>
          </motion.div>

          <h1 className="font-heading text-[3.2rem] sm:text-7xl lg:text-[6.2rem] font-800 text-white tracking-[-0.02em] leading-[0.95] uppercase mb-6">
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              {t.hero.line1}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-[#F0A83C] via-[#E06A2B] to-rust"
            >
              {t.hero.line2}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/78 text-base sm:text-lg font-body leading-relaxed max-w-lg mb-10"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href={whatsappLink(
                `Hello ${BUSINESS.name}, I need a quote for custom fabrication work.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-rust hover:bg-rust-dark text-white px-7 py-3.5 font-body text-sm font-semibold tracking-wide shadow-[0_12px_32px_rgba(209,74,31,0.35)] transition-all duration-300 hover:-translate-y-0.5"
            >
              {t.hero.ctaPrimary}
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#gallery"
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/20 text-white px-7 py-3.5 font-body text-sm font-medium tracking-wide backdrop-blur-sm transition-all duration-300"
            >
              {t.hero.ctaSecondary}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 text-white/60 text-xs font-body tracking-wide"
          >
            <span>
              {BUSINESS.yearsInBusiness}+ {t.hero.yearsLabel}
            </span>
            <span className="text-white/25">·</span>
            <span>{BUSINESS.projectCount}+ Projects Delivered</span>
            <span className="text-white/25">·</span>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              {BUSINESS.address.street}, {BUSINESS.address.city}
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
