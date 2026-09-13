"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const PORTFOLIO_IMAGES = [
  { src: "/images/gallery-steel-structure.jpg", alt: "Industrial Steel Shed Frame", category: "Structural Steel" },
  { src: "/images/nice-gate.jpg", alt: "Heavy Duty Iron Main Gate", category: "Iron Gates" },
  { src: "/images/gallery-glass-railing.jpg", alt: "Frameless Glass Balcony Railing", category: "Glass & SS" },
  { src: "/images/gallery-aluminium-window.jpg", alt: "Modern Aluminium Sliding Windows", category: "Aluminium" },
  { src: "/images/new-gallery-1.png", alt: "Custom Fabrication Work", category: "Custom Work" },
  { src: "/images/new-gallery-2.png", alt: "Precision Steel Work", category: "Steel Work" },
  { src: "/images/new-gallery-3.png", alt: "Finished Installation", category: "Installation" },
  { src: "/images/gallery-steel-grill.jpg", alt: "Security Window Grill", category: "Iron Grills" },
];

export default function Gallery() {
  const [index, setIndex] = useState(-1);

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-bg relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 lg:mb-16">
          <h2 className="headline-section text-charcoal mb-4">
            Recent Projects
          </h2>
          <p className="text-text-secondary font-body body-lg max-w-lg">
            A selection of our fabrication and installation work across Gorakhpur, Kushinagar, and Deoria.
          </p>
        </div>

        {/* Grid with varied aspect ratios */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-3">
          {PORTFOLIO_IMAGES.map((img, i) => {
            // Vary heights: first and sixth are tall, rest standard
            const isTall = i === 0 || i === 5;
            return (
              <div
                key={i}
                className={`group relative overflow-hidden cursor-pointer ${
                  isTall ? "row-span-2" : ""
                }`}
                style={{ minHeight: isTall ? "420px" : "200px" }}
                onClick={() => setIndex(i)}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-all duration-500 group-hover:scale-[1.04] group-hover:saturate-[1.1]"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Hover overlay — subtle, no icon */}
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-3 lg:p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <span className="font-heading text-xs font-700 text-off-white uppercase tracking-wider">
                      {img.category}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <Lightbox
          open={index >= 0}
          close={() => setIndex(-1)}
          index={index}
          slides={PORTFOLIO_IMAGES.map(img => ({ src: img.src, alt: img.alt }))}
        />

        {/* CTA */}
        <div className="mt-12 text-center">
          <a href="#contact" className="btn-primary">
            Discuss Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
