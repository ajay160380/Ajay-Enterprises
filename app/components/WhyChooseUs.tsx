"use client";

import { motion } from "framer-motion";
import { Reveal } from "./MotionPrimitives";

const REASONS = [
  {
    num: "01",
    title: "20+ Years, Personally Supervised",
    desc: "Two decades of hands-on fabrication. Every gate, grill & structure is inspected directly by us — no careless subcontracting.",
  },
  {
    num: "02",
    title: "Genuine Heavy-Grade Material",
    desc: "We never compromise on gauge or weight. You get durable iron, certified steel, toughened glass & branded aluminium profiles.",
  },
  {
    num: "03",
    title: "Free On-Site Measurement & Quote",
    desc: "We visit your property, take accurate measurements, and give you a fair, clear price upfront with zero hidden charges.",
  },
  {
    num: "04",
    title: "Direct Owner Access on WhatsApp",
    desc: "Speak straight to the workshop owner on call or WhatsApp — fast updates, photo progress, and instant support.",
  },
  {
    num: "05",
    title: "Gorakhpur · Kushinagar · Deoria & Beyond",
    desc: "Fast local deployment and on-site installation teams across Purvanchal with dependable after-sales service.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left sticky column */}
          <Reveal className="w-full lg:w-5/12 lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-rust" />
              <span className="eyebrow">Why Us</span>
            </div>
            <h2 className="headline-section text-charcoal mb-5">
              Why Choose<br />Ajay Enterprises
            </h2>
            <p className="text-text-secondary font-body body-lg leading-relaxed mb-8">
              We&apos;ve earned the trust of 1000+ homeowners, builders, and businesses
              through honest rates, strong welding, and keeping every promise.
            </p>
            <a href="#contact" className="btn-primary btn-shine">
              Book Free Site Visit →
            </a>
          </Reveal>

          {/* Right animated list */}
          <div className="w-full lg:w-7/12">
            {REASONS.map((reason, i) => (
              <motion.div
                key={reason.num}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`group py-7 lg:py-8 transition-colors hover:bg-white/60 px-4 -mx-4 rounded-sm ${
                  i < REASONS.length - 1 ? "border-b border-border" : ""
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
