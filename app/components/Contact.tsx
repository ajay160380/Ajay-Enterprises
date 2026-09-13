"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-charcoal relative overflow-hidden">
      {/* Dark Industrial Texture */}
      <div className="absolute inset-0 texture-industrial pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Left: Premium Typography & Details */}
          <div className="w-full lg:w-5/12 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[2px] bg-rust" />
              <span className="eyebrow text-rust tracking-[0.25em] font-800">LET&apos;S TALK</span>
            </div>
            
            <h2 className="headline-section text-off-white mb-6 leading-[1.1]">
              Start your project today.
            </h2>
            
            <p className="text-steel font-body body-lg mb-12 leading-relaxed">
              Whether you need a custom iron gate, structural framework, or massive industrial glass installation — reach out. We engineer strength built to last.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
              
              {/* Location Block */}
              <div className="group">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-rust group-hover:scale-110 group-hover:bg-rust group-hover:text-white transition-all duration-300">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.242-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h4 className="font-heading text-[11px] font-800 text-steel tracking-[0.2em] uppercase mb-2">Visit Workshop</h4>
                <a href="https://maps.app.goo.gl/TfvU4nmFBENG8Ln59" target="_blank" rel="noopener noreferrer" className="font-body text-[15px] text-off-white leading-relaxed hover:text-rust transition-colors block">
                  Ajay Enterprises, Siktaur<br />
                  Khorabar, Gorakhpur<br />
                  Uttar Pradesh 273010
                </a>
              </div>

              {/* Call Block */}
              <div className="group">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-rust group-hover:scale-110 group-hover:bg-rust group-hover:text-white transition-all duration-300">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h4 className="font-heading text-[11px] font-800 text-steel tracking-[0.2em] uppercase mb-2">Direct Line</h4>
                <a href="tel:+919936921634" className="font-heading text-lg font-700 text-off-white hover:text-rust transition-colors block mb-1">
                  +91 99369 21634
                </a>
                <a href="tel:+916386616267" className="font-heading text-lg font-700 text-steel hover:text-rust transition-colors block">
                  +91 63866 16267
                </a>
              </div>

              {/* Email Block */}
              <div className="group">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-rust group-hover:scale-110 group-hover:bg-rust group-hover:text-white transition-all duration-300">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h4 className="font-heading text-[11px] font-800 text-steel tracking-[0.2em] uppercase mb-2">Email</h4>
                <a href="mailto:arunkumar0000p@gmail.com" className="font-body text-[15px] text-off-white hover:text-rust transition-colors block">
                  arunkumar0000p<br />@gmail.com
                </a>
              </div>

              {/* Hours Block */}
              <div className="group">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-rust group-hover:scale-110 group-hover:bg-rust group-hover:text-white transition-all duration-300">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="font-heading text-[11px] font-800 text-steel tracking-[0.2em] uppercase mb-2">Working Hours</h4>
                <span className="font-body text-[15px] text-off-white block leading-relaxed">
                  Monday – Saturday<br />
                  9:00 AM – 7:00 PM
                </span>
              </div>

            </div>
          </div>

          {/* Right: Glassmorphic Premium Form */}
          <div className="w-full lg:w-7/12">
            <div className="bg-[#1C1C1E]/60 backdrop-blur-xl border border-white/10 rounded-2xl p-8 lg:p-12 shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
              <h3 className="font-heading text-2xl font-800 text-off-white mb-8 tracking-wide flex items-center gap-3">
                <div className="w-2 h-8 bg-rust rounded-full" />
                REQUEST A QUOTE
              </h3>

              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-heading text-[10px] font-800 text-steel uppercase tracking-[0.15em] mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 text-off-white font-body text-[15px] focus:outline-none focus:border-rust focus:bg-white/10 transition-all placeholder-steel/50"
                      placeholder="e.g. Rahul Singh"
                    />
                  </div>
                  <div>
                    <label className="block font-heading text-[10px] font-800 text-steel uppercase tracking-[0.15em] mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 text-off-white font-body text-[15px] focus:outline-none focus:border-rust focus:bg-white/10 transition-all placeholder-steel/50"
                      placeholder="+91"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-heading text-[10px] font-800 text-steel uppercase tracking-[0.15em] mb-2">
                    Type of Fabrication
                  </label>
                  <div className="relative">
                    <select className="w-full appearance-none bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 text-off-white font-body text-[15px] focus:outline-none focus:border-rust focus:bg-white/10 transition-all cursor-pointer">
                      <option className="bg-charcoal text-white">Iron Gates & Grills</option>
                      <option className="bg-charcoal text-white">Structural Steel Works</option>
                      <option className="bg-charcoal text-white">Aluminium Profiles & Partitions</option>
                      <option className="bg-charcoal text-white">Toughened Glass Installation</option>
                      <option className="bg-charcoal text-white">Other Custom Metalwork</option>
                    </select>
                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-steel">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block font-heading text-[10px] font-800 text-steel uppercase tracking-[0.15em] mb-2">
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 text-off-white font-body text-[15px] focus:outline-none focus:border-rust focus:bg-white/10 transition-all resize-none placeholder-steel/50"
                    placeholder="Describe your requirements, dimensions, or timeline..."
                  />
                </div>

                <div className="pt-2">
                  <button 
                    type="submit" 
                    className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-[#25D366] to-[#1da851] text-white rounded-lg px-6 py-4 font-heading text-sm font-800 uppercase tracking-widest hover:shadow-[0_8px_24px_rgba(37,211,102,0.4)] hover:-translate-y-1 transition-all duration-300"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Send to WhatsApp
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
