export default function ServiceArea() {
  return (
    <section id="service-area" className="pb-24 lg:pb-32 pt-16 lg:pt-24 bg-[#EDEAE3] relative overflow-hidden">
      {/* Subtle light texture */}
      <div className="absolute inset-0 texture-light pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left: Typography & Intro */}
          <div className="w-full lg:w-5/12 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-rust" />
              <span className="eyebrow text-rust tracking-[0.25em] font-800">SERVICE ZONES</span>
            </div>
            
            <h2 className="headline-section text-charcoal mb-8 leading-[1.1]">
              Forging structures across the region.
            </h2>
            
            <p className="text-text-secondary font-body body-lg mb-12 leading-relaxed">
              Based in Gorakhpur, our expert fabrication and installation teams deploy across Purvanchal. From massive industrial warehouses to luxury residential gates, we deliver strength wherever you need it.
            </p>

            <a 
              href="https://maps.app.goo.gl/TfvU4nmFBENG8Ln59" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-3 text-rust font-heading font-800 uppercase tracking-widest hover:text-charcoal transition-colors group w-max"
            >
              <div className="w-12 h-12 rounded-full border-2 border-rust flex items-center justify-center group-hover:bg-rust group-hover:text-white transition-all duration-300">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.242-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              View HQ on Map
            </a>
          </div>

          {/* Right: Interactive Zone Cards */}
          <div className="w-full lg:w-7/12 flex flex-col gap-4">
            
            {/* Gorakhpur Card */}
            <div className="group relative bg-white border border-border p-8 lg:p-10 transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:border-rust">
              <div className="absolute top-0 left-0 w-1 h-full bg-rust origin-bottom scale-y-100 transition-transform duration-300" />
              <div className="flex justify-between items-start gap-4">
                <div>
                  <div className="flex items-center gap-4 mb-3">
                    <h3 className="font-heading text-3xl font-800 text-charcoal tracking-wide uppercase">Gorakhpur</h3>
                    <span className="bg-rust text-white text-[10px] px-2.5 py-1 font-700 tracking-widest uppercase">HQ</span>
                  </div>
                  <p className="text-text-secondary font-body text-base leading-relaxed max-w-md">
                    Our primary command center and heavy fabrication workshop. Full-scale manufacturing and immediate deployment.
                  </p>
                </div>
                <div className="w-12 h-12 rounded bg-[#EDEAE3] flex items-center justify-center text-rust group-hover:scale-110 transition-transform duration-300 shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Kushinagar Card */}
            <div className="group relative bg-transparent border border-border p-8 lg:p-10 transition-all duration-300 hover:bg-white hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:border-steel">
              <div className="absolute top-0 left-0 w-1 h-full bg-steel origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="font-heading text-2xl font-800 text-charcoal tracking-wide uppercase mb-3 transition-colors">Kushinagar</h3>
                  <p className="text-text-secondary font-body text-base leading-relaxed max-w-md">
                    Extended service area specializing in commercial structures, warehousing, and large residential projects.
                  </p>
                </div>
                <div className="w-12 h-12 rounded border border-border flex items-center justify-center text-steel group-hover:bg-[#EDEAE3] group-hover:text-charcoal transition-all duration-300 shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Deoria Card */}
            <div className="group relative bg-transparent border border-border p-8 lg:p-10 transition-all duration-300 hover:bg-white hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:border-steel">
              <div className="absolute top-0 left-0 w-1 h-full bg-steel origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="font-heading text-2xl font-800 text-charcoal tracking-wide uppercase mb-3 transition-colors">Deoria</h3>
                  <p className="text-text-secondary font-body text-base leading-relaxed max-w-md">
                    Custom architectural metalwork, premium gates, and structural fabrication on demand.
                  </p>
                </div>
                <div className="w-12 h-12 rounded border border-border flex items-center justify-center text-steel group-hover:bg-[#EDEAE3] group-hover:text-charcoal transition-all duration-300 shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Surrounding Districts Card */}
            <div className="group relative bg-transparent border border-border p-8 lg:p-10 transition-all duration-300 hover:bg-white hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:border-steel">
              <div className="absolute top-0 left-0 w-1 h-full bg-steel origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="font-heading text-2xl font-800 text-charcoal tracking-wide uppercase mb-3 transition-colors">Surrounding Regions</h3>
                  <p className="text-text-secondary font-body text-base leading-relaxed max-w-md">
                    Including Maharajganj, Siddharthnagar, Basti, Sant Kabir Nagar, and other nearby districts across Purvanchal.
                  </p>
                </div>
                <div className="w-12 h-12 rounded border border-border flex items-center justify-center text-steel group-hover:bg-[#EDEAE3] group-hover:text-charcoal transition-all duration-300 shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
