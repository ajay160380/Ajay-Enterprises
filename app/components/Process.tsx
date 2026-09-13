export default function Process() {
  const steps = [
    { 
      num: "01", 
      title: "Enquire", 
      desc: "Call or WhatsApp us with your requirements. We discuss your needs and budget.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      )
    },
    { 
      num: "02", 
      title: "Measure", 
      desc: "Our team visits your site for precise measurements and finalizes the design.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      )
    },
    { 
      num: "03", 
      title: "Fabricate", 
      desc: "Materials are engineered, welded, and finished in our Gorakhpur workshop.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    { 
      num: "04", 
      title: "Install", 
      desc: "Professional installation at your location with strict quality checks.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
        </svg>
      )
    },
  ];

  return (
    <section id="process" className="py-20 lg:py-32 bg-charcoal relative overflow-hidden">
      <div className="absolute inset-0 texture-industrial pointer-events-none opacity-50" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-16 lg:mb-24 text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="w-12 h-px bg-rust" />
            <span className="eyebrow text-rust tracking-[0.2em] font-700">How It Works</span>
            <div className="w-12 h-px bg-rust" />
          </div>
          <h2 className="headline-section text-off-white mb-6">
            A Straightforward Process
          </h2>
          <p className="text-steel font-body body-lg">
            From the first call to the final installation, we ensure precision, speed, and absolute clarity at every step.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
          {/* Connecting Line Desktop */}
          <div className="hidden lg:block absolute top-[52px] left-[10%] right-[10%] h-[2px] bg-border-dark z-0" />
          
          {steps.map((step, i) => (
            <div key={step.num} className="relative z-10 group cursor-default">
              {/* Card */}
              <div className="bg-white/5 backdrop-blur-sm border border-border-dark p-8 h-full transition-all duration-500 group-hover:-translate-y-2 group-hover:border-rust/60 group-hover:bg-white/10 group-hover:shadow-[0_8px_32px_rgba(166,67,31,0.15)] relative overflow-hidden">
                
                {/* Subtle rust accent that slides in */}
                <div className="absolute top-0 left-0 w-full h-1 bg-rust transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                
                {/* Icon & Number Header */}
                <div className="flex items-center justify-between mb-8 relative z-10">
                  <div className="w-14 h-14 bg-charcoal border border-border-dark flex items-center justify-center text-steel group-hover:text-rust group-hover:border-rust transition-colors duration-500">
                    {step.icon}
                  </div>
                  <span className="font-heading text-4xl font-800 text-border-dark group-hover:text-rust/20 transition-colors duration-500">
                    {step.num}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-heading text-xl font-700 text-off-white mb-3 tracking-wide relative z-10">
                  {step.title}
                </h3>
                <p className="text-steel/90 font-body text-sm leading-relaxed relative z-10">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
