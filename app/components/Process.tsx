export default function Process() {
  const steps = [
    { num: "1", title: "Enquire", desc: "Contact us with your requirements via Call or WhatsApp." },
    { num: "2", title: "Measure", desc: "Our team visits your site for precise measurements." },
    { num: "3", title: "Fabricate", desc: "Raw materials are engineered and finished in our workshop." },
    { num: "4", title: "Install", desc: "Secure and professional installation at your location." },
  ];

  return (
    <section className="py-24 bg-white border-b border-steel/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="font-heading text-rust text-sm font-bold tracking-widest uppercase block mb-2">How It Works</span>
          <h2 className="text-section-title text-charcoal">Our Process</h2>
          <div className="h-1 w-16 bg-charcoal rounded-full mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connector line */}
          <div className="hidden lg:block absolute top-8 left-16 right-16 h-0.5 bg-steel/20" />

          {steps.map((step) => (
            <div key={step.num} className="relative text-center group">
              <div className="w-16 h-16 mx-auto bg-charcoal text-white rounded-full flex items-center justify-center font-heading text-2xl font-bold mb-6 relative z-10 group-hover:bg-rust transition-colors shadow-lg">
                {step.num}
              </div>
              <h3 className="font-heading text-xl font-bold text-charcoal mb-3 uppercase">
                {step.title}
              </h3>
              <p className="text-body-clean">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
