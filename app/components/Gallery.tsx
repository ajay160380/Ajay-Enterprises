"use client";

import Image from "next/image";
import { useState } from "react";

const CATEGORIES = ["All", "Gates & Grills", "Glass & Aluminium", "Structural & Stairs"];

const GALLERY_ITEMS = [
  {
    src: "/images/hero.jpg",
    alt: "Ornate wrought iron gate",
    label: "Iron Gates",
    category: "Gates & Grills",
  },
  {
    src: "/images/gallery-steel-grill.jpg",
    alt: "Decorative steel window grills",
    label: "Steel Grills",
    category: "Gates & Grills",
  },
  {
    src: "/images/gallery-aluminium-window.jpg",
    alt: "Modern aluminium window frames with glass panels",
    label: "Aluminium Windows",
    category: "Glass & Aluminium",
  },
  {
    src: "/images/gallery-glass-railing.jpg",
    alt: "Glass railing with stainless steel posts",
    label: "Glass Railings",
    category: "Glass & Aluminium",
  },
  {
    src: "/images/gallery-steel-structure.jpg",
    alt: "Steel structural framework being fabricated",
    label: "Structural Steel",
    category: "Structural & Stairs",
  },
  {
    src: "/images/nice-gate.jpg",
    alt: "Premium custom iron gate",
    label: "Custom Gates",
    category: "Gates & Grills",
  },
  {
    src: "/images/new-gallery-1.png",
    alt: "Frosted glass balcony railing with horizontal lines",
    label: "Glass Railings",
    category: "Glass & Aluminium",
  },
  {
    src: "/images/new-gallery-2.png",
    alt: "Decorative glass balcony railing with floral patterns",
    label: "Designer Glass",
    category: "Glass & Aluminium",
  },
  {
    src: "/images/new-gallery-3.png",
    alt: "Yellow painted spiral iron staircase",
    label: "Iron Stairs",
    category: "Structural & Stairs",
  },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxItem, setLightboxItem] = useState<{src: string, alt: string} | null>(null);

  const filteredItems = activeCategory === "All" 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-white border-b border-steel/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <span className="font-heading text-rust text-sm font-bold tracking-widest uppercase block mb-2">Our Work</span>
          <h2 className="text-section-title text-charcoal">Project Gallery</h2>
          <div className="h-1 w-16 bg-charcoal rounded-full mx-auto mt-4" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full font-heading font-bold uppercase text-sm tracking-wide transition-all ${
                activeCategory === category 
                  ? "bg-charcoal text-white shadow-md scale-105" 
                  : "bg-off-white text-charcoal-light hover:bg-steel/10 hover:text-charcoal border border-steel/20"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Clean Symmetric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <button
              key={item.src}
              onClick={() => setLightboxItem(item)}
              className="group relative overflow-hidden rounded-xl clean-shadow focus:outline-none focus:ring-2 focus:ring-rust block w-full text-left"
              aria-label={`View ${item.label}`}
            >
              <div className="relative w-full aspect-[4/3] bg-off-white">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                
                {/* Clean Label appearing on hover */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-heading text-white text-lg font-bold tracking-wide">
                    {item.label}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[60] bg-charcoal/95 backdrop-blur-sm flex items-center justify-center p-4 lg:p-12"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setLightboxItem(null)}
            className="absolute top-8 right-8 text-off-white hover:text-white bg-charcoal-light p-2 rounded-full transition-colors z-10"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div
            className="relative w-full max-w-5xl aspect-[4/3] sm:aspect-video bg-black rounded-xl overflow-hidden clean-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxItem.src}
              alt={lightboxItem.alt}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      )}
    </section>
  );
}
