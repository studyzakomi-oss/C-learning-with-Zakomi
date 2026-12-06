// node render.js anim.json outdir [style] [WxH] [bg]
// Writes frame SVGs (f00001.svg ...) for the animation; convert with rsvg-convert.
const ZK = require('./zkchar.js');
const fs = require('fs'), path = require('path');
const [, , animPath, outDir, style = 'full', size = '1080x1920', bg = '#F3F0E8'] = process.argv;
const anim = JSON.parse(fs.readFileSync(animPath, 'utf8'));
if (anim.talkFile) anim.talk = JSON.parse(fs.readFileSync(path.resolve(path.dirname(animPath), anim.talkFile), 'utf8'));
const fps = anim.fps || 30, dur = anim.duration;
const [W, H] = size.split('x').map(Number);
// frame the 1000x1240 character box inside the output canvas (character fills ~78% of height)
const vbH = 1240 / 0.78, vbW = vbH * W / H;
const vb = [500 - vbW / 2, 1240 + 40 - vbH * 0.93, vbW, vbH];
fs.mkdirSync(outDir, { recursive: true });
const n = Math.round(dur * fps);
for (let i = 0; i < n; i++) {
  const s = ZK.sample(anim, i / fps);
  const svg = ZK.svg(s, { style, viewBox: vb, size: [W, H], bg: bg === 'none' ? null : bg });
  fs.writeFileSync(path.join(outDir, 'f' + String(i + 1).padStart(5, '0') + '.svg'), svg);
}
console.log(n + ' frames');
