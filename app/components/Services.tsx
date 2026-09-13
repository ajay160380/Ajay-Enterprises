"use client";

import Image from "next/image";

const CATEGORIES = [
  {
    title: "Iron Gates",
    desc: "Heavy-duty custom gates engineered for security and built to last generations. From ornamental residential entrances to industrial-grade compound gates.",
    image: "/images/nice-gate.jpg",
  },
  {
    title: "Iron Grills",
    desc: "Security grills and decorative jali work for windows, balconies, and boundaries. Custom patterns to match your home's character.",
    image: "/images/gallery-steel-grill.jpg",
  },
  {
    title: "Window Frames",
    desc: "Aluminium sliding windows, hinged casements, and fixed-glass frames. Modern profiles that seal tight against dust and weather.",
    image: "/images/gallery-aluminium-window.jpg",
  },
  {
    title: "SS & Glass Railings",
    desc: "Stainless steel and toughened glass railings for balconies, staircases, and terraces. Sleek, modern, and maintenance-free.",
    image: "/images/gallery-glass-railing.jpg",
  },
  {
    title: "Structural Steel",
    desc: "Warehouse sheds, roof trusses, and commercial steel frameworks. Fabricated for extreme load-bearing and safety compliance.",
    image: "/images/gallery-steel-structure.jpg",
  },
];

export default function Services() {
  const featured = CATEGORIES[0];
  const secondary = CATEGORIES.slice(1, 3);
  const tertiary = CATEGORIES.slice(3);

  return (
    <section
      id="services"
      className="py-16 lg:py-24 bg-bg relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header — left-aligned, no eyebrow */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <h2 className="headline-section text-charcoal mb-4">
            What We Build
          </h2>
          <p className="text-text-secondary font-body body-lg">
            Every piece is custom-measured, fabricated in our workshop, and
            installed on-site. No off-the-shelf work — only precision-built
            solutions.
          </p>
        </div>

        {/* Asymmetric Grid — featured card large, others varied */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">

          {/* Featured: Iron Gates — large, 7 cols */}
          <div className="lg:col-span-7 lg:row-span-2 group relative overflow-hidden cursor-pointer" style={{ minHeight: "480px" }}>
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 0%, rgba(28,28,30,0.85) 100%)" }} />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="accent-bar h-6" />
                <span className="eyebrow text-amber">Featured</span>
              </div>
              <h3 className="font-heading text-2xl lg:text-3xl font-800 text-off-white tracking-tight mb-2 uppercase">
                {featured.title}
              </h3>
              <p className="text-off-white/70 font-body text-sm leading-relaxed max-w-md">
                {featured.desc}
              </p>
            </div>
          </div>

          {/* Secondary row: 2 cards, 5 cols */}
          {secondary.map((cat) => (
            <div
              key={cat.title}
              className="lg:col-span-5 group relative overflow-hidden cursor-pointer"
              style={{ minHeight: "232px" }}
            >
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 0%, rgba(28,28,30,0.85) 100%)" }} />
              <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
                <h3 className="font-heading text-lg lg:text-xl font-700 text-off-white tracking-tight mb-1.5 uppercase">
                  {cat.title}
                </h3>
                <p className="text-off-white/60 font-body text-sm leading-relaxed line-clamp-2">
                  {cat.desc}
                </p>
              </div>
            </div>
          ))}

          {/* Tertiary row: 2 cards split across full width */}
          {tertiary.map((cat, i) => (
            <div
              key={cat.title}
              className={`${i === 0 ? "lg:col-span-5" : "lg:col-span-7"} group relative overflow-hidden cursor-pointer`}
              style={{ minHeight: "220px" }}
            >
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 0%, rgba(28,28,30,0.85) 100%)" }} />
              <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
                <h3 className="font-heading text-lg lg:text-xl font-700 text-off-white tracking-tight mb-1.5 uppercase">
                  {cat.title}
                </h3>
                <p className="text-off-white/60 font-body text-sm leading-relaxed line-clamp-2">
                  {cat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
