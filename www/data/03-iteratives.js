/* Lesson 03 — slides for this chapter. ch = index in CH (core.js). */
SL.push(
{ch:3,t:'Pour ↔ for',say:'نستعمل <code>Pour</code> عندما نعرف عدد التكرارات مسبقًا. العدّاد يتقدّم وحده: لا تكتب <code>i ← 1</code> قبلها ولا <code>i ← i + 1</code> داخلها. شغّل التتبع.',
algo:A`
S ← 0
Pour i de 1 à n faire
   S ← S + i
finpour
ecrire(S)`,
c:A`
S = 0;
for (i = 1; i <= n; i++)
    S = S + i;

printf("%d\n", S);`,
demo:{gen:'forsum',inp:[{k:'n',l:'n',v:'4'}]},
html:`<div class="scroll"><table class="t"><tr><th>الخطوة</th><th>Algorithme</th><th>C</th></tr>
<tr><td>+1</td><td class="a">Pour i de 1 à n faire</td><td class="c">for (i = 1; i &lt;= n; i++)</td></tr>
<tr><td>−1</td><td class="a">Pour i de 20 à 1 (pas = -1) faire</td><td class="c">for (i = 20; i &gt;= 1; i--)</td></tr>
<tr><td>+2</td><td class="a">Pour i de 1 à 20 (pas = 2) faire</td><td class="c">for (i = 1; i &lt;= 20; i += 2)</td></tr></table></div>`,
traps:['بدون <code>(pas = -1)</code> الحلقة «de 20 à 1» لا تُنفَّذ أبدًا.','لا تغيّر العدّاد ولا الحد داخل الحلقة.','<code>for (...);</code> مع <code>;</code> = حلقة فارغة.','عدد الدورات = fin − debut + 1.'],
oks:['تصحيح الأستاذ: <code>(pas = 1)</code> هي القيمة الافتراضية فلا داعي لكتابتها، ولا نكتب <code>i ← 1</code> قبل Pour.','الأعداد الفردية من 1 إلى 20: <code>Pour i de 1 à 20 (pas = 2) faire</code>، أو Pour عادية مع <code>Si (i mod 2 ≠ 0)</code>.']},

{ch:3,t:'Tant que ↔ while',say:'الاختبار يكون <b>قبل</b> كل دورة، فقد تُنفَّذ الحلقة 0 مرة. أنت المسؤول عن تهيئة المتغير وتقديمه داخل الحلقة.',
algo:A`
i ← 1
Tant que (i ≤ n) faire
   ecrire(i)
   i ← i + 1
fintantque`,
c:A`
i = 1;
while (i <= n) {
    printf("%d\n", i);
    i++;
}`,
demo:{gen:'whileshow',inp:[{k:'n',l:'n',v:'3'}]},
traps:['نسيان <code>i ← i + 1</code> = حلقة لا نهائية.','<code>int i = 10; while (i < 5)</code> ← 0 دورة.']},

{ch:3,t:'Répéter … jusqu\'à ↔ do … while',say:'الاختبار <b>بعد</b> الدورة، فتُنفَّذ مرة على الأقل: مثالية لمراقبة الإدخال. انتبه: <code>jusqu\'à (C)</code> تتوقف عندما يصبح C صحيحًا، و<code>while (C)</code> تستمر ما دام C صحيحًا. الشرطان متعاكسان.',
algo:A`
Répéter
   ecrire("Note (0 à 20)")
   lire(note)
jusqu'à (note ≥ 0 et note ≤ 20)`,
c:A`
do {
    printf("Note (0 a 20) : ");
    scanf("%f", &note);
} while (note < 0 || note > 20);`,
demo:{gen:'saisie',inp:[{k:'v',l:'القيم المُدخلة',v:'25, -3, 14'}]},
traps:['<code>jusqu\'à (C)</code> ↔ <code>while (!(C))</code>.','قانون De Morgan: <code>non(A et B) = non A ou non B</code>.','<code>;</code> بعد <code>while (...)</code> في do…while إجبارية.'],
oks:['مقارنة: for عدد معروف · while قد لا تُنفَّذ · do…while مرة على الأقل.']},

{ch:3,t:'Répéter مع سؤال «هل تريد المتابعة؟» (O/N)',say:'عندما لا نعرف عدد الطلبة مسبقًا، نحسب معدّل طالب ثم نسأل: «طالب آخر؟». نتوقف عندما يجيب المستخدم بغير O. هذا مثال الدرس.',
algo:A`
Répéter
   ecrire("Donner la note 1")
   lire(N1)
   ecrire("Donner la note 2")
   lire(N2)
   Moy ← N1 * 0,8 + N2 * 0,2
   ecrire("Moyenne : ", Moy)
   ecrire("Un autre étudiant (O/N) ?")
   lire(rep)
jusqu'à (rep ≠ 'O' et rep ≠ 'o')`,
c:A`
do {
    printf("Donner la note 1 : ");
    scanf("%f", &N1);
    printf("Donner la note 2 : ");
    scanf("%f", &N2);
    Moy = N1 * 0.8 + N2 * 0.2;
    printf("Moyenne : %.2f\n", Moy);
    printf("Un autre etudiant (O/N) ? ");
    scanf(" %c", &rep);
} while (rep == 'O' || rep == 'o');`,
html:`<div class="scroll"><table class="t"><tr><th>القاعدة التي يجب حفظها</th><th>الحلقة</th></tr>
<tr><td>عدد التكرارات معروف مسبقًا</td><td class="c">for · Pour</td></tr>
<tr><td>غير معروف، ويجب التنفيذ مرة على الأقل</td><td class="c">do…while · Répéter</td></tr>
<tr><td>غير معروف، وقد لا يُنفَّذ أبدًا (0 مرة)</td><td class="c">while · Tant que</td></tr></table></div>`,
traps:['الدرس يكتب <code>fflush(stdin)</code> ثم <code>scanf("%c")</code>: <code>fflush(stdin)</code> غير مضمون في C القياسية؛ الحل الصحيح مسافة قبل <code>%c</code>: <code>scanf(" %c", &rep)</code>.','في الدرس: <code>while (note&lt;0) || (note&gt;20);</code> خطأ ترجمة؛ الشرط كله بين قوسين: <code>while (note &lt; 0 || note &gt; 20);</code>.','<code>jusqu\'à (rep ≠ \'O\' et rep ≠ \'o\')</code> عكسه <code>while (rep == \'O\' || rep == \'o\')</code> (قانون De Morgan).']},

{ch:3,t:'الأنماط المحفوظة: مجموع، جداء، عدّاد',say:'ثلاثة قوالب ستستعملها في كل التمارين: المجموع يبدأ بـ <code>0</code>، الجداء يبدأ بـ <code>1</code>، والعدّاد يبدأ بـ <code>0</code> ويزيد عند الشرط. المثال: العاملي <code>n!</code>.',
algo:A`
Répéter
   ecrire("n ≥ 0 ?")
   lire(n)
jusqu'à (n ≥ 0)
F ← 1
Pour i de 2 à n faire
   F ← F * i
finpour
ecrire(n, "! = ", F)`,
c:A`
do {
    printf("n >= 0 ? ");
    scanf("%d", &n);
} while (n < 0);
F = 1;
for (i = 2; i <= n; i++)
    F = F * i;

printf("%d! = %d\n", n, F);`,
demo:{gen:'fact',inp:[{k:'n',l:'n',v:'5'}]},
html:`<div class="scroll"><table class="t"><tr><th>القالب</th><th>Algorithme</th><th>C</th></tr>
<tr><td>مجموع</td><td class="a">S ← 0 · S ← S + x</td><td class="c">S = 0; S = S + x;</td></tr>
<tr><td>جداء</td><td class="a">P ← 1 · P ← P * x</td><td class="c">P = 1; P = P * x;</td></tr>
<tr><td>عدّاد</td><td class="a">nb ← 0 · Si (cond) alors nb ← nb + 1</td><td class="c">nb = 0; if (cond) nb++;</td></tr></table></div>`,
traps:['الجداء يبدأ بـ 1 وليس 0، وإلا تكون النتيجة دائمًا 0.']},

{ch:3,t:'قائمة تتكرر: Répéter + Selon',say:'نمط شائع في الامتحان: قائمة اختيارات تتكرر حتى يختار المستخدم 0.',
algo:A`
Répéter
   ecrire("1.Jouer 0.Quitter")
   lire(choix)
   Selon (choix) faire
      1 : ecrire("On joue")
      0 : ecrire("Au revoir")
      Sinon : ecrire("Invalide")
   finselon
jusqu'à (choix = 0)`,
c:A`
do {
    printf("1.Jouer 0.Quitter\n");
    scanf("%d", &choix);
    switch (choix) {
      case 1: printf("On joue\n"); break;
      case 0: printf("Au revoir\n"); break;
      default: printf("Invalide\n");
    }
} while (choix != 0);`,
demo:{gen:'menu',inp:[{k:'v',l:'الاختيارات',v:'1, 7, 0'}]}},

{ch:3,t:'حلقات متداخلة: الهرم والعدد الأول',say:'الحلقة الداخلية تُكمل دورة كاملة لكل قيمة من الخارجية. مثال الهرم: لكل سطر i نطبع مسافات ثم نجومًا. غيّر n وشاهد.',
algo:A`
Pour i de 1 à n faire
   Pour j de 1 à n - i faire
      ecrire(" ")
   finpour
   Pour j de 1 à 2*i - 1 faire
      ecrire("*")
   finpour
   { retour à la ligne }
finpour`,
c:A`
for (i = 1; i <= n; i++) {
    for (j = 1; j <= n - i; j++)
        printf(" ");

    for (j = 1; j <= 2*i - 1; j++)
        printf("*");

    printf("\n");
}`,
demo:{gen:'pyr',inp:[{k:'n',l:'n',v:'4'}]},
html:`<div class="card"><h4>هل n أوّلي؟ (premier)</h4><div class="twin"><pre class="m" style="margin:0;color:var(--alg);white-space:pre-wrap">nb ← 0
Pour i de 1 à n faire
   Si (n mod i = 0) alors nb ← nb + 1 finsi
finpour
Si (nb = 2) alors ecrire("premier") finsi</pre><pre class="m" style="margin:0;color:var(--cc);white-space:pre-wrap">nb = 0;
for (i = 1; i &lt;= n; i++)
    if (n % i == 0) nb++;

if (nb == 2) printf("premier\n");</pre></div></div>`,
traps:['بعد <code>for (i = 1; i <= 3; i++);</code> تكون قيمة i هي 4.']}
);
