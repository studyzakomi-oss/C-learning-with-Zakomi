# C Revision app — instructions for Claude Code

Interactive revision app for the course **Structures des données et Algorithmique I** (EPI Digital School).
Every slide shows the **algorithm (course pseudo-code, green)** next to the **C code (orange)**, a mascot
("Zakomi") explaining in a speech bubble (Arabic), exam traps, and step-by-step trace demos.

It is a static web app in `www/`, wrapped into an Android APK with Capacitor by GitHub Actions.
**Every push to `main` that touches `www/` builds a new signed APK and publishes it as the latest GitHub Release.**
The app checks the latest release on start and shows a "تحديث جديد متوفر" button when a newer version exists.

## Layout

```
www/index.html          page shell + CSS; loads the scripts below IN ORDER
www/version.js          'dev' locally; overwritten by CI (version + repo for the update check)
www/data/core.js        helper A`` (template → lines), CH (chapters list), NOTE_LATER, const SL = []
www/data/NN-name.js     one file per lesson: SL.push({...}, {...})
www/data/extras.js      CHECK (final checklist), QZ (quiz), TODO (to-do list), MIND (mind map)
www/app.js              engine: rendering, navigation, search, demos (object G = trace generators)
www/vendor/zkchar.js    the live mascot rig (copy of tools/zakomi-rig/zkchar.js; loaded before app.js)
www/img/*.webp          static mascot, used ONLY as fallback if zkchar.js fails to load
tools/zakomi-rig/       full rig (render.js, sheet.js, talk.py, pose editor index.html) for future videos — not shipped in the APK
scripts/check.js        validation — run `node scripts/check.js` before every commit
ci/icons/               launcher icons used by the workflow (NO keystore in the repo)
.github/workflows/build-apk.yml
```

## Adding a new lesson (the usual request)

The user will give you a lesson (PDF, Markdown from the Obsidian vault, photo of notes…). Then:

1. **Read the lesson fully.** Keep the professor's own notation for algorithms: `Algorithme`, `Def type / Def const / Def var`,
   `Debut … fin`, `←`, `lire / ecrire`, `Si … alors … Sinon … finsi`, `Selon … faire … finselon`, `Pour i de 1 à n faire … finpour`,
   `Tant que … faire … fintantque`, `Répéter … jusqu'à (…)`, `div`, `mod`, `et / ou / non`, arrays indexed **from 1** in algorithms
   and **from 0** in C. If the lesson uses a notation not seen before, use it exactly as the lesson writes it.
2. **Add the chapter** at the end of `CH` in `www/data/core.js` (before the `🏁 Révision finale` entry, keep that one last):
   `{n:'08', name:'Nom FR', ar:'الاسم بالعربية', col:'#hex'}`. Chapter indexes shift: update `ch:` of the final-revision slides
   in `99-revision-finale.js` to the new last index.
3. **Create `www/data/08-name.js`** with `SL.push(...)` — 4 to 8 slides. Slide schema:
   ```js
   {ch: 8,                         // index in CH
    t: 'عنوان الشريحة',             // title (Arabic, may contain <code>)
    say: 'شرح بسيط بالفصحى…',       // mascot bubble (HTML allowed, short: 2–4 sentences)
    algo: A`...`,                   // algorithm lines (course notation). Optional.
    c: A`...`,                      // equivalent C lines. Optional. Keep the same line order as algo when possible.
    demo: {gen: 'name', inp: [{k:'v', l:'label', v:'default'}]},   // optional, see below
    html: '...',                    // optional extra HTML (tables use class="t", algo cells td.a, C cells td.c)
    traps: ['فخ …'],                // exam traps (red)
    oks: ['…']}                     // tips (green)
   ```
   Special slides: `kind:'flip'` with `flips:[[question, answer], …]`.
   Optional mascot fields: `pose` and `expr` (names below). Leave them out unless a slide needs a specific mood;
   the defaults already vary from slide to slide.
