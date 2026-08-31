const fs = require('fs');
const glob = require('fs'); // unused dummy
const path = require('path');

const dir = path.join(__dirname, 'app', 'components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  content = content.replace(/className="([^"]*)text-section-title([^"]*)"/g, 'className="$1text-4xl md:text-5xl font-heading font-bold text-charcoal uppercase tracking-tight$2"');
  content = content.replace(/className="([^"]*)text-body-clean([^"]*)"/g, 'className="$1text-lg text-charcoal-light leading-relaxed$2"');
  content = content.replace(/className="([^"]*)clean-card([^"]*)"/g, 'className="$1bg-white rounded-xl shadow-lg border border-steel/10 transition-all hover:-translate-y-1 hover:shadow-2xl overflow-hidden$2"');
  content = content.replace(/className="([^"]*)clean-shadow([^"]*)"/g, 'className="$1shadow-2xl$2"');
  content = content.replace(/className="([^"]*)btn-primary([^"]*)"/g, 'className="$1inline-flex items-center justify-center px-8 py-4 bg-charcoal text-white font-heading font-bold text-lg tracking-wider uppercase rounded-lg hover:bg-rust hover:-translate-y-1 transition-all shadow-lg hover:shadow-xl$2"');
  content = content.replace(/className="([^"]*)btn-outline([^"]*)"/g, 'className="$1inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-charcoal text-charcoal font-heading font-bold text-lg tracking-wider uppercase rounded-lg hover:bg-charcoal hover:text-white hover:-translate-y-1 transition-all$2"');
  
  fs.writeFileSync(filePath, content);
}
console.log("Done replacing CSS classes!");
