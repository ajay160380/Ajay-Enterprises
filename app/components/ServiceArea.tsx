"use client";

import { motion } from "framer-motion";
import { Reveal } from "./MotionPrimitives";
import { BUSINESS } from "@/data/business";
import { useLanguage } from "./LanguageContext";

export default function ServiceArea() {
  const { t } = useLanguage();

  const zones = [
    {
      city: BUSINESS.address.city,
      badge: "HQ",
      desc: `${BUSINESS.address.street}, ${BUSINESS.address.city} — main fabrication workshop.`,
      featured: true,
    },
    {
      city: "Kushinagar",
      badge: "Active",
      desc: "Gates, grills, sheds, windows & railing fabrication and installation.",
      featured: false,
    },
    {
      city: "Deoria",
      badge: "Active",
      desc: "Custom architectural metalwork, glass railings & steel structures.",
      featured: false,
    },
    {
      city: "Nearby Cities",
      badge: "On Request",
      desc: BUSINESS.serviceAreas.slice(3).join(", "),
      featured: false,
    },
  ];

  return (
    <section id="service-area" className="py-20 lg:py-28 bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-rust" />
              <span className="eyebrow">{t.areas.eyebrow}</span>
            </div>
            <h2 className="headline-section text-charcoal mb-5">
              {t.areas.heading}
            </h2>
            <p className="text-text-secondary font-body body-lg leading-relaxed mb-8">
              {t.areas.subtitle}
            </p>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-shine"
            >
              {t.areas.openMap}
            </a>
          </Reveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {zones.map((zone, i) => (
              <motion.div
                key={zone.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`p-7 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  zone.featured
                    ? "bg-obsidian text-white border-rust shadow-lg"
                    : "bg-white text-charcoal border-border hover:border-rust"
                }`}
              >
                <span
                  className={`inline-block font-heading text-[10px] font-800 uppercase tracking-[0.2em] px-2.5 py-1 mb-3 ${
                    zone.featured ? "bg-rust text-white" : "bg-panel text-rust"
                  }`}
                >
                  {zone.badge}
                </span>
                <h3
                  className={`font-heading text-2xl font-800 uppercase tracking-wide mb-2 ${
                    zone.featured ? "text-white" : "text-charcoal"
                  }`}
                >
                  {zone.city}
                </h3>
                <p
                  className={`font-body text-sm leading-relaxed ${
                    zone.featured ? "text-white/75" : "text-text-secondary"
                  }`}
                >
                  {zone.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
