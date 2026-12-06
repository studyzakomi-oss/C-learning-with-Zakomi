# zakomi rig v1 (2D + ستيكمان)

- `zkchar.js`: الشخصية كاملة (هيكل عظمي + ملامح بمعاملات). تعمل في المتصفح وفي Node.
- `render.js`: يحوّل ملف حركة (keyframes) إلى إطارات SVG ← PNG ← MP4.
- `talk.py`: يحوّل تسجيل صوت إلى حركة فم (lip sync) لكل إطار.
- `demo.json`: مثال حركة.

## الاستعمال
node render.js demo.json frames full 1080x1920 '#F3F0E8'   # أو stick، أو none لخلفية شفافة
for f in frames/*.svg; do rsvg-convert "$f" -o "${f%.svg}.png"; done
ffmpeg -framerate 30 -i frames/f%05d.png -pix_fmt yuv420p out.mp4

## الوضعيات
idle wave point open_arms cheer think shrug hips present oops jump
## التعابير
neutral happy laugh excited surprised think sad angry wink confused dizzy
