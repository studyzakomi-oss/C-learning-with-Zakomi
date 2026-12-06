// node sheet.js out.svg style  -> grid of pose/expression combos
const ZK = require('./zkchar.js');
const fs = require('fs');
const style = process.argv[3] || 'full';
const combos = (process.argv[4] ? JSON.parse(process.argv[4]) : [
  ['idle', 'neutral'], ['idle', 'happy'], ['wave', 'laugh'], ['point', 'happy'],
  ['open_arms', 'excited'], ['think', 'think'], ['shrug', 'confused'], ['hips', 'angry'],
  ['present', 'wink'], ['oops', 'surprised'], ['cheer', 'excited'], ['jump', 'surprised']]);
const cols = 4, cw = 500, ch = 590;
let out = `<svg xmlns="http://www.w3.org/2000/svg" width="${cols * cw}" height="${Math.ceil(combos.length / cols) * ch}"><rect width="100%" height="100%" fill="#F3F0E8"/>`;
combos.forEach(([p, e], i) => {
  const s = ZK.svg(ZK.state(p, e), { style, size: [cw, ch - 30] }).replace('<svg ', `<svg x="${(i % cols) * cw}" y="${Math.floor(i / cols) * ch}" `);
  out += s + `<text x="${(i % cols) * cw + cw / 2}" y="${Math.floor(i / cols) * ch + ch - 10}" font-family="sans-serif" font-size="22" text-anchor="middle" fill="#1E2A5A">${p} / ${e}</text>`;
});
fs.writeFileSync(process.argv[2], out + '</svg>');
