export default function FAQ() {
  const faqs = [
    {
      q: "Do you install the products on-site?",
      a: "Yes. Our team handles both the fabrication in our workshop and the final installation at your site to ensure a perfect fit and structural integrity."
    },
    {
      q: "Do you travel to Kushinagar or Deoria for work?",
      a: "Yes, we regularly serve clients in Kushinagar, Deoria, and other nearby districts surrounding Gorakhpur."
    },
    {
      q: "How long does custom fabrication take?",
      a: "Timelines depend on the scale of the project. A standard iron gate might take 7-10 days, while large structural steel frameworks are scheduled based on material availability and design complexity."
    },
    {
      q: "Do you provide free measurement visits?",
      a: "Yes. Once we understand your basic requirements over a call or WhatsApp, we can schedule a free site visit for precise measurements before providing a final quote."
    }
  ];

  return (
    <section className="pt-24 pb-12 bg-off-white border-b border-steel/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="font-heading text-rust text-sm font-bold tracking-widest uppercase block mb-2">Info</span>
          <h2 className="text-section-title text-charcoal">Frequently Asked</h2>
          <div className="h-1 w-16 bg-charcoal rounded-full mx-auto mt-4" />
        </div>

        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="clean-card p-6 sm:p-8">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-charcoal mb-3 uppercase">
                {faq.q}
              </h3>
              <p className="text-body-clean">
                {faq.a}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
