"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "./MotionPrimitives";
import { BUSINESS } from "@/data/business";
import { useLanguage } from "./LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 lg:py-28 bg-panel relative overflow-hidden">
      <div className="absolute inset-0 texture-light pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          <Reveal className="w-full lg:w-7/12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-rust" />
              <span className="eyebrow">{t.about.eyebrow}</span>
            </div>
            <h2 className="headline-section text-charcoal mb-6">
              {t.about.heading1}
              <br />
              {t.about.heading2}
            </h2>

            <div className="space-y-4 text-text-secondary font-body body-lg leading-relaxed mb-8">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>

            <div className="flex gap-4 py-5 border-y border-border mb-8">
              <div className="accent-bar" />
              <blockquote className="font-heading text-xl lg:text-2xl font-700 text-charcoal leading-snug">
                &ldquo;{t.about.quote}&rdquo;
              </blockquote>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {t.about.materials.map((mat) => (
                <div
                  key={mat.name}
                  className="bg-white/75 border border-border p-4 hover:border-rust hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="block font-heading text-sm font-800 uppercase tracking-wider text-charcoal">
                    {mat.name}
                  </span>
                  <span className="block font-body text-[11px] text-text-muted mt-1">
                    {mat.desc}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-5/12 relative"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/images/gallery-steel-structure.webp"
                alt={`${BUSINESS.name} custom steel fabrication workshop`}
                width={900}
                height={1125}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/65 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 -left-3 sm:-left-6 bg-obsidian text-white p-5 sm:p-6 shadow-2xl border-l-4 border-rust">
              <span className="block font-heading text-3xl sm:text-4xl font-800 text-amber leading-none">
                {t.about.est} {BUSINESS.foundedYear}
              </span>
              <span className="block font-heading text-[11px] uppercase tracking-[0.2em] text-white/80 mt-1">
                {BUSINESS.address.street} · {BUSINESS.address.city}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
