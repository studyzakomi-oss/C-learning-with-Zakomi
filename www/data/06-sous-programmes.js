/* Lesson 06 — slides for this chapter. ch = index in CH (core.js). */
SL.push(
{ch:6,t:'Fonction و Procédure',say:'نقسّم البرنامج إلى قطع لها أسماء. <b>Fonction</b> تُرجع قيمة واحدة (<code>retourner</code> / <code>return</code>). <b>Procédure</b> تنفّذ عملًا ولا تُرجع شيئًا (<code>void</code>).',
algo:A`
Fonction somme(a : entier, b : entier) : entier
Def var : s : entier
Debut
   s ← a + b
   retourner(s)
fin

Procedure aff_tab(T : tab, n : entier)
Def var : i : entier
Debut
   Pour i de 1 à n faire
      ecrire(T[i])
   finpour
fin`,
c:A`
int somme(int a, int b)
{
    int s;
    s = a + b;
    return s;
}

void aff_tab(int T[], int n)
{
    int i;
    for (i = 0; i < n; i++)
        printf("%d\n", T[i]);

}`,
html:`<div class="scroll"><table class="t"><tr><th>الجزء</th><th>Procedure</th><th>Fonction</th></tr>
<tr><td>الرأس (signature)</td><td class="a">Procedure Nom(paramètres)</td><td class="a">Fonction Nom(paramètres) : type</td></tr>
<tr><td>الجزء التصريحي</td><td class="a" colspan="2">Def var : … (متغيرات محلية)</td></tr>
<tr><td>الجسم</td><td class="a">Debut … fin</td><td class="a">Debut … retourner(valeur) … fin</td></tr></table></div>`,
traps:['الدالة تُرجع <b>قيمة واحدة</b>؛ لإرجاع قيمتين استعمل إجراء مع <code>var</code> (وفي C العناوين).','<code>void</code> لا تحتوي <code>return valeur;</code>.','في ملاحظات الأستاذ صيغة أخرى للإرجاع: <code>Nom_Fonction ← valeur</code>؛ استعمل <code>retourner(valeur)</code> إلا إذا طلب الأستاذ غير ذلك.'],
oks:['تعريف الأستاذ: الإجراء «module» ينفّذ عملًا على جزء من معطيات الخوارزمية، والدالة «module» تحسب قيمة.']},

{ch:6,t:'الاستدعاء، البروتوتيب، المتغيرات المحلية',say:'اكتب الدالة <b>قبل main</b>، أو اكتب سطر البروتوتيب قبل main. المتغيرات داخل الدالة محلية: تولد عند الاستدعاء وتختفي عند النهاية. شغّل التجربة.',
algo:A`
Algorithme Test
Def var : a, r : entier
Debut
   a ← 3
   r ← carre(a)
   ecrire(r)
fin
{ Fonction carre(x : entier) : entier }`,
c:A`
int carre(int x);          /* prototype */
int main(void)
{
    int a = 3, r;
    r = carre(a);
    printf("%d\n", r);       /* 9 */
    return 0;
}
int carre(int x) { return x * x; }`,
demo:{gen:'call'},
traps:['البروتوتيب ينتهي بـ <code>;</code>، والتعريف لا.','عدد ونوع المعاملات عند الاستدعاء = نفس التعريف.']},

{ch:6,t:'الإرسال بالقيمة (passage par valeur)',say:'الدالة تستقبل <b>نسخة</b> من القيمة. تغيير النسخة لا يلمس الأصل. سؤال الامتحان المشهور: كم تصبح a؟ شغّل.',
algo:A`
Procedure f(x : entier)
Debut
   x ← 10
fin
{ dans l'algorithme principal }
a ← 5
f(a)
ecrire(a)     { 5 }`,
c:A`
void f(int x)
{
    x = 10;
}

int a = 5;
f(a);
printf("%d\n", a);   /* 5 */`,
demo:{gen:'byval'},
traps:['<code>a</code> تبقى 5 !']},

{ch:6,t:'الإرسال بالعنوان (par adresse / var)',say:'لكي تغيّر الدالة المتغير الأصلي نرسل <b>عنوانه</b>: في التعريف <code>int *x</code>، عند الاستدعاء <code>f(&a)</code>، وداخل الدالة <code>*x</code> = الصندوق الأصلي. في الخوارزمية نكتب <code>var</code> قبل المعامل.',
algo:A`
Procedure permuter(var a : entier, var b : entier)
Def var : aux : entier
Debut
   aux ← a
   a ← b
   b ← aux
fin
{ appel : permuter(x, y) }`,
c:A`
void permuter(int *a, int *b)
{
    int aux = *a;
    *a = *b;
    *b = aux;
}

/* appel : */ permuter(&x, &y);`,
demo:{gen:'byref'},
html:`<div class="scroll"><table class="t"><tr><th>نوع المعامل (الأستاذ)</th><th>Algorithme</th><th>C</th></tr>
<tr><td>paramètre donnée: القيمة تبقى دون تغيير</td><td class="a">a : entier</td><td class="c">int a</td></tr>
<tr><td>paramètre donnée-résultat: يمكن تعديله</td><td class="a">var a : entier</td><td class="c">int *a · appel f(&x)</td></tr></table></div>`,
traps:['<code>var</code> تُكتب أمام <b>كل</b> معامل يتغيّر: <code>(var a : entier, var b : entier)</code>.','نسيان <code>&</code> عند الاستدعاء أو <code>*</code> داخل الدالة.','<code>scanf</code> تأخذ <code>&x</code> للسبب نفسه: لتكتب في المتغير الأصلي.']},

{ch:6,t:'التابلو كمعامل + n',say:'التابلو يُرسل دائمًا بعنوانه: الدالة تعدّله مباشرة بلا <code>*</code> ولا <code>&</code>. لكنها لا تعرف طوله، لذلك نرسل <code>n</code> معه دائمًا.',
algo:A`
Procedure Rempliretab(var T : tab, n : entier)
Def var : i : entier
Debut
   Pour i de 1 à n faire
      Répéter
         ecrire("Donner l'élément T[", i, "]")
         lire(T[i])
      jusqu'à (T[i] ≥ 0 et T[i] ≤ 20)
   finpour
fin
Fonction somme_tab(T : tab, n : entier) : entier
Def var : i, s : entier
Debut
   s ← 0
   Pour i de 1 à n faire s ← s + T[i] finpour
   retourner(s)
fin`,
c:A`
void Rempliretab(int T[], int n)
{
    int i;
    for (i = 0; i < n; i++)

        do {
            printf("Donner l'element T[%d] : ", i + 1);
            scanf("%d", &T[i]);
        } while (!(T[i] >= 0 && T[i] <= 20));
}

int somme_tab(int T[], int n)
{
    int i, s = 0;

    for (i = 0; i < n; i++) s = s + T[i];
    return s;
}`,
html:`<div class="card"><h4>minMax كاملة</h4><pre class="m" style="margin:0;color:var(--cc);white-space:pre-wrap">void minMax(int T[], int n, int *mn, int *mx) {
    int i;
    *mn = T[0]; *mx = T[0];
    for (i = 1; i &lt; n; i++) {
        if (T[i] &lt; *mn) *mn = T[i];
        if (T[i] &gt; *mx) *mx = T[i];
    }
}</pre></div>`,
traps:['<code>Rempliretab(&T, n)</code> خطأ: اسم التابلو عنوان أصلًا.','دالة لا تعرف طول التابلو بدون n.','الأستاذ يكتب <code>var T</code> للإجراء الذي يملأ التابلو (يغيّره)، و<code>T</code> بدون var للعرض والمجموع.'],
oks:['داخل Rempliretab يمكن استدعاء إجراء القراءة: <code>lire_nombre2(T[i], 0, 20)</code>.']},

{ch:6,t:'تمرين الأستاذ: إجراء قراءة مراقَبة + دالة somme',say:'نكتب القراءة المراقبة مرة واحدة في إجراء له الحدّان <code>min</code> و<code>max</code>، ثم نستدعيه لكل عدد. الدالة <code>somme</code> تعيد استعمالها أيضًا: مجموع 4 أعداد = somme(somme(n1, n2), somme(n3, n4)).',
algo:A`
Procedure lire_nombre2(var a : entier, min : entier, max : entier)
Debut
   Répéter
      ecrire("donner un nombre entre ", min, " et ", max)
      lire(a)
   jusqu'à (a ≥ min et a ≤ max)
fin
{ Algorithme principal }
lire_nombre2(n1, 1, 40)
lire_nombre2(n2, 2, 30)
X ← somme(n1, n2)
ecrire("la somme = ", X)`,
c:A`
void lire_nombre2(int *a, int min, int max)
{

    do {
        printf("donner un nombre entre %d et %d : ", min, max);
        scanf("%d", a);              /* a est deja une adresse */
    } while (!(*a >= min && *a <= max));
}
/* main */
lire_nombre2(&n1, 1, 40);
lire_nombre2(&n2, 2, 30);
X = somme(n1, n2);
printf("la somme = %d\n", X);`,
traps:['بدون <code>var</code> أمام <code>a</code> يقرأ الإجراء القيمة لكن لا يغيّر <code>n1</code> الأصلي.','في C: داخل الإجراء <code>scanf("%d", a)</code> بدون <code>&</code>، لأن <code>a</code> مؤشر أصلًا.'],
oks:['تمرين الأستاذ الأول: <code>Procedure lire_Nombre1(var a : entier)</code> تقرأ عددًا بين 1 و100 بـ Répéter.']},

{ch:6,t:'دالة تستدعي دالة: max2 · max3 · estPremier',say:'نكتب الفكرة مرة واحدة ونعيد استعمالها. <code>max3</code> تستعمل <code>max2</code> مرتين. و<code>estPremier</code> تُرجع 1 أو 0.',
algo:A`
Fonction max2(a : entier, b : entier) : entier
Debut
   Si (a > b) alors retourner(a)
   Sinon retourner(b) finsi
fin
Fonction max3(a : entier, b : entier, c : entier) : entier
Debut
   retourner(max2(a, max2(b, c)))
fin`,
c:A`
int max2(int a, int b)
{
    if (a > b) return a;
    return b;
}
int max3(int a, int b, int c)
{
    return max2(a, max2(b, c));
}`,
demo:{gen:'max3f',inp:[{k:'a',l:'a',v:'4'},{k:'b',l:'b',v:'9'},{k:'c',l:'c',v:'2'}]},
html:`<div class="card"><h4>estPremier</h4><pre class="m" style="margin:0;color:var(--cc);white-space:pre-wrap">int estPremier(int n) {
    int i;
    if (n &lt; 2) return 0;
    for (i = 2; i &lt;= n / 2; i++)
        if (n % i == 0) return 0;
    return 1;
}</pre></div>`}
);
