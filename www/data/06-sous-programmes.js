/* Lesson 06 — slides for this chapter. ch = index in CH (core.js). */
SL.push(
{ch:6,t:'Fonction و Procédure',say:'نقسّم البرنامج إلى قطع لها أسماء. <b>Fonction</b> تُرجع قيمة واحدة (<code>retourner</code> / <code>return</code>). <b>Procédure</b> تنفّذ عملًا ولا تُرجع شيئًا (<code>void</code>).',
algo:A`
Fonction carre(x : entier) : entier
Debut
   retourner(x * x)
fin

Procedure afficher(T : ttab ; n : entier)
Def var : i : entier
Debut
   Pour i de 1 à n faire ecrire(T[i]) finpour
fin`,
c:A`
int carre(int x)
{
    return x * x;
}

void afficher(int T[], int n)
{
    int i;
    for (i = 0; i < n; i++) printf("%d ", T[i]);
}`,
html:NOTE_LATER,
traps:['الدالة تُرجع <b>قيمة واحدة</b>؛ لإرجاع قيمتين استعمل إجراء مع العناوين.','<code>void</code> لا تحتوي <code>return valeur;</code>.']},

{ch:6,t:'الاستدعاء، البروتوتيب، المتغيرات المحلية',say:'اكتب الدالة <b>قبل main</b>، أو اكتب سطر البروتوتيب قبل main. المتغيرات داخل الدالة محلية: تولد عند الاستدعاء وتختفي عند النهاية. شغّل التجربة.',
algo:A`
Algorithme Test
Def var : a, r : entier
Debut
   a ← 3
   r ← carre(a)
   ecrire(r)
fin`,
c:A`
int carre(int x);          /* prototype */
int main(void)
{
    int a = 3, r;
    r = carre(a);
    printf("%d\n", r);       /* 9 */
    return 0;
}`,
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
Procedure permuter(var a, b : entier)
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
html:NOTE_LATER,
traps:['نسيان <code>&</code> عند الاستدعاء أو <code>*</code> داخل الدالة.','<code>scanf</code> تأخذ <code>&x</code> للسبب نفسه: لتكتب في المتغير الأصلي.']},

{ch:6,t:'التابلو كمعامل + n',say:'التابلو يُرسل دائمًا بعنوانه: الدالة تعدّله مباشرة بلا <code>*</code> ولا <code>&</code>. لكنها لا تعرف طوله، لذلك نرسل <code>n</code> معه دائمًا.',
algo:A`
Procedure remplir(var T : ttab ; n : entier)
Procedure minMax(T : ttab ; n : entier ;
                 var mn, mx : entier)`,
c:A`
void remplir(int T[], int n);
void minMax(int T[], int n, int *mn, int *mx);

remplir(T, n);           /* pas de & */
minMax(T, n, &mn, &mx);  /* & pour mn, mx */`,
html:`<div class="card"><h4>minMax كاملة</h4><pre class="m" style="margin:0;color:var(--cc);white-space:pre-wrap">void minMax(int T[], int n, int *mn, int *mx) {
    int i;
    *mn = T[0]; *mx = T[0];
    for (i = 1; i &lt; n; i++) {
        if (T[i] &lt; *mn) *mn = T[i];
        if (T[i] &gt; *mx) *mx = T[i];
    }
}</pre></div>`,
traps:['<code>remplir(&T, n)</code> خطأ: اسم التابلو عنوان أصلًا.','دالة لا تعرف طول التابلو بدون n.']},

{ch:6,t:'دالة تستدعي دالة: max2 · max3 · estPremier',say:'نكتب الفكرة مرة واحدة ونعيد استعمالها. <code>max3</code> تستعمل <code>max2</code> مرتين. و<code>estPremier</code> تُرجع 1 أو 0.',
algo:A`
Fonction max2(a, b : entier) : entier
Debut
   Si (a > b) alors retourner(a)
   Sinon retourner(b) finsi
fin
Fonction max3(a, b, c : entier) : entier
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
