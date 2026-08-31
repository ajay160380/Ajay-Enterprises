import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white border-b border-steel/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left: Clean Image */}
          <div className="w-full lg:w-5/12">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden clean-shadow border border-steel/10">
              <Image
                src="/images/hero.jpg"
                alt="Ajay Enterprises Workshop"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>

          {/* Right: Clean Text Block */}
          <div className="w-full lg:w-7/12">
            <div className="mb-8">
              <span className="font-heading text-rust text-sm font-bold tracking-widest uppercase block mb-2">Our Story</span>
              <h2 className="text-section-title text-charcoal">30+ Years of Trust</h2>
              <div className="h-1 w-16 bg-charcoal rounded-full mt-4" />
            </div>

            <div className="space-y-6">
              <p className="text-body-clean">
                Ajay Enterprises has been part of Gorakhpur&apos;s building story for over three decades. What started as a small iron and steel supply shop has grown into a trusted name for premium custom metalwork across the entire region.
              </p>
              <p className="text-body-clean">
                We work with iron, steel, glass, and aluminium — from raw material supply to finished fabrication. Whether it&apos;s residential gates, modern window frames, elegant glass railings, or heavy structural work, if it involves metal, we engineer it with precision.
              </p>
              <p className="text-body-clean">
                As a family-run business, the people taking your requirements are the ones directly overseeing the craftsmanship. This hands-on approach has helped us build long-lasting relationships with homeowners, builders, and contractors not just in Gorakhpur, but across numerous surrounding districts and cities. Wherever quality is needed, our team delivers.
              </p>
              
              <div className="bg-off-white p-6 rounded-xl border border-steel/20 mt-8">
                <p className="font-heading text-charcoal text-xl font-bold tracking-wide">
                  We don&apos;t just sell materials. We build things that last.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
