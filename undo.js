const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'app', 'components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  content = content.replace(/className="([^"]*)text-4xl md:text-5xl font-heading font-bold text-charcoal uppercase tracking-tight([^"]*)"/g, 'className="$1text-section-title$2"');
  content = content.replace(/className="([^"]*)text-lg text-charcoal-light leading-relaxed([^"]*)"/g, 'className="$1text-body-clean$2"');
  content = content.replace(/className="([^"]*)bg-white rounded-xl shadow-lg border border-steel\/10 transition-all hover:-translate-y-1 hover:shadow-2xl overflow-hidden([^"]*)"/g, 'className="$1clean-card$2"');
  content = content.replace(/className="([^"]*)shadow-2xl([^"]*)"/g, 'className="$1clean-shadow$2"');
  content = content.replace(/className="([^"]*)inline-flex items-center justify-center px-8 py-4 bg-charcoal text-white font-heading font-bold text-lg tracking-wider uppercase rounded-lg hover:bg-rust hover:-translate-y-1 transition-all shadow-lg hover:shadow-xl([^"]*)"/g, 'className="$1btn-primary$2"');
  content = content.replace(/className="([^"]*)inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-charcoal text-charcoal font-heading font-bold text-lg tracking-wider uppercase rounded-lg hover:bg-charcoal hover:text-white hover:-translate-y-1 transition-all([^"]*)"/g, 'className="$1btn-outline$2"');
  
  fs.writeFileSync(filePath, content);
}
console.log("Done undoing CSS class replacements!");
