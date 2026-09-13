"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "Do you install the products on-site?",
    a: "Yes. Our team handles both the fabrication in our workshop and the final installation at your site to ensure a perfect fit and structural integrity.",
  },
  {
    q: "Do you travel to Kushinagar or Deoria for work?",
    a: "Yes, we regularly serve clients in Kushinagar, Deoria, and other nearby districts surrounding Gorakhpur.",
  },
  {
    q: "How long does custom fabrication take?",
    a: "Timelines depend on the scale of the project. A standard iron gate might take 7-10 days, while large structural steel frameworks are scheduled based on material availability and design complexity.",
  },
  {
    q: "Do you provide free measurement visits?",
    a: "Yes. Once we understand your basic requirements over a call or WhatsApp, we can schedule a free site visit for precise measurements before providing a final quote.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 lg:py-24 bg-charcoal relative">
      <div className="absolute inset-0 texture-industrial pointer-events-none" />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-10 lg:mb-14">
          <h2 className="headline-section text-off-white">
            Common Questions
          </h2>
        </div>

        {/* Accordion items */}
        <div>
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`border-b border-border-dark ${i === 0 ? "border-t" : ""}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between py-5 text-left group"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-base lg:text-lg font-700 text-off-white pr-8 tracking-tight group-hover:text-rust transition-colors">
                    {faq.q}
                  </span>
                  <span
                    className={`text-steel text-xl shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-5">
                    <p className="text-steel font-body text-[15px] leading-relaxed max-w-lg">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
