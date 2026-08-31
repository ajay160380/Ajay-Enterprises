export default function TrustStrip() {
  return (
    <section className="bg-charcoal text-white border-y-4 border-rust relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(255,255,255,0.1)]">
          
          <div className="flex flex-col items-center justify-center text-center py-10 sm:py-12">
            <span className="font-heading text-5xl font-black text-white mb-2 tracking-tight">30+</span>
            <span className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-rust">Years of Excellence</span>
          </div>

          <div className="flex flex-col items-center justify-center text-center py-10 sm:py-12">
            <span className="font-heading text-5xl font-black text-white mb-2 tracking-tight">4</span>
            <span className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-rust">Core Materials Expert</span>
          </div>

          <div className="flex flex-col items-center justify-center text-center py-10 sm:py-12">
            <span className="font-heading text-3xl font-black text-white mb-2 tracking-tight uppercase">GKP &bull; KUS &bull; DEO</span>
            <span className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-rust">Dedicated Service Areas</span>
          </div>

        </div>
      </div>
    </section>
  );
}
