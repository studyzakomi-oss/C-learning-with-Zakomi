/* Lesson 01 — slides for this chapter. ch = index in CH (core.js). */
SL.push(
{ch:1,t:'هيكل الخوارزمية ↔ هيكل برنامج C',say:'كل خوارزمية لها ترتيب ثابت: <code>Def type</code> ثم <code>Def const</code> ثم <code>Def var</code> ثم <code>Debut</code> و<code>fin</code>. في C: المكتبات و<code>#define</code> فوق، ثم <code>main</code>، والمتغيرات داخلها.',
algo:A`
Algorithme Cercle
Def type : ...          { types perso }
Def const : Pi = 3,14
Def var : R, P, S : reel
Debut
   ecrire("Donner le rayon")
   lire(R)
   P ← 2 * Pi * R
   S ← Pi * R * R
   ecrire("P = ", P, " S = ", S)
fin`,
c:A`
#include <stdio.h>
#define Pi 3.14         /* Def const */
int main(void)          /* Debut */
{
    float R, P, S;      /* Def var */
    printf("Donner le rayon : ");
    scanf("%f", &R);
    P = 2 * Pi * R;
    S = Pi * R * R;
    printf("P = %.2f S = %.2f\n", P, S);
    return 0;
}                       /* fin */`,
traps:['الترتيب إجباري: type ← const ← var ← Debut ← fin.','كل متغير مستعمل يجب أن يُعرَّف في <code>Def var</code> مع نوعه، وإلا تُحسب خطأ في الامتحان.','الثابت لا يتغير أبدًا: <code>Pi ← 3</code> ممنوع.','في الخوارزمية <code>3,14</code> بفاصلة، وفي C <code>3.14</code> بنقطة.'],
oks:['استعمل <code>int main(void)</code> مع <code>return 0;</code> وليس <code>void main()</code>.']},

{ch:1,t:'الأنواع والصيغ (types & formats)',say:'اختيار النوع سؤال واحد: هل القيمة قد تحمل فاصلة؟ معدّل، سعر، نصف قطر ← <code>reel/float</code>. عدّاد، مؤشر، رقم شهر، شيء نستعمل معه <code>mod</code> ← <code>entier/int</code>.',
html:`<div class="scroll"><table class="t"><tr><th>Algorithme</th><th>C</th><th>printf</th><th>scanf</th><th>مثال</th></tr>
<tr><td class="a">entier</td><td class="c">int</td><td class="c">%d</td><td class="c">%d</td><td class="m">0 · -7 · 2026</td></tr>
<tr><td class="a">reel</td><td class="c">float</td><td class="c">%f · %.2f</td><td class="c">%f</td><td class="m">3.14</td></tr>
<tr><td class="a">reel</td><td class="c">double</td><td class="c">%f</td><td class="c">%lf</td><td class="m">3.14159265</td></tr>
<tr><td class="a">caractere</td><td class="c">char</td><td class="c">%c</td><td class="c">" %c"</td><td class="m">'a'</td></tr>
<tr><td class="a">booleen</td><td class="c">int (1/0)</td><td class="c">%d</td><td class="c">%d</td><td class="m">Vrai = 1</td></tr>
<tr><td class="a">chaine</td><td class="c">char ch[30]</td><td class="c">%s</td><td class="c">%s (sans &)</td><td class="m">"Bonjour"</td></tr></table></div>`,
traps:['<code>double</code> يُقرأ بـ <code>%lf</code> في scanf.','لقراءة حرف بعد رقم: <code>scanf(" %c", &c)</code> مع مسافة قبل <code>%c</code>.','لا يوجد نوع booléen في C: 0 = خطأ، وأي قيمة أخرى = صحيح.'],
oks:['<code>%.2f</code> تعرض رقمين بعد الفاصلة.','<code>%u</code> لعدد صحيح بدون إشارة (unsigned).']},

{ch:1,t:'المتغير: الاسم، الحجم، المدى، التعليقات',say:'لكل متغير <b>اسم</b> و<b>نوع</b> و<b>قيمة</b>، ويجب تعريفه قبل استعماله. لغة C تفرّق بين الحروف الكبيرة والصغيرة، والمتغير يعيش فقط داخل الكتلة <code>{ }</code> التي عُرِّف فيها.',
c:A`
#include <stdio.h>   /* commentaire sur plusieurs lignes */
int main(void)       // commentaire d'une ligne
{
    int a;           // déclaration
    a = 127;         // affectation
    printf("la valeur de a = %d\n", a);
    return 0;
}`,
html:`<div class="scroll"><table class="t"><tr><th>C</th><th>octets</th><th>المجال</th></tr>
<tr><td class="c">char</td><td>1</td><td class="m">-128 … 127</td></tr>
<tr><td class="c">short</td><td>2</td><td class="m">-32768 … 32767</td></tr>
<tr><td class="c">int</td><td>4</td><td class="m">-2³¹ … 2³¹-1</td></tr>
<tr><td class="c">float</td><td>4</td><td class="m">±3.4×10³⁸</td></tr>
<tr><td class="c">double</td><td>8</td><td class="m">±1.7×10³⁰⁸</td></tr></table></div>
<div class="ok"><b class="t">قواعد الاسم</b><span>يبدأ بحرف أو <code>_</code>، بدون فراغات، وليس كلمة محجوزة (<code>int</code>، <code>for</code>، <code>while</code>…). <code>compteur</code> و<code>Compteur</code> متغيران مختلفان.</span></div>`,
traps:['الدرس يكتب <code>void main()</code>؛ الشكل الصحيح في C القياسية هو <code>int main(void)</code> مع <code>return 0;</code>.','<code>char var = 353;</code> يتجاوز مجال char (حتى 127)، فتُخزَّن قيمة أخرى (353 − 256 = 97 أي \'a\').','الكلمات المحجوزة تُكتب بحروف صغيرة: <code>Int</code> ليست <code>int</code>.','حجم <code>long</code> يختلف حسب النظام (4 أو 8 بايت)؛ لا تحفظ رقمًا واحدًا له.'],
oks:['التعليق <code>/* … */</code> قد يمتد على عدة أسطر، و<code>//</code> حتى آخر السطر فقط.']},

{ch:1,t:'ecrire / lire ↔ printf / scanf',say:'قاعدة الأستاذ: <b>قبل كل lire يأتي ecrire</b> يشرح للمستخدم ماذا يكتب. وفي C: <code>printf</code> قبل كل <code>scanf</code>. وفي scanf لا تنسَ <code>&</code> أمام المتغير.',
algo:A`
Def var : A, B : entier
ecrire("Donner A et B")
lire(A, B)
ecrire("x vaut ", A)
ecrire("x")        { affiche la lettre x }
ecrire(A * 2)`,
c:A`
int A, B;
printf("Donner A et B : ");
scanf("%d %d", &A, &B);
printf("x vaut %d\n", A);
printf("x\n");
printf("%d\n", A * 2);`,
traps:['<code>scanf("%d", x)</code> بدون <code>&</code> = خطأ وانهيار البرنامج.','<code>ecrire("x")</code> يطبع الحرف x، و<code>ecrire(x)</code> يطبع قيمته.','<code>ecrire</code> ينزل سطرًا تلقائيًا، أما في C فيجب كتابة <code>\\n</code>.'],
oks:['في <code>printf</code> لا نضع <code>&</code>.']},

{ch:1,t:'التعيين ← والزيادة',say:'السهم <code>←</code> في الخوارزمية يصبح <code>=</code> في C. انتبه للفرق بين <code>y = x++</code> و<code>y = ++x</code>: جرّب التجربة بالأسفل.',
algo:A`
Def var : x, y : entier
x ← 3
y ← x        { y = x++ : copie puis augmente }
x ← x + 1
x ← x + 1    { y = ++x : augmente puis copie }
y ← x`,
c:A`
int x, y;
x = 3;
y = x++;     /* y = 3, x = 4 */

y = ++x;     /* x = 5, y = 5 */
`,
demo:{gen:'incr'},
traps:['في الخوارزمية <code>=</code> للمقارنة و<code>←</code> للتعيين. في C <code>=</code> تعيين و<code>==</code> مقارنة.'],
oks:['<code>i++</code> و<code>i = i + 1</code> و<code>i += 1</code> كلها نفس الشيء عندما تكون وحدها.']},

{ch:1,t:'div · mod · / · %',say:'في C العلامة <code>/</code> تقوم بعملين: بين عددين صحيحين هي <code>div</code>، وإذا كان أحدهما حقيقيًا فهي قسمة عادية. و<code>mod</code> تصبح <code>%</code>. جرّب بأعداد من عندك.',
algo:A`
q ← a div b     { quotient entier }
r ← a mod b     { reste }
x ← a / b       { division réelle }
{ a = (a div b) * b + (a mod b) }`,
c:A`
q = a / b;          /* a, b int */
r = a % b;
x = (float)a / b;   /* ou a / 2.0 */
/* 17 = 3 * 5 + 2 */`,
demo:{gen:'divmod',inp:[{k:'a',l:'a',v:'17'},{k:'b',l:'b',v:'5'}]},
traps:['<code>7 / 2</code> في C تعطي <code>3</code> وليس 3.5.','<code>%</code> على float = خطأ في الترجمة.','الباقي يأخذ إشارة المقسوم: <code>-7 % 2 = -1</code>.','<code>mod</code> و<code>div</code> عمليات حسابية، وليست منطقية (خطأ موجود في الملاحظات).'],
oks:['آخر رقم: <code>n % 10</code> · حذف آخر رقم: <code>n / 10</code> · قابل للقسمة: <code>n % k == 0</code>.']},

{ch:1,t:'العمليات المنطقية والأولويات',say:'<code>et</code> ← <code>&&</code>، <code>ou</code> ← <code>||</code>، <code>non</code> ← <code>!</code>. والأولوية: الأقواس، ثم non، ثم الضرب والقسمة، ثم الجمع، ثم المقارنات، ثم et، ثم ou، وأخيرًا التعيين. عند الشك: أقواس.',
html:`<div class="twin"><div class="scroll"><table class="t"><tr><th>A</th><th>B</th><th>A et B</th><th>A ou B</th><th>non A</th></tr>
<tr><td>V</td><td>V</td><td>V</td><td>V</td><td>F</td></tr><tr><td>V</td><td>F</td><td>F</td><td>V</td><td>F</td></tr><tr><td>F</td><td>V</td><td>F</td><td>V</td><td>V</td></tr><tr><td>F</td><td>F</td><td>F</td><td>F</td><td>V</td></tr></table></div>
<div class="scroll"><table class="t"><tr><th>#</th><th>Algorithme</th><th>C</th></tr>
<tr><td>1</td><td class="a">( )</td><td class="c">( )</td></tr><tr><td>2</td><td class="a">non</td><td class="c">! ++ --</td></tr><tr><td>3</td><td class="a">* / div mod</td><td class="c">* / %</td></tr><tr><td>4</td><td class="a">+ -</td><td class="c">+ -</td></tr><tr><td>5</td><td class="a">&lt; ≤ &gt; ≥</td><td class="c">&lt; &lt;= &gt; &gt;=</td></tr><tr><td>6</td><td class="a">= ≠</td><td class="c">== !=</td></tr><tr><td>7</td><td class="a">et</td><td class="c">&amp;&amp;</td></tr><tr><td>8</td><td class="a">ou</td><td class="c">||</td></tr><tr><td>9</td><td class="a">←</td><td class="c">= += -=</td></tr></table></div></div>`,
traps:['<code>2 + 3 * 4 = 14</code> وليس 20.','«x بين 10 و20» تُكتب <code>x >= 10 && x <= 20</code>، وليس <code>10 <= x <= 20</code>.']},

{ch:1,t:'تبادل متغيرين بـ Aux',say:'لتبديل A وB نحتاج صندوقًا ثالثًا مؤقتًا <code>Aux</code>، وإلا ضاعت إحدى القيمتين. شغّل التجربة وراقب الذاكرة سطرًا سطرًا.',
algo:A`
Aux ← A      { sauvegarde }
A ← B
B ← Aux`,
c:A`
Aux = A;     /* sauvegarde */
A = B;
B = Aux;`,
demo:{gen:'swap'},
traps:['<code>A ← B</code> ثم <code>B ← A</code> بدون Aux: القيمتان تصبحان B.']},

{ch:1,t:'تمرين: أرقام عدد بدون حلقة',say:'لقلب عدد من 4 أرقام نستعمل <code>mod 10</code> لأخذ آخر رقم، و<code>div 10</code> لحذفه. جرّب أي عدد من 4 أرقام.',
algo:A`
u ← n mod 10
d ← (n div 10) mod 10
c ← (n div 100) mod 10
m ← n div 1000
inv ← u*1000 + d*100 + c*10 + m
s ← u + d + c + m`,
c:A`
u = n % 10;
d = (n / 10) % 10;
c = (n / 100) % 10;
m = n / 1000;
inv = u*1000 + d*100 + c*10 + m;
s = u + d + c + m;`,
demo:{gen:'digits',inp:[{k:'n',l:'n',v:'1234'}]}}
);
