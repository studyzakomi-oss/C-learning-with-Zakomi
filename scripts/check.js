// Quick sanity check for lesson files: node scripts/check.js
// Loads every data file in the order of index.html and verifies the slides.
const fs = require('fs'), path = require('path'), vm = require('vm');
const www = path.join(__dirname, '..', 'www');
const html = fs.readFileSync(path.join(www, 'index.html'), 'utf8');
const srcs = [...html.matchAll(/<script src="(data\/[^"]+)"><\/script>/g)].map(m => m[1]);
const ctx = { window: {} }; vm.createContext(ctx);
let ok = true;
for (const s of srcs) {
  try { vm.runInContext(fs.readFileSync(path.join(www, s), 'utf8'), ctx, { filename: s }); }
  catch (e) { console.error('ERROR in', s, '->', e.message); ok = false; }
}
const app = fs.readFileSync(path.join(www, 'app.js'), 'utf8');
const gens = new Set([...app.matchAll(/^([a-z0-9]+)\(sl/gm)].map(m => m[1]));
const r = vm.runInContext('({SL, CH, QZ, TODO, MIND})', ctx);
r.SL.forEach((s, i) => {
  if (!(s.ch >= 0 && s.ch < r.CH.length)) { console.error(`slide ${i + 1}: bad ch ${s.ch}`); ok = false; }
  if (!s.t) { console.error(`slide ${i + 1}: missing title t`); ok = false; }
  if (s.demo && !gens.has(s.demo.gen)) { console.error(`slide ${i + 1}: demo gen "${s.demo.gen}" not found in app.js`); ok = false; }
});
r.QZ.forEach((q, i) => { if (!(q[2] >= 0 && q[2] < q[1].length)) { console.error('quiz', i + 1, 'bad answer index'); ok = false; } });
console.log(`${r.SL.length} slides · ${r.CH.length} chapters · ${r.QZ.length} quiz questions · ${gens.size} demos`);
if (!ok) process.exit(1);
console.log('OK');
