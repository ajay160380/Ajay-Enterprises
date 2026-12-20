"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "./MotionPrimitives";
import { BUSINESS, whatsappLink } from "@/data/business";
import { useLanguage } from "./LanguageContext";

const SERVICE_META = [
  {
    image: "/images/nice-gate.webp",
    span: "md:col-span-6",
    aspect: "aspect-[16/10]",
    width: 1200,
    height: 750,
  },
  {
    image: "/images/gallery-steel-structure.webp",
    span: "md:col-span-6",
    aspect: "aspect-[16/10]",
    width: 1200,
    height: 750,
  },
  {
    image: "/images/gallery-steel-grill.webp",
    span: "md:col-span-4",
    aspect: "aspect-[4/3]",
    width: 800,
    height: 600,
  },
  {
    image: "/images/gallery-aluminium-window.webp",
    span: "md:col-span-4",
    aspect: "aspect-[4/3]",
    width: 800,
    height: 600,
  },
  {
    image: "/images/gallery-glass-railing.webp",
    span: "md:col-span-4",
    aspect: "aspect-[4/3]",
    width: 800,
    height: 600,
  },
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 lg:py-32 bg-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16">
          <Reveal className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1.5px] bg-rust" />
              <span className="text-[11px] font-body font-semibold uppercase tracking-[0.24em] text-rust">
                {t.services.eyebrow}
              </span>
            </div>
            <h2 className="headline-section text-charcoal">
              {t.services.heading}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <a
              href={whatsappLink(
                `Hi ${BUSINESS.name}, please share fabrication options for your services.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-charcoal hover:text-rust font-body text-xs font-semibold uppercase tracking-[0.16em] border-b border-charcoal/30 hover:border-rust pb-1 transition-colors"
            >
              {t.services.askRate}
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-8 lg:gap-y-12">
          {t.services.items.map((service, i) => {
            const meta = SERVICE_META[i];
            return (
              <motion.a
                key={service.title}
                href={whatsappLink(
                  `Hello ${BUSINESS.name}, I want a fabrication quote for ${service.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${meta.span} group block`}
              >
                <div className={`relative ${meta.aspect} w-full overflow-hidden rounded-lg bg-panel`}>
                  <Image
                    src={meta.image}
                    alt={service.title}
                    width={meta.width}
                    height={meta.height}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                  />
                </div>

                <div className="pt-4 pb-1 flex items-start justify-between gap-4 border-b border-charcoal/10 group-hover:border-rust/50 transition-colors">
                  <div>
                    <h3 className="font-heading text-2xl font-700 text-charcoal uppercase tracking-tight group-hover:text-rust transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-text-secondary font-body text-sm mt-1 pb-3">
                      {service.subtitle}
                    </p>
                  </div>
                  <span className="mt-1.5 font-body text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/60 group-hover:text-rust whitespace-nowrap transition-colors">
                    {t.services.quote}
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
