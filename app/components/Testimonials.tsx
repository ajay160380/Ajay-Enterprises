export default function Testimonials() {
  const testimonials = [
    {
      quote: "Ajay Enterprises built the main gate for our new home. The quality of the iron and the finishing is excellent. They delivered exactly on the date promised.",
      author: "Rajesh S.",
      location: "Gorakhpur",
    },
    {
      quote: "We needed heavy structural steel for a commercial project. Their team was professional, the materials were top-grade, and the welding was flawless.",
      author: "Vikram Builder Co.",
      location: "Kushinagar",
    },
    {
      quote: "Got aluminium window frames and toughened glass installed. Very clean work, no mess left behind, and the pricing was honest compared to others in the market.",
      author: "Amit M.",
      location: "Deoria",
    },
  ];

  return (
    <section className="py-24 bg-off-white border-b border-steel/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="font-heading text-rust text-sm font-bold tracking-widest uppercase block mb-2">Reviews</span>
          <h2 className="text-section-title text-charcoal">Word on the Street</h2>
          <div className="h-1 w-16 bg-charcoal rounded-full mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="clean-card p-8">
              <div className="text-rust mb-4">
                <svg className="w-8 h-8 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="text-body-clean mb-8 italic">
                &quot;{t.quote}&quot;
              </p>
              <div className="border-t border-steel/10 pt-4 flex items-center justify-between">
                <p className="font-heading text-charcoal font-bold uppercase">{t.author}</p>
                <p className="font-heading text-steel text-xs font-bold uppercase tracking-widest">{t.location}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
