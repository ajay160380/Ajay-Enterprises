"use client";

import { CountUp } from "./MotionPrimitives";
import { BUSINESS } from "@/data/business";
import { useLanguage } from "./LanguageContext";

const TICKER_ITEMS = [
  "Iron Main Gates",
  "Security Grills & Jali",
  "Structural Steel Sheds",
  "Aluminium Windows",
  "Toughened Glass Railings",
  "Stainless Steel Railings",
  "Custom Fabrication",
  "On-Site Measurement",
];

export default function TrustStrip() {
  const { t } = useLanguage();

  const stats = [
    { value: BUSINESS.yearsInBusiness, suffix: "+", label: t.stats.years },
    { value: BUSINESS.projectCount, suffix: "+", label: "Projects Delivered" },
    { value: BUSINESS.serviceAreas.length, suffix: "+", label: t.stats.cities },
    { value: 100, suffix: "%", label: t.stats.custom },
  ];

  return (
    <section className="relative z-20 bg-obsidian border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/10">
          {stats.map((stat) => (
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

      {/* Marquee hidden on mobile (<768px) and respects prefers-reduced-motion */}
      <div className="hidden md:block bg-rust text-white py-3 overflow-hidden select-none">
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
