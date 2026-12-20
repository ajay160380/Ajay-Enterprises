"use client";

import { TESTIMONIALS } from "@/data/testimonials";
import { BUSINESS } from "@/data/business";
import { Reveal } from "./MotionPrimitives";
import { useLanguage } from "./LanguageContext";

export default function Testimonials() {
  const { t } = useLanguage();

  // When no real verified reviews are added yet, hide invented quotes
  // and show a clean link to Google Maps reviews.
  if (TESTIMONIALS.length === 0) {
    return (
      <section className="py-16 lg:py-20 bg-panel relative border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="text-[11px] font-body font-semibold uppercase tracking-[0.24em] text-rust mb-3">
              {t.reviews.eyebrow}
            </p>
            <h2 className="headline-section text-charcoal mb-3">
              {t.reviews.heading}
            </h2>
            <p className="text-text-secondary font-body body-lg mb-8 max-w-xl mx-auto">
              {t.reviews.subtitle}
            </p>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-shine"
            >
              {t.reviews.cta} ↗
            </a>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 lg:py-28 bg-panel relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="mb-14 text-center max-w-2xl mx-auto">
          <p className="eyebrow mb-3">{t.reviews.eyebrow}</p>
          <h2 className="headline-section text-charcoal mb-3">
            {t.reviews.heading}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={`${item.author}-${item.context}`}
              className="bg-white border border-border p-8 flex flex-col justify-between"
            >
              <p className="text-charcoal font-body text-[15px] leading-relaxed mb-6">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="pt-5 border-t border-border">
                <p className="font-heading text-sm font-800 text-charcoal uppercase tracking-wide">
                  {item.author}
                </p>
                <p className="font-body text-text-muted text-xs">{item.context}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
