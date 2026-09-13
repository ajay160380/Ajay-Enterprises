const TESTIMONIALS = [
  {
    quote:
      "Ajay Enterprises built the main gate for our new home. The quality of the iron and the finishing is excellent — they delivered exactly on the promised date, no delays.",
    author: "Rajesh S.",
    context: "Homeowner, Gorakhpur",
  },
  {
    quote:
      "We needed heavy structural steel for a commercial project. Their team was professional, the materials were top-grade, and the welding was flawless. Will use them again.",
    author: "Vikram Builder Co.",
    context: "Commercial Builder, Kushinagar",
  },
  {
    quote:
      "Got aluminium window frames and toughened glass installed for our shop. Very clean work, no mess left behind, and the pricing was honest compared to others in the market.",
    author: "Amit M.",
    context: "Shop Owner, Deoria",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-panel relative">
      <div className="absolute inset-0 texture-light pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-12 lg:mb-16">
          <h2 className="headline-section text-charcoal">
            What Our Clients Say
          </h2>
        </div>

        {/* Stacked testimonials — large editorial quotes */}
        <div>
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className={`py-10 lg:py-12 ${
                i < TESTIMONIALS.length - 1 ? "border-b border-border" : ""
              }`}
            >
              {/* Quote text — large, clean */}
              <p className="text-charcoal font-body text-xl md:text-2xl leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="accent-bar h-8" />
                <div>
                  <p className="font-heading text-sm font-700 text-charcoal uppercase tracking-wide">
                    {t.author}
                  </p>
                  <p className="font-body text-text-muted text-sm">
                    {t.context}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Placeholder notice */}
        <p className="mt-8 text-text-muted text-xs font-body tracking-wide">
          * Placeholder — real customer quotes coming soon
        </p>
      </div>
    </section>
  );
}
