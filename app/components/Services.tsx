"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "./MotionPrimitives";

const SERVICES = [
  {
    title: "Iron Main Gates",
    subtitle: "Custom residential & heavy sliding gates",
    image: "/images/nice-gate.jpg",
    span: "md:col-span-6",
    aspect: "aspect-[16/10]",
  },
  {
    title: "Structural Steel & Sheds",
    subtitle: "Warehouse sheds, trusses & frameworks",
    image: "/images/gallery-steel-structure.jpg",
    span: "md:col-span-6",
    aspect: "aspect-[16/10]",
  },
  {
    title: "Iron Grills & Jali",
    subtitle: "Window & balcony safety designs",
    image: "/images/gallery-steel-grill.jpg",
    span: "md:col-span-4",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Aluminium Windows",
    subtitle: "Dust & weather-sealed sliding frames",
    image: "/images/gallery-aluminium-window.jpg",
    span: "md:col-span-4",
    aspect: "aspect-[4/3]",
  },
  {
    title: "SS & Glass Railings",
    subtitle: "Modern balcony & staircase railings",
    image: "/images/gallery-glass-railing.jpg",
    span: "md:col-span-4",
    aspect: "aspect-[4/3]",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16">
          <Reveal className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1.5px] bg-rust" />
              <span className="text-[11px] font-body font-semibold uppercase tracking-[0.24em] text-rust">
                What We Build
              </span>
            </div>
            <h2 className="headline-section text-charcoal">
              Our Services
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <a
              href="https://wa.me/916386616267?text=Hi%20Ajay%20Enterprises%2C%20please%20share%20rates%20and%20designs%20for%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-charcoal hover:text-rust font-body text-xs font-semibold uppercase tracking-[0.16em] border-b border-charcoal/30 hover:border-rust pb-1 transition-colors"
            >
              Ask Rate on WhatsApp →
            </a>
          </Reveal>
        </div>

        {/* Clean, Airy Uncluttered Grid — Zero Text Over Photos */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-8 lg:gap-y-12">
          {SERVICES.map((service, i) => {
            const waText = encodeURIComponent(
              `Hello Ajay Enterprises, I want a quote for ${service.title}.`
            );
            return (
              <motion.a
                key={service.title}
                href={`https://wa.me/916386616267?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${service.span} group block`}
              >
                {/* Pure, Unobstructed Photo */}
                <div className={`relative ${service.aspect} w-full overflow-hidden rounded-lg bg-panel`}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                  />
                </div>

                {/* Minimal Caption Below Photo */}
                <div className="pt-4 pb-1 flex items-start justify-between gap-4 border-b border-charcoal/10 group-hover:border-rust/50 transition-colors">
                  <div>
                    <h3 className="font-heading text-2xl font-700 text-charcoal uppercase tracking-tight group-hover:text-rust transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-text-secondary font-body text-sm mt-1 pb-3">
                      {service.subtitle}
                    </p>
                  </div>
                  <span className="mt-1.5 font-body text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/50 group-hover:text-rust whitespace-nowrap transition-colors">
                    Quote →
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