4. **Demos** (optional but wanted for anything with a loop or arrays): add a generator to object `G` in `www/app.js`:
   `name(sl, I){const{steps,S}=mk(sl); … S(algoSubstring, cSubstring, noteHTML, {vars:{…}, arrs:[AR('T', values, {hl:{i:'g'|'y'|'r'|'b'}, p:{i, j}})], out:'console', frames:[{n:'main', v:{…}}]}); return steps}`.
   `S()` highlights the first line containing the substring (use `['substring', 2]` for the 2nd match).
   Reuse existing generators when they fit (max, search, bubble, insert, delete, fill, pal, …).
5. **Update `www/data/extras.js`**: add 4 quiz questions to `QZ` (`[question, [options], correctIndex]`), a `TODO` phase
   (items + `Ex. 1 QCM`, `Ex. 2 Facile`, `Ex. 3 Moyen`, `Ex. 4 Difficile`), and a `MIND` branch (4 short lines).
   Add the new lesson's main traps to the flip cards in `99-revision-finale.js` if they are important.
6. **Register the file** in `www/index.html` (script tag before `data/99-revision-finale.js`).
7. **Check**: `node scripts/check.js` must print OK. If a browser is available, open `www/index.html` and step through the new demos.
8. **Commit and push to `main`** with a message like `Lesson 08: Récursivité`. CI builds and publishes the new APK; tell the user
   the release link (https://github.com/<repo>/releases/latest).

## Mascot (live rig)

The "Zakomi" next to the bubble is drawn live by `ZK.svg()` from `www/vendor/zkchar.js`, managed by the `Masc` module in `app.js`:
one persistent `<div class="masc">` (110 px wide) moved into each slide's `#mslot` by `render()` — never rebuilt.
rAF loop ≈30 fps while talking / blending / reacting, ≈20 fps when only breathing; paused when the page is hidden or the
mascot is off screen; `prefers-reduced-motion` → static poses, no typewriter.

- **Poses:** `idle wave point open_arms cheer think shrug hips present oops jump`.
  **Expressions:** `neutral happy laugh excited surprised think sad angry wink confused dizzy`.
- **Direction:** the bubble is to the mascot's right (on screen). `point`, `wave`, `think`, `oops` already face it;
  `present` is mirrored onto the left arm in `Masc` (`FIX`). Do not use `state.flip`: it mirrors the "Z" logo.
- **Talking:** on slide open the mouth moves for `clamp(bubbleText.length / 14, 1.5, 7)` s and the bubble types out in sync
  (tap the bubble to show it all).
- **Defaults when `pose`/`expr` are absent:** cover → open_arms/excited · roadmap & mind map → present/happy ·
  to-do → think/neutral · checklist → hips/happy · flip cards → think/think · quiz → idle/neutral ·
  first slide of a chapter → wave/happy (waving on `foreL`), then idle/happy · slides with traps → point/think while talking,
  then idle/neutral · other slides rotate point / present / idle / open_arms / hips (never the same as the previous slide).
- **Reactions (~1.5 s, then back):** tap the mascot → wave + laugh + hop; demo note with ❌/✗/«خطأ»/«فخ» → oops/surprised;
  last demo step → happy + hop; note with ✓ → cheer/excited; flipping a card → think, then happy; quiz right → cheer/excited + hop,
  wrong → oops/sad. Hooks: `Masc.demo(note,k,n)`, `Masc.flip(shown)`, `Masc.quiz(ok)`, `Masc.tap()`.
- To update the rig: replace `tools/zakomi-rig/zkchar.js` and copy it to `www/vendor/zkchar.js`. Try poses in
  `tools/zakomi-rig/index.html` (open it in a browser).

## Rules

- Language: bubbles, traps and tips in clear Modern Standard Arabic (no dialect). Code, keywords and course terms stay in French/C.
- Accuracy over volume: every C snippet must compile in context; every algorithm must follow the course notation.
  If something in the lesson contradicts standard C (e.g. `void main()`), show the correct form and mention it as a trap.
- Mark algorithm notation that the professor has not shown yet with `html: NOTE_LATER` instead of guessing silently.
- Signing: the release key is NOT in the repo. The "Sign APK" step reads only the GitHub secrets
  `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` and fails if one is missing. Never commit a keystore
  (`*.keystore`, `*.jks` are git-ignored), never print the secrets, never add a fallback key.
- Do not change the secrets, `appId`, or the signing step: a different key makes updates fail to install.
- Never break existing slides; run the check before pushing.
