export default function TrustStrip() {
  return (
    <section className="bg-charcoal relative z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-stretch">
          {/* 30+ Years */}
          <div className="flex-1 flex items-center gap-4 py-5 sm:py-6 sm:pr-8">
            <span className="font-heading text-3xl lg:text-4xl font-800 text-off-white tracking-tight leading-none">
              30+
            </span>
            <span className="font-heading text-[11px] font-700 uppercase tracking-[0.15em] text-steel leading-tight">
              Years of<br />Excellence
            </span>
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-px bg-border-dark self-stretch" />
          <div className="sm:hidden h-px bg-border-dark" />

          {/* Custom Fabrication */}
          <div className="flex-1 flex items-center gap-4 py-5 sm:py-6 sm:px-8">
            <span className="font-heading text-[11px] font-700 uppercase tracking-[0.15em] text-off-white leading-tight">
              Custom Fabrication<br />
              <span className="text-steel">Iron · Steel · Glass · Aluminium</span>
            </span>
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-px bg-border-dark self-stretch" />
          <div className="sm:hidden h-px bg-border-dark" />

          {/* Districts Served */}
          <div className="flex-1 flex items-center gap-4 py-5 sm:py-6 sm:pl-8">
            <span className="font-heading text-[11px] font-700 uppercase tracking-[0.15em] text-off-white leading-tight">
              Serving<br />
              <span className="text-amber">Gorakhpur · Kushinagar · Deoria</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
