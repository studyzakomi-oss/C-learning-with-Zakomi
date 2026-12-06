/* Lesson 02 — slides for this chapter. ch = index in CH (core.js). */
SL.push(
{ch:2,t:'Si … alors … finsi ↔ if',say:'الشرط البسيط: إذا كان صحيحًا تُنفَّذ التعليمات، وإلا نقفز إلى ما بعد <code>finsi</code>. في C إذا كان هناك أكثر من تعليمة واحدة، فالحاضنتان <code>{ }</code> إجباريتان.',
algo:A`
Si (m ≥ 10) alors
   ecrire("admis")
   nb ← nb + 1
finsi`,
c:A`
if (m >= 10) {
    printf("admis\n");
    nb++;
}`,
traps:['بدون <code>{ }</code>: فقط السطر الأول يتبع if، والثاني يُنفَّذ دائمًا.','لا تضع <code>;</code> بعد <code>if (...)</code>: يصبح الشرط فارغًا.','كل <code>Si</code> له <code>finsi</code> خاص به.']},

{ch:2,t:'Si … Sinon ↔ if … else',say:'حالتان متعاكستان: ناجح أو راسب، زوجي أو فردي. بعد <code>Sinon</code> <b>لا نكتب أي شرط</b>، فهي تغطي «كل ما تبقّى» تلقائيًا. جرّب عددًا.',
algo:A`
Def var : x, r : entier
r ← x mod 2
Si (r = 0) alors
   ecrire(x, " est pair")
Sinon
   ecrire(x, " est impair")
finsi`,
c:A`
int x, r;
r = x % 2;
if (r == 0)
    printf("%d est pair\n", x);
else
    printf("%d est impair\n", x);
`,
demo:{gen:'pair',inp:[{k:'x',l:'x',v:'14'}]},
traps:['مثال الأستاذ المضاد: «admis» داخل Si، ثم «redoublant» خارجها ← مع m = 15 يطبع الاثنين!','<code>if (r = 0)</code> تعيين وليس مقارنة.']},

{ch:2,t:'الشروط المتداخلة ↔ else if',say:'عند وجود مجالات متتالية (تخفيضات، تقديرات) نستعمل Si داخل Sinon. في C يصبح <code>else if</code>. جرّب مبالغ مختلفة وشاهد أي فرع يُنفَّذ.',
algo:A`
Si (m ≥ 5000) alors
   x ← m * 10 / 100
Sinon
   Si (m ≥ 2000) alors
      x ← m * 5 / 100
   Sinon
      x ← 0
   finsi
finsi
ecrire("net = ", m - x)`,
c:A`
if (m >= 5000)
    x = m * 10 / 100;

else if (m >= 2000)
    x = m * 5 / 100;

else
    x = 0;


printf("net = %.2f\n", m - x);`,
demo:{gen:'remise',inp:[{k:'m',l:'montant',v:'3000'}]},
traps:['إذا كان m من نوع int فإن <code>m * 5 / 100</code> قسمة صحيحة؛ عرّف m بـ float.','الشروط المستقلة (عدة if منفصلة) تُفحص كلها؛ المتداخلة تتوقف عند أول فرع صحيح.']},

{ch:2,t:'Selon … cas ↔ switch',say:'<code>Selon</code> لاختيار بين <b>قيم دقيقة</b> لعدد صحيح أو حرف. في C كل <code>case</code> ينتهي بـ <code>break</code>. جرّب شهرًا، ثم جرّب «نسيان break» لترى ماذا يحدث.',
algo:A`
Selon (M) faire
   1, 3, 5, 7, 8, 10, 12 :
      ecrire("31 jours")
   4, 6, 9, 11 :
      ecrire("30 jours")
   2 : ecrire("28 jours")
   Sinon : ecrire("Erreur")
finselon`,
c:A`
switch (M) {
  case 1: case 3: case 5: case 7: case 8: case 10: case 12:
    printf("31 jours\n"); break;
  case 4: case 6: case 9: case 11:
    printf("30 jours\n"); break;
  case 2: printf("28 jours\n"); break;
  default: printf("Erreur\n");
}`,
demo:{gen:'selon',inp:[{k:'M',l:'M',v:'4'},{k:'brk',l:'break',v:'avec',opts:['avec','sans']}]},
traps:['المتغير يجب أن يكون <code>entier</code> أو <code>caractere</code>، أبدًا reel.','Selon تختبر المساواة فقط: <code>m > 10 :</code> مستحيل ← استعمل Si.','بدون <code>break</code> يُكمل التنفيذ في الـ case التالي.','<code>case var:</code> بمتغير لا يُترجم؛ استعمل <code>#define VAR 2</code>.','الدرس (القاعدة 11) يقول إن <code>int const var = 2; … case var:</code> مسموح؛ هذا صحيح في C++ فقط، وفي C يعطي خطأ ترجمة.','قيمتان متساويتان في <code>case</code> (مثلًا <code>case 2:</code> مرتين) = خطأ ترجمة.','<code>case 7.5:</code> ممنوع: القيم صحيحة أو حروف فقط، و<code>case 1+1:</code> مسموح لأنها ثابتة.'],
oks:['<code>Sinon :</code> ↔ <code>default:</code> (اختياري، واحد فقط، ويمكن وضعه في أي مكان داخل switch).','عدة case تشترك في break واحد: <code>case \'a\': case \'A\':</code>','الأستاذ: «المحدِّد (selecteur) يجب أن يكون entier أو caractere أو تعبيرًا يعطي أحدهما».','<code>switch</code> داخل <code>switch</code> مسموح.']},

{ch:2,t:'الحد الأقصى لعددين وثلاثة (Max)',say:'طريقتان لإيجاد الأكبر. الثانية هي نفس فكرة max في التابلو لاحقًا: نفترض قيمة ثم نصحّحها.',
algo:A`
{ méthode 1 }
Si (b > a) alors max ← b
Sinon max ← a
finsi
{ méthode 2 }
max ← a
Si (b > max) alors max ← b finsi
Si (c > max) alors max ← c finsi`,
c:A`
/* methode 1 */
if (b > a) max = b;
else max = a;

/* methode 2 */
max = a;
if (b > max) max = b;
if (c > max) max = c;`,
demo:{gen:'max3',inp:[{k:'a',l:'a',v:'4'},{k:'b',l:'b',v:'9'},{k:'c',l:'c',v:'2'}]}},

{ch:2,t:'أي بنية أختار؟ + فخاخ الشروط',say:'اقرأ نص التمرين وابحث عن الكلمة المفتاح، ثم اختر البنية.',
html:`<div class="scroll"><table class="t"><tr><th>الحالة في التمرين</th><th>Algorithme</th><th>C</th></tr>
<tr><td>«إذا ... اعرض»</td><td class="a">Si … finsi</td><td class="c">if</td></tr>
<tr><td>حالتان متعاكستان</td><td class="a">Si … Sinon … finsi</td><td class="c">if … else</td></tr>
<tr><td>عدة مجالات (تقديرات، تخفيضات)</td><td class="a">Si imbriqués</td><td class="c">if … else if … else</td></tr>
<tr><td>قيم دقيقة (شهر، قائمة)</td><td class="a">Selon</td><td class="c">switch</td></tr></table></div>
<div class="card" style="margin-top:12px"><h4>سنة كبيسة (bissextile)</h4><div class="twin"><pre class="m" style="margin:0;color:var(--alg);white-space:pre-wrap">Si ((a mod 4 = 0 et a mod 100 ≠ 0)
     ou a mod 400 = 0) alors</pre><pre class="m" style="margin:0;color:var(--cc);white-space:pre-wrap">if ((a % 4 == 0 && a % 100 != 0)
     || a % 400 == 0)</pre></div></div>`,
traps:['<code>if (x = 5)</code> دائمًا صحيح (تعيين).','<code>10 &lt; x &lt; 20</code> خطأ ← <code>x > 10 && x < 20</code>.','لا شرط بعد <code>Sinon</code>.']}
);
