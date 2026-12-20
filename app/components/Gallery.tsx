"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { Reveal } from "./MotionPrimitives";

const PORTFOLIO_IMAGES = [
  { src: "/images/nice-gate.jpg", alt: "Heavy Duty Iron Main Gate", category: "Iron Gates" },
  { src: "/images/gallery-steel-structure.jpg", alt: "Industrial Steel Shed Frame", category: "Steel & Sheds" },
  { src: "/images/gallery-glass-railing.jpg", alt: "Frameless Glass Balcony Railing", category: "Glass & SS" },
  { src: "/images/gallery-aluminium-window.jpg", alt: "Modern Aluminium Sliding Windows", category: "Aluminium" },
  { src: "/images/gallery-iron-gate.jpg", alt: "Designer Iron Entrance Gate", category: "Iron Gates" },
  { src: "/images/gallery-steel-grill.jpg", alt: "Security Window Grill", category: "Grills & Custom" },
  { src: "/images/new-gallery-1.png", alt: "Custom Fabrication Project", category: "Grills & Custom" },
  { src: "/images/new-gallery-2.png", alt: "Precision Steel Work", category: "Steel & Sheds" },
  { src: "/images/new-gallery-3.png", alt: "Finished Installation", category: "Grills & Custom" },
];

const CATEGORIES = ["All", "Iron Gates", "Steel & Sheds", "Glass & SS", "Aluminium", "Grills & Custom"];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const filtered =
    activeCategory === "All"
      ? PORTFOLIO_IMAGES
      : PORTFOLIO_IMAGES.filter((img) => img.category === activeCategory);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-rust" />
              <span className="eyebrow">Portfolio</span>
            </div>
            <h2 className="headline-section text-charcoal mb-3">
              Recent Projects
            </h2>
            <p className="text-text-secondary font-body body-lg max-w-lg">
              Real fabrication &amp; installation work delivered across Gorakhpur, Kushinagar &amp; Deoria.
              Click any photo to view full screen.
            </p>
          </Reveal>

          {/* Animated Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-2 font-heading text-xs font-800 uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active ? "text-white" : "text-charcoal hover:text-rust bg-white/70 border border-border"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="galleryFilterPill"
                      className="absolute inset-0 bg-rust z-0"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filterable Animated Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((img, i) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setLightboxIndex(i)}
                className="group relative aspect-[4/3] overflow-hidden cursor-pointer bg-obsidian shadow-md"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div>
                    <span className="inline-block text-[10px] font-heading font-800 uppercase tracking-[0.2em] text-amber mb-1">
                      {img.category}
                    </span>
                    <h3 className="font-heading text-lg font-700 text-white tracking-wide">
                      {img.alt}
                    </h3>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shrink-0">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0zM11 8v6M8 11h6" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Lightbox
          open={lightboxIndex >= 0}
          close={() => setLightboxIndex(-1)}
          index={lightboxIndex}
          slides={filtered.map((img) => ({ src: img.src, alt: img.alt }))}
        />

        {/* Conversion CTA */}
        <div className="mt-14 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/916386616267?text=Hi%20Ajay%20Enterprises%2C%20I%20saw%20your%20gallery%20and%20want%20more%20design%20photos."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp btn-shine"
          >
            Request More Designs on WhatsApp
          </a>
          <a href="#contact" className="btn-primary btn-shine">
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
