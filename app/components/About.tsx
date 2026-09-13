"use client";

import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-panel relative overflow-hidden">
      <div className="absolute inset-0 texture-light pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
          {/* Left: Story — 60% */}
          <div className="w-full lg:w-7/12">
            <span className="eyebrow block mb-4">Our Story</span>
            <h2 className="headline-section text-charcoal mb-8">
              Three Decades of<br />Building Trust
            </h2>

            <div className="space-y-5 text-text-secondary font-body body-lg leading-relaxed mb-10">
              <p>
                Established over three decades ago, Ajay Enterprises started with a simple mission: to provide the people of Gorakhpur with structural fabrication they can trust with their lives and businesses.
              </p>
              <p>
                Today, we have expanded our expertise from heavy iron gates and structural steel to modern aluminium profiles and frameless glass facades. Whether it&apos;s a massive industrial warehouse shed or an elegant balcony railing for a new home, our commitment to precision, strength, and durability remains unmatched.
              </p>
            </div>

            {/* Pull quote — editorial accent */}
            <div className="flex gap-4 py-6 border-t border-b border-border">
              <div className="accent-bar h-auto self-stretch" />
              <blockquote className="font-heading text-xl lg:text-2xl font-700 text-charcoal leading-snug tracking-tight">
                Every weld, every joint, every cut — executed with the precision our customers have relied on for 30 years.
              </blockquote>
            </div>

            {/* Material capabilities — inline, not cards */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {["Iron", "Steel", "Glass", "Aluminium"].map((mat) => (
                <div key={mat} className="text-center py-3 border border-border">
                  <span className="font-heading text-sm font-700 uppercase tracking-[0.12em] text-charcoal">
                    {mat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image — 40%, slightly overflows */}
          <div className="w-full lg:w-5/12 relative">
            <div className="relative aspect-[3/4] w-full lg:translate-x-4 overflow-hidden">
              <Image
                src="/images/gallery-steel-structure.jpg"
                alt="Ajay Enterprises workshop and fabrication"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            {/* Caption below image */}
            <p className="mt-3 text-text-muted font-body text-xs tracking-wide uppercase lg:translate-x-4">
              Heavy steel fabrication — Ajay Enterprises Workshop
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
