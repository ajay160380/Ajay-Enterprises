export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal pt-16 pb-8 text-off-white border-t border-rust">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <span className="font-heading text-white text-3xl font-black uppercase mb-4 block">
              Ajay Enterprises
            </span>
            <p className="font-body text-white/70 text-base max-w-sm mb-6 leading-relaxed">
              Gorakhpur&apos;s trusted fabricator for iron, steel, glass, and aluminium. Over three decades of engineering structures that last.
            </p>
            <div className="inline-block bg-white/5 border border-white/10 px-4 py-2 rounded font-heading text-rust font-bold text-sm uppercase tracking-widest">
              Est. 1990
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading text-white text-sm font-bold mb-6 uppercase tracking-widest">Quick Links</h4>
            <nav className="space-y-3">
              {['Services', 'About', 'Gallery', 'Service Area', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(' ', '-')}`}
                  className="block font-heading text-white/70 hover:text-white hover:translate-x-1 text-sm font-bold uppercase transition-all"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Direct Line */}
          <div>
            <h4 className="font-heading text-white text-sm font-bold mb-6 uppercase tracking-widest">Contact Us</h4>
            <div className="space-y-4 font-heading text-white/70 font-bold text-sm tracking-wide">
              <a href="tel:+919936921634" className="block hover:text-white transition-colors">
                +91 99369 21634
              </a>
              <a href="tel:+916386616267" className="block hover:text-white transition-colors">
                +91 63866 16267 (WhatsApp)
              </a>
              <a href="mailto:arunkumar0000p@gmail.com" className="block hover:text-white transition-colors normal-case">
                arunkumar0000p@gmail.com
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-heading text-white/50 text-xs font-bold uppercase tracking-widest text-center sm:text-left">
            &copy; {currentYear} Ajay Enterprises. All rights reserved.
          </p>
          <a href="#" className="font-heading text-white/50 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors">
            Back to Top &uarr;
          </a>
        </div>
        
      </div>
    </footer>
  );
}
