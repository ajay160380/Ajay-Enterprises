"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./MotionPrimitives";
import { BUSINESS, whatsappLink } from "@/data/business";
import { useLanguage } from "./LanguageContext";

const Lightbox = dynamic(() => import("./GalleryLightbox"), { ssr: false });

const PORTFOLIO_IMAGES = [
  { src: "/images/nice-gate.webp", alt: "Custom Iron Main Gate", category: "Iron Gates", width: 1200, height: 896 },
  { src: "/images/gallery-steel-structure.webp", alt: "Structural Steel Shed Frame", category: "Steel & Sheds", width: 1200, height: 896 },
  { src: "/images/gallery-glass-railing.webp", alt: "Glass Balcony Railing", category: "Glass & SS", width: 1200, height: 896 },
  { src: "/images/gallery-aluminium-window.webp", alt: "Aluminium Sliding Windows", category: "Aluminium", width: 1200, height: 896 },
  { src: "/images/gallery-iron-gate.webp", alt: "Iron Entrance Gate", category: "Iron Gates", width: 1024, height: 591 },
  { src: "/images/gallery-steel-grill.webp", alt: "Security Window Grill", category: "Grills & Custom", width: 1024, height: 768 },
  { src: "/images/new-gallery-1.webp", alt: "Custom Fabrication Work", category: "Grills & Custom", width: 1024, height: 472 },
  { src: "/images/new-gallery-2.webp", alt: "Precision Steel Work", category: "Steel & Sheds", width: 1024, height: 768 },
  { src: "/images/new-gallery-3.webp", alt: "Finished Gate Installation", category: "Grills & Custom", width: 576, height: 1024 },
];

const CATEGORIES = ["All", "Iron Gates", "Steel & Sheds", "Glass & SS", "Aluminium", "Grills & Custom"];

export default function Gallery() {
  const { t } = useLanguage();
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
              <span className="eyebrow">{t.gallery.eyebrow}</span>
            </div>
            <h2 className="headline-section text-charcoal mb-3">
              {t.gallery.heading}
            </h2>
            <p className="text-text-secondary font-body body-lg max-w-lg">
              {t.gallery.subtitle}
            </p>
          </Reveal>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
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

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((img, i) => (
              <motion.button
                key={img.src}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setLightboxIndex(i)}
                className="group relative aspect-[4/3] overflow-hidden cursor-pointer bg-obsidian shadow-md text-left"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent opacity-75 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="inline-block text-[10px] font-heading font-800 uppercase tracking-[0.2em] text-amber mb-1">
                    {img.category}
                  </span>
                  <h3 className="font-heading text-lg font-700 text-white tracking-wide">
                    {img.alt}
                  </h3>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {lightboxIndex >= 0 && (
          <Lightbox
            open={lightboxIndex >= 0}
            close={() => setLightboxIndex(-1)}
            index={lightboxIndex}
            slides={filtered.map((img) => ({ src: img.src, alt: img.alt }))}
          />
        )}

        <div className="mt-14 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={whatsappLink(
              `Hi ${BUSINESS.name}, I saw your gallery and want to see more fabrication designs.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp btn-shine"
          >
            {t.gallery.moreDesigns}
          </a>
          <a href="#contact" className="btn-primary btn-shine">
            {t.gallery.startProject}
          </a>
        </div>
      </div>
    </section>
  );
}
