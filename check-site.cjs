const { statSync } = require('node:fs');

for (const file of ['index.html', 'style.css', 'app.js', 'logo.svg', 'intermediari.webp', 'manrope.woff2']) {
  const path = 'public/' + file;
  const stat = statSync(path);
  if (!stat.isFile() || !stat.size) throw new Error('File vuoto o non valido: ' + path);
}
console.log('Landing verificata. Directory di pubblicazione: public/');
