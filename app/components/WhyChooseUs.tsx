const REASONS = [
  {
    num: "01",
    title: "30+ Years, Hands-On",
    desc: "Three decades of fabrication experience. Every project is overseen personally — not delegated to subcontractors or middlemen.",
  },
  {
    num: "02",
    title: "Custom-Built to Your Measurements",
    desc: "Nothing off-the-shelf. We fabricate to your exact specifications after on-site measurement. Every gate, every frame, every railing — made to fit.",
  },
  {
    num: "03",
    title: "On-Site Visit Before Quoting",
    desc: "Our team comes to you, measures the space, and gives you an honest quote. No guesswork, no inflated estimates, no surprises on delivery day.",
  },
  {
    num: "04",
    title: "Direct Access, No Middleman",
    desc: "Talk directly to us on WhatsApp or phone. No call centres, no email-only support. You get a real person who knows your project.",
  },
  {
    num: "05",
    title: "Gorakhpur · Kushinagar · Deoria",
    desc: "We serve the entire tri-district area with on-site installation and after-sales support. Local presence means faster response and accountability.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-bg relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column layout: left header (sticky), right reasons */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left — sticky header */}
          <div className="w-full lg:w-5/12 lg:sticky lg:top-28 lg:self-start">
            <h2 className="headline-section text-charcoal mb-5">
              Why Choose<br />Ajay Enterprises
            </h2>
            <p className="text-text-secondary font-body body-lg leading-relaxed">
              We&apos;ve built our reputation on straightforward work — honest
              pricing, precise fabrication, and showing up when we say we will.
            </p>
          </div>

          {/* Right — numbered reasons with ruled dividers */}
          <div className="w-full lg:w-7/12">
            {REASONS.map((reason, i) => (
              <div
                key={reason.num}
                className={`py-7 lg:py-8 ${
                  i < REASONS.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div className="flex gap-5 items-start">
                  {/* Number marker */}
                  <span className="font-heading text-sm font-700 text-rust tracking-wider mt-1 shrink-0 w-8">
                    {reason.num}
                  </span>

                  <div>
                    <h3 className="font-heading text-lg lg:text-xl font-700 text-charcoal tracking-tight mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-text-secondary font-body text-[15px] leading-relaxed max-w-lg">
                      {reason.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
