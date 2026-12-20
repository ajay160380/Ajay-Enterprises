"use client";

import { motion } from "framer-motion";
import { Reveal } from "./MotionPrimitives";

const ZONES = [
  {
    city: "Gorakhpur",
    badge: "Workshop HQ",
    desc: "Main command center & heavy fabrication workshop at Siktaur, Khorabar. Fast site visits & same-week consultations.",
    featured: true,
  },
  {
    city: "Kushinagar",
    badge: "Active Zone",
    desc: "Commercial steel sheds, warehouses, main gates, grills & aluminium window installations.",
    featured: false,
  },
  {
    city: "Deoria",
    badge: "Active Zone",
    desc: "Custom architectural metalwork, luxury gates, glass railings & toughened glass partitions.",
    featured: false,
  },
  {
    city: "Purvanchal Districts",
    badge: "On Demand",
    desc: "Maharajganj, Siddharthnagar, Basti, Sant Kabir Nagar & all surrounding areas.",
    featured: false,
  },
];

export default function ServiceArea() {
  return (
    <section id="service-area" className="py-20 lg:py-28 bg-bg relative overflow-hidden">
      <div className="absolute inset-0 texture-light pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left intro */}
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-rust" />
              <span className="eyebrow">Service Zones</span>
            </div>
            <h2 className="headline-section text-charcoal mb-5">
              Serving All Across Purvanchal
            </h2>
            <p className="text-text-secondary font-body body-lg leading-relaxed mb-8">
              Based in Siktaur, Khorabar (Gorakhpur), our fabrication &amp; installation
              teams travel across nearby districts for both home and commercial projects.
            </p>
            <a
              href="https://maps.app.goo.gl/TfvU4nmFBENG8Ln59"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-shine"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.242-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Open Workshop Map
            </a>
          </Reveal>

          {/* Right zone cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ZONES.map((zone, i) => (
              <motion.div
                key={zone.city}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`p-7 border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  zone.featured
                    ? "bg-obsidian text-white border-rust shadow-lg"
                    : "bg-white text-charcoal border-border hover:border-rust"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`font-heading text-[10px] font-800 uppercase tracking-[0.2em] px-2.5 py-1 ${
                      zone.featured
                        ? "bg-rust text-white"
                        : "bg-panel text-rust"
                    }`}
                  >
                    {zone.badge}
                  </span>
                  <svg
                    className={`w-5 h-5 ${zone.featured ? "text-amber" : "text-rust"}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.242-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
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
