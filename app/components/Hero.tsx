"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="bg-off-white pt-12 pb-20 lg:pt-20 lg:pb-32 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-0">
          
          {/* Left: Solid Architectural Content Block */}
          <div className="w-full lg:w-5/12 lg:z-20 flex items-center">
            <div className="bg-white p-6 sm:p-12 border-l-4 border-rust shadow-xl lg:-mr-16 relative w-full">
              
              <div className="flex items-center gap-3 mb-6">
                <span className="font-heading text-rust text-xs font-bold tracking-widest uppercase">Ajay Enterprises</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black text-charcoal mb-6 leading-tight uppercase tracking-tight">
                Industrial<br/>Strength.<br/>Precision<br/>Built.
              </h1>
              
              <p className="text-steel text-base mb-10 leading-relaxed font-body">
                Gorakhpur's most trusted fabricator for structural iron, steel, glass, and aluminium. Three decades of delivering solutions built to endure.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contact" className="bg-charcoal text-white px-8 py-4 text-center font-heading font-bold uppercase tracking-widest hover:bg-rust transition-colors text-sm">
                  Request Quote
                </a>
                <a href="#services" className="bg-transparent text-charcoal border border-steel/30 px-8 py-4 text-center font-heading font-bold uppercase tracking-widest hover:border-charcoal transition-colors text-sm">
                  Our Services
                </a>
              </div>
            </div>
          </div>

          {/* Right: Clean Image Display */}
          <div className="w-full lg:w-7/12 lg:z-10 flex">
            <div className="aspect-square lg:aspect-[4/3] w-full relative bg-charcoal shadow-xl w-full">
              <Image
                src="/images/hero.jpg"
                alt="Premium Fabrication by Ajay Enterprises"
                fill
                priority
                className="object-cover opacity-90"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              {/* Subtle grid pattern overlay for industrial feel */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xNSkiLz48L3N2Zz4=')] opacity-50 mix-blend-overlay pointer-events-none" />
              
              {/* Architectural stat block */}
              <div className="absolute bottom-0 right-0 bg-rust text-white p-6 sm:p-8 flex flex-col justify-center items-center">
                <span className="font-heading text-4xl sm:text-5xl font-black leading-none mb-1">30+</span>
                <span className="font-heading text-[10px] sm:text-xs font-bold uppercase tracking-widest">Years Exp.</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
