"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./MotionPrimitives";

const FAQS = [
  {
    q: "Do you handle both fabrication and on-site installation?",
    a: "Yes. Our workshop fabricates everything custom to your size, and our own installation team fits it cleanly at your home, shop, or site.",
  },
  {
    q: "Do you provide free site visit & measurement?",
    a: "Yes! Once you call or WhatsApp your basic requirement, we schedule a free measurement visit in Gorakhpur and nearby areas before giving you the final quote.",
  },
  {
    q: "Do you travel to Kushinagar, Deoria or nearby districts?",
    a: "Yes, we regularly complete residential and commercial projects across Kushinagar, Deoria, Maharajganj, Basti, Sant Kabir Nagar & Siddharthnagar.",
  },
  {
    q: "How long does a gate, grill, or railing project take?",
    a: "Standard iron gates & grills typically take 7–10 days. Aluminium windows & glass railings are quick, while large structural steel sheds follow a clear agreed schedule.",
  },
  {
    q: "How can I get the fastest price estimate?",
    a: "Just click any WhatsApp button on this site, send a photo or approximate size of your space, and we will reply quickly with design options and honest pricing.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-28 bg-obsidian relative overflow-hidden">
      <div className="absolute inset-0 texture-industrial opacity-50 pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="mb-12 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-10 h-[2px] bg-rust" />
            <span className="eyebrow">FAQ</span>
            <div className="w-10 h-[2px] bg-rust" />
          </div>
          <h2 className="headline-section text-white">Common Questions</h2>
        </Reveal>

        <div className="space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.q}
                className={`border transition-colors duration-300 ${
                  isOpen
                    ? "border-rust bg-panel-dark"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-lg lg:text-xl font-700 text-white tracking-wide">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`text-2xl font-light shrink-0 leading-none ${
                      isOpen ? "text-amber" : "text-rust"
                    }`}
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-steel font-body text-[15px] leading-relaxed border-t border-white/10 pt-4">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
