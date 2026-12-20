"use client";

import { CountUp } from "./MotionPrimitives";

const STATS = [
  { value: 20, suffix: "+", label: "Years Experience" },
  { value: 1000, suffix: "+", label: "Projects Delivered" },
  { value: 7, suffix: "+", label: "Cities Served" },
  { value: 100, suffix: "%", label: "Custom Fabrication" },
];

const TICKER_ITEMS = [
  "Iron Main Gates",
  "Security Grills & Jali",
  "Structural Steel Sheds",
  "Aluminium Sliding Windows",
  "Toughened Glass Railings",
  "Stainless Steel Railings",
  "Glass Partitions & Doors",
  "Commercial Fabrication",
  "Free Site Measurement",
];

export default function TrustStrip() {
  return (
    <section className="relative z-20 bg-obsidian border-y border-white/10">
      {/* Animated Stats Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/10">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="py-7 lg:py-9 px-4 sm:px-8 text-center lg:text-left flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4"
            >
              <span className="font-heading text-4xl sm:text-5xl font-800 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/65 tracking-tight leading-none">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </span>
              <span className="font-heading text-[11px] sm:text-xs font-700 uppercase tracking-[0.18em] text-amber/90 leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Smooth Continuous Marquee Ticker */}
      <div className="bg-rust text-white py-3 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-10">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10 shrink-0">
              <span className="font-heading text-sm font-800 uppercase tracking-[0.2em]">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rotate-45 bg-amber" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
