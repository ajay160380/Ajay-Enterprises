import Image from "next/image";

const SERVICES = [
  {
    title: "Structural Steel",
    subtitle: "Heavy Fabrication",
    desc: "Industrial-grade steel structures for factories, warehouses, and commercial buildings. Precision engineered for maximum load bearing.",
  },
  {
    title: "Iron Gates & Grills",
    subtitle: "Security & Aesthetics",
    desc: "Custom-designed iron gates, window grills, and security doors. Combining heavy-duty protection with elegant architectural details.",
  },
  {
    title: "Aluminium Work",
    subtitle: "Modern Profiles",
    desc: "Premium aluminium sliding windows, doors, and partitions. Rust-proof, lightweight, and designed for contemporary aesthetics.",
  },
  {
    title: "Glass Railings",
    subtitle: "Toughened Glass",
    desc: "Sleek frameless glass railings and balcony enclosures using high-grade toughened glass and premium stainless steel fixtures.",
  }
];

export default function Services() {
  return (
    <section id="services" className="pt-24 lg:pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-16 lg:mb-20">
          <span className="font-heading text-rust text-sm font-bold tracking-widest uppercase block mb-2">Our Expertise</span>
          <h2 className="text-section-title text-charcoal leading-[1.1] max-w-2xl">Core Fabrication Services</h2>
          <div className="h-1 w-24 bg-charcoal mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="bg-white border border-[rgba(142,145,150,0.2)] p-8 sm:p-10 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="mb-6 border-b border-[rgba(142,145,150,0.1)] pb-4">
                <span className="font-heading text-rust text-xs font-bold uppercase tracking-widest block mb-1">
                  {service.subtitle}
                </span>
                <h3 className="font-heading text-2xl font-black text-charcoal uppercase">
                  {service.title}
                </h3>
              </div>
              <p className="text-steel font-body text-base leading-relaxed mb-6">
                {service.desc}
              </p>
              
              <a href="#contact" className="inline-flex items-center gap-2 font-heading text-charcoal text-sm font-bold uppercase tracking-widest hover:text-rust transition-colors">
                Enquire Now
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
