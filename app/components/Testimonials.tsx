"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/data/testimonials";
import { BUSINESS } from "@/data/business";
import { Reveal } from "./MotionPrimitives";

export default function Testimonials() {
  if (TESTIMONIALS.length === 0) {
    return (
      <section className="py-16 lg:py-20 bg-panel relative border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-shine"
            >
              See our Google reviews ↗
            </a>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 lg:py-28 bg-panel relative overflow-hidden">
      <div className="absolute inset-0 texture-light pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="mb-14 text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-10 h-[2px] bg-rust" />
            <span className="eyebrow">Client Reviews</span>
            <div className="w-10 h-[2px] bg-rust" />
          </div>
          <h2 className="headline-section text-charcoal mb-3">
            What Our Clients Say
          </h2>
          <p className="text-text-secondary font-body body-lg">
            Trusted by families, builders &amp; shop owners across Purvanchal for over{" "}
            {BUSINESS.yearsInBusiness} years.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, i) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-border p-8 flex flex-col justify-between hover:border-rust hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 relative"
            >
              <div>
                <div className="text-amber text-base tracking-widest mb-4">★★★★★</div>
                <p className="text-charcoal font-body text-[15px] leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3 pt-5 border-t border-border">
                <div className="w-10 h-10 bg-obsidian text-amber font-heading font-800 text-lg flex items-center justify-center shrink-0">
                  {item.author.charAt(0)}
                </div>
                <div>
                  <p className="font-heading text-sm font-800 text-charcoal uppercase tracking-wide">
                    {item.author}
                  </p>
                  <p className="font-body text-text-muted text-xs">{item.context}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
