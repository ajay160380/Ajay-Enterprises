export default function ServiceArea() {
  return (
    <section id="service-area" className="py-24 bg-white border-b border-steel/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          <div className="w-full lg:w-1/3">
            <span className="font-heading text-rust text-sm font-bold tracking-widest uppercase block mb-2">Location</span>
            <h2 className="text-section-title text-charcoal mb-4">Service Area</h2>
            <div className="h-1 w-16 bg-charcoal rounded-full mb-8" />
            <p className="text-body-clean mb-8">
              Headquartered in Gorakhpur, our fabrication and delivery teams cover the city and surrounding districts.
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-center gap-4 bg-off-white px-4 py-3 rounded-lg border border-steel/10">
                <svg className="w-6 h-6 text-rust" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="font-heading text-xl font-bold uppercase text-charcoal">Gorakhpur</span>
              </li>
              <li className="flex items-center gap-4 bg-off-white px-4 py-3 rounded-lg border border-steel/10">
                <svg className="w-6 h-6 text-steel" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="font-heading text-xl font-bold uppercase text-steel">Kushinagar</span>
              </li>
              <li className="flex items-center gap-4 bg-off-white px-4 py-3 rounded-lg border border-steel/10">
                <svg className="w-6 h-6 text-steel" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="font-heading text-xl font-bold uppercase text-steel">Deoria</span>
              </li>
            </ul>
          </div>

          <div className="w-full lg:w-2/3">
            <div className="clean-card p-2">
              <iframe 
                src="https://maps.google.com/maps?q=Gorakhpur,%20Uttar%20Pradesh&t=&z=10&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="500" 
                style={{ border: 0, borderRadius: '8px' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Service Area Map"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
