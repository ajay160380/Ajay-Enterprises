"use client";

import { motion } from "framer-motion";
import { Reveal } from "./MotionPrimitives";
import { useLanguage } from "./LanguageContext";

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="py-20 lg:py-28 bg-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          <Reveal className="w-full lg:w-5/12 lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-rust" />
              <span className="eyebrow">{t.why.eyebrow}</span>
            </div>
            <h2 className="headline-section text-charcoal mb-5">
              {t.why.heading1}
              <br />
              {t.why.heading2}
            </h2>
            <p className="text-text-secondary font-body body-lg leading-relaxed mb-8">
              {t.why.subtitle}
            </p>
            <a href="#contact" className="btn-primary btn-shine">
              {t.why.cta}
            </a>
          </Reveal>

          <div className="w-full lg:w-7/12">
            {t.why.reasons.map((reason, i) => (
              <motion.div
                key={reason.num}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`group py-7 lg:py-8 transition-colors hover:bg-white/60 px-4 -mx-4 rounded-sm ${
                  i < t.why.reasons.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div className="flex gap-5 items-start">
                  <span className="font-heading text-base font-800 text-rust bg-rust/10 border border-rust/25 px-2.5 py-1 tracking-wider shrink-0 group-hover:bg-rust group-hover:text-white transition-colors">
                    {reason.num}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl lg:text-2xl font-800 text-charcoal uppercase tracking-tight mb-1.5">
                      {reason.title}
                    </h3>
                    <p className="text-text-secondary font-body text-[15px] leading-relaxed max-w-lg">
                      {reason.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
