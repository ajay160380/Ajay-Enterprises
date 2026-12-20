"use client";

import { motion } from "framer-motion";
import { Reveal } from "./MotionPrimitives";
import { useLanguage } from "./LanguageContext";

const STEP_ICONS = [
  <svg key="1" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>,
  <svg key="2" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>,
  <svg key="3" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>,
  <svg key="4" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>,
];

export default function Process() {
  const { t } = useLanguage();

  return (
    <section id="process" className="py-20 lg:py-28 bg-obsidian relative overflow-hidden">
      <div className="absolute inset-0 texture-industrial opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="mb-16 text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-10 h-[2px] bg-rust" />
            <span className="eyebrow">{t.process.eyebrow}</span>
            <div className="w-10 h-[2px] bg-rust" />
          </div>
          <h2 className="headline-section text-white mb-4">
            {t.process.heading}
          </h2>
          <p className="text-steel font-body body-lg">{t.process.subtitle}</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 relative">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block absolute top-[58px] left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-rust via-amber to-rust origin-left z-0 opacity-60"
          />

          {t.process.steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 group"
            >
              <div className="bg-panel-dark/90 backdrop-blur-sm border border-white/10 p-7 h-full transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-rust relative overflow-hidden">
                <div className="flex items-center justify-between mb-7">
                  <div className="w-14 h-14 bg-obsidian border border-white/15 flex items-center justify-center text-amber group-hover:bg-rust group-hover:text-white group-hover:border-rust transition-all duration-300">
                    {STEP_ICONS[i]}
                  </div>
                  <span className="font-heading text-4xl font-800 text-white/15 group-hover:text-rust/60 transition-colors">
                    {step.num}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-800 text-white uppercase tracking-wide mb-2.5">
                  {step.title}
                </h3>
                <p className="text-steel font-body text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
