"use client";

import { FormEvent } from "react";

export default function Contact() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get("name")?.toString() || "";
    const phone = formData.get("phone")?.toString() || "";
    const type = formData.get("type")?.toString() || "";
    const desc = formData.get("desc")?.toString() || "";

    const message = `Hi Ajay Enterprises team,\n\nI visited your website and would like to discuss a project and get a quote.\n\nHere are my details:\n\n👤 *Name:* ${name}\n📞 *Phone:* ${phone}\n🛠️ *Work Type:* ${type}\n\n📝 *Project Requirements:*\n${desc}\n\nPlease review and get back to me. Thank you!`;
    const encodedMessage = encodeURIComponent(message);
    
    // Redirect to WhatsApp with pre-filled message
    window.location.href = `https://wa.me/916386616267?text=${encodedMessage}`;
  };

  return (
    <section id="contact" className="pt-20 pb-32 bg-off-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-heading text-rust text-sm font-bold tracking-widest uppercase block mb-2">Inquiry</span>
          <h2 className="text-section-title text-charcoal">Get in Touch</h2>
          <div className="h-1 w-16 bg-rust mx-auto mt-6" />
        </div>

        <div className="bg-white shadow-[0_20px_60px_rgba(28,28,30,0.08)] flex flex-col lg:flex-row overflow-hidden border border-[rgba(142,145,150,0.1)] relative">
          {/* Subtle Rust Accent Line on top */}
          <div className="absolute top-0 left-0 w-full h-1 bg-rust z-10" />

          {/* Left: Dark Info Panel */}
          <div className="w-full lg:w-5/12 bg-charcoal p-8 sm:p-14 text-white relative flex flex-col justify-center">
            
            <h3 className="font-heading text-3xl font-black mb-8">Contact Information</h3>
            <p className="text-[rgba(255,255,255,0.7)] font-body text-base mb-12">
              Call us directly or submit your inquiry. All form submissions are sent instantly to our WhatsApp for a rapid response.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-rust" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="font-heading text-[rgba(255,255,255,0.5)] text-[11px] font-bold tracking-widest uppercase mb-1">Direct Line</p>
                  <a href="tel:+919936921634" className="font-heading text-2xl font-bold hover:text-rust transition-colors leading-none block">
                    +91 99369 21634
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                  </svg>
                </div>
                <div>
                  <p className="font-heading text-[rgba(255,255,255,0.5)] text-[11px] font-bold tracking-widest uppercase mb-1">WhatsApp</p>
                  <a href="https://wa.me/916386616267" target="_blank" rel="noopener noreferrer" className="font-heading text-2xl font-bold hover:text-[#25D366] transition-colors leading-none block">
                    +91 63866 16267
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-rust" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.242-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-heading text-[rgba(255,255,255,0.5)] text-[11px] font-bold tracking-widest uppercase mb-1">Store Location</p>
                  <a href="https://maps.app.goo.gl/Z3zXq9BBhrQEunEE6" target="_blank" rel="noopener noreferrer" className="font-heading text-xl font-bold hover:text-rust transition-colors leading-tight block">
                    Gorakhpur, Uttar Pradesh<br/>
                    <span className="text-sm text-[rgba(255,255,255,0.6)] font-body font-normal hover:underline">View on Google Maps &rarr;</span>
                  </a>
                </div>
              </div>
            </div>
            
            {/* Subtle architectural overlay */}
            <div className="absolute right-0 bottom-0 opacity-[0.03] pointer-events-none w-64 h-64 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xNSkiLz48L3N2Zz4=')] mix-blend-overlay" />
          </div>

          {/* Right: Sleek Form */}
          <div className="w-full lg:w-7/12 p-8 sm:p-14 bg-white relative">
            <h3 className="font-heading text-2xl font-black mb-8 uppercase text-charcoal border-b border-[rgba(142,145,150,0.1)] pb-4">Request a Quote</h3>
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="font-heading text-charcoal text-[11px] font-bold tracking-widest uppercase block">Full Name</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    required
                    className="w-full bg-[#F5F5F7] border-0 rounded py-3 px-4 text-charcoal font-body text-sm focus:bg-white focus:ring-1 focus:ring-rust focus:outline-none transition-all placeholder:text-[#8E9196] placeholder:opacity-70"
                    placeholder="e.g. Rahul Sharma"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="font-heading text-charcoal text-[11px] font-bold tracking-widest uppercase block">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone"
                    name="phone"
                    required
                    className="w-full bg-[#F5F5F7] border-0 rounded py-3 px-4 text-charcoal font-body text-sm focus:bg-white focus:ring-1 focus:ring-rust focus:outline-none transition-all placeholder:text-[#8E9196] placeholder:opacity-70"
                    placeholder="e.g. 9876543210"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="type" className="font-heading text-charcoal text-[11px] font-bold tracking-widest uppercase block">Type of Work</label>
                <select 
                  id="type"
                  name="type"
                  className="w-full bg-[#F5F5F7] border-0 rounded py-3 px-4 text-charcoal font-body text-sm focus:bg-white focus:ring-1 focus:ring-rust focus:outline-none transition-all cursor-pointer appearance-none"
                >
                  <option value="Iron Gate / Grill">Iron Gate / Grill</option>
                  <option value="Structural Steel">Structural Steel</option>
                  <option value="Aluminium Window/Door">Aluminium Window/Door</option>
                  <option value="Glass Partition/Railing">Glass Partition/Railing</option>
                  <option value="Other Custom Fabrication">Other Custom Fabrication</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="desc" className="font-heading text-charcoal text-[11px] font-bold tracking-widest uppercase block">Project Details</label>
                <textarea 
                  id="desc"
                  name="desc"
                  required
                  rows={4}
                  className="w-full bg-[#F5F5F7] border-0 rounded py-3 px-4 text-charcoal font-body text-sm focus:bg-white focus:ring-1 focus:ring-rust focus:outline-none transition-all resize-none placeholder:text-[#8E9196] placeholder:opacity-70"
                  placeholder="Briefly describe your requirements..."
                />
              </div>

              <div className="pt-4">
                <button 
                  type="submit" 
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#25D366] text-white font-heading font-bold text-sm tracking-widest uppercase rounded hover:bg-[#20bd5a] hover:shadow-lg transition-all"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                  </svg>
                  ENQUIRY NOW ON WHATSAPP
                </button>
                <p className="font-body text-[#8E9196] text-xs text-center mt-4">
                  Clicking this will instantly open WhatsApp on your device.
                </p>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
