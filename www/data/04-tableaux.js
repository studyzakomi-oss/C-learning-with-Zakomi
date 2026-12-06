/* Lesson 04 — slides for this chapter. ch = index in CH (core.js). */
SL.push(
{ch:4,t:'تعريف التابلو: الفهارس من 1 أو من 0',say:'نفس الخانة لها رقمان: في الخوارزمية الترقيم من <b>1 إلى n</b>، وفي C من <b>0 إلى n-1</b>. الرقم الأخضر فوق الخانة للخوارزمية، والبرتقالي تحتها لـ C.',
algo:A`
Def const
   Binf = 1
   Bsup = 100
Def type
   ttab = tableau [Binf .. Bsup] entier
Def var
   T : ttab
   n, i : entier   { taille réelle }`,
c:A`
#define N 100

int T[N];
int n, i;           /* taille reelle */
int A[5] = {1, 10, 9, 4, 5};
int B[] = {1, 2, 3};      /* taille 3 */`,
demo:{gen:'idx'},
traps:['<code>int T[10]</code>: آخر خانة <code>T[9]</code>. و<code>T[10]</code> = débordement.','الحجم بين <code>[ ]</code> ثابت، وليس متغيرًا مقروءًا من لوحة المفاتيح.','<code>int D[4]; D = {2,3,5,7};</code> ممنوع.'],
oks:['الحجم الأقصى (N) ≠ الطول الحقيقي (n). نعمل دائمًا من 1 إلى n.']},

{ch:4,t:'قراءة الطول وملء التابلو',say:'أولًا نقرأ n ونحميه بـ Répéter، ثم نملأ الخانات بحلقة Pour. شاهد المؤشر يملأ الخانات.',
algo:A`
Répéter
   ecrire("Donner la taille")
   lire(n)
jusqu'à (n > 0 et n ≤ 100)
Pour i de 1 à n faire
   ecrire("T[", i, "] = ")
   lire(T[i])
finpour`,
c:A`
do {
    printf("Donner la taille : ");
    scanf("%d", &n);
} while (!(n > 0 && n <= N));
for (i = 0; i < n; i++) {
    printf("T[%d] = ", i + 1);
    scanf("%d", &T[i]);
}`,
demo:{gen:'fill',inp:[{k:'v',l:'القيم',v:'7, 3, 12, 5, 9'}]},
traps:['<code>&T[i]</code> في scanf: لا تنسَ <code>&</code>.']},

{ch:4,t:'Max / Min في التابلو',say:'نفترض أن الأكبر هو الأول <code>T[1]</code>، ثم نمرّ من الثاني إلى n. لا نبدأ أبدًا بـ <code>0</code>: إذا كانت كل القيم سالبة سنعرض 0 وهو غير موجود. جرّب قيمًا سالبة.',
algo:A`
Max ← T[1]
Pour i de 2 à n faire
   Si (T[i] > Max) alors
      Max ← T[i]
   finsi
finpour
ecrire(Max)`,
c:A`
max = T[0];
for (i = 1; i < n; i++)
    if (T[i] > max)
        max = T[i];


printf("%d\n", max);`,
demo:{gen:'max',inp:[{k:'v',l:'T',v:'4, -2, 9, 1, 7, 3'}]},
traps:['<code>Max ← 0</code> خطأ صحّحه الأستاذ على السبورة.','للـ Min: نفس الشيء مع <code>&lt;</code>.'],
oks:['لمعرفة موقع الأكبر: احفظ <code>imax ← i</code> بدل القيمة.']},

{ch:4,t:'المجموع، المتوسط، العدّ',say:'نفس قوالب الحلقات، لكن على خانات التابلو. المتوسط حقيقي، فانتبه للقسمة في C.',
algo:A`
S ← 0
nb ← 0
Pour i de 1 à n faire
   S ← S + T[i]
   Si (T[i] mod 2 = 0) alors
      nb ← nb + 1
   finsi
finpour
moy ← S / n`,
c:A`
S = 0;
nb = 0;
for (i = 0; i < n; i++) {
    S = S + T[i];
    if (T[i] % 2 == 0)
        nb++;

}
moy = (float)S / n;`,
demo:{gen:'sum',inp:[{k:'v',l:'T',v:'4, 7, 10, 3'}]},
traps:['<code>S / n</code> بين int و int تعطي قسمة صحيحة: استعمل <code>(float)S / n</code>.']},

{ch:4,t:'البحث عن قيمة x (العلم Trouve)',say:'نستعمل <code>Tant que</code> لأنها تتوقف فور إيجاد x، بعكس Pour التي تكمل إلى النهاية. <code>Trouve</code> علم (drapeau) يبدأ بـ 0. غيّر x وجرّب قيمة غير موجودة.',
algo:A`
Trouve ← 0
i ← 1
Tant que (i ≤ n et Trouve = 0) faire
   Si (T[i] = x) alors
      Trouve ← 1
   finsi
   i ← i + 1
fintantque
Si (Trouve = 1) alors ecrire("existe")
Sinon ecrire("n'existe pas") finsi`,
c:A`
trouve = 0;
i = 0;
while (i < n && trouve == 0) {
    if (T[i] == x)
        trouve = 1;

    i++;
}
if (trouve == 1) printf("existe\n");
else printf("n'existe pas\n");`,
demo:{gen:'search',inp:[{k:'v',l:'T',v:'5, 8, 2, 9, 4'},{k:'x',l:'x',v:'9'}]},
oks:['لمعرفة الموقع: ضع <code>i ← i + 1</code> داخل <code>Sinon</code>، فيبقى i على الخانة.']},

{ch:4,t:'الإدراج: الإزاحة إلى اليمين',say:'لإدراج v في الموقع pos نبدأ <b>من النهاية</b> وننقل كل خانة خطوة لليمين، ثم نضع v، ثم n ← n + 1. لو بدأنا من البداية لمسحنا القيم قبل نسخها.',
algo:A`
Pour i de n à pos (pas = -1) faire
   T[i + 1] ← T[i]
finpour
T[pos] ← v
n ← n + 1`,
c:A`
for (i = n - 1; i >= pos - 1; i--)
    T[i + 1] = T[i];

T[pos - 1] = v;     /* pos humain 1..n+1 */
n++;`,
demo:{gen:'insert',inp:[{k:'v',l:'T',v:'3, 8, 12, 20'},{k:'pos',l:'pos',v:'2'},{k:'x',l:'v',v:'5'}]},
traps:['الإدراج: من النهاية. الحذف: من البداية.','لا تنسَ <code>n ← n + 1</code>.']},

{ch:4,t:'الحذف: الإزاحة إلى اليسار',say:'لحذف الخانة pos ننسخ كل خانة بعدها خطوة لليسار، <b>بدءًا من pos</b>، ثم n ← n − 1.',
algo:A`
Pour i de pos à n - 1 faire
   T[i] ← T[i + 1]
finpour
n ← n - 1`,
c:A`
for (i = pos - 1; i < n - 1; i++)
    T[i] = T[i + 1];

n--;`,
demo:{gen:'delete',inp:[{k:'v',l:'T',v:'3, 8, 12, 20, 25'},{k:'pos',l:'pos',v:'2'}]}},

{ch:4,t:'الترتيب بالفقاعات (tri à bulles)',say:'نقارن كل جارين: إذا كان الأول أكبر نبادلهما بـ <code>aux</code>. بعد كل دورة يصعد الأكبر إلى الآخر، لذلك الحلقة الداخلية تتوقف عند <code>n - 1 - i</code>. شغّل وراقب.',
algo:A`
Pour i de 1 à n - 1 faire
   Pour j de 1 à n - i faire
      Si (T[j] > T[j + 1]) alors
         aux ← T[j]
         T[j] ← T[j + 1]
         T[j + 1] ← aux
      finsi
   finpour
finpour`,
c:A`
for (i = 0; i < n - 1; i++)
    for (j = 0; j < n - 1 - i; j++)
        if (T[j] > T[j + 1]) {
            aux = T[j];
            T[j] = T[j + 1];
            T[j + 1] = aux;
        }

`,
demo:{gen:'bubble',inp:[{k:'v',l:'T',v:'5, 1, 4, 2, 8'}]},
oks:['ترتيب بالاختيار (sélection): نبحث عن الأصغر بين i و n ونضعه في الخانة i.']},

{ch:4,t:'الترتيب بالاختيار (tri par sélection)',say:'في كل دورة نبحث عن موقع الأصغر <code>imin</code> في الجزء غير المرتب، ثم نبادله مع الخانة i.',
algo:A`
Pour i de 1 à n - 1 faire
   imin ← i
   Pour j de i + 1 à n faire
      Si (T[j] < T[imin]) alors imin ← j finsi
   finpour
   aux ← T[i]
   T[i] ← T[imin]
   T[imin] ← aux
finpour`,
c:A`
for (i = 0; i < n - 1; i++) {
    imin = i;
    for (j = i + 1; j < n; j++)
        if (T[j] < T[imin]) imin = j;

    aux = T[i];
    T[i] = T[imin];
    T[imin] = aux;
}`,
demo:{gen:'select',inp:[{k:'v',l:'T',v:'29, 10, 14, 37, 13'}]}},

{ch:4,t:'المصفوفة (tableau 2D)',say:'<code>M[i, j]</code> في الخوارزمية تصبح <code>M[i][j]</code> في C: السطر i والعمود j. حلقتان: الخارجية للأسطر، والداخلية للأعمدة. عدد الخانات = l × c.',
algo:A`
Def var
   M : tableau [1 .. 10, 1 .. 10] entier
   l, c, i, j : entier
Pour i de 1 à l faire
   Pour j de 1 à c faire
      lire(M[i, j])
   finpour
finpour`,
c:A`

int M[10][10];
int l, c, i, j;
for (i = 0; i < l; i++)
    for (j = 0; j < c; j++)
        scanf("%d", &M[i][j]);

`,
demo:{gen:'matrix',inp:[{k:'l',l:'l',v:'3'},{k:'c',l:'c',v:'4'}]},
oks:['للعرض كشبكة: <code>printf("%5d", M[i][j])</code> داخل حلقة j، ثم <code>printf("\\n")</code> بعدها.']},

{ch:4,t:'فخاخ التابلو',say:'أخطاء تتكرر كثيرًا في الامتحان. اضغط على كل بطاقة لترى التصحيح.',kind:'flip',flips:[
['<code>T2 = T1;</code>','ممنوع. النسخ خانة خانة: <code>for (i…) T2[i] = T1[i];</code>'],
['<code>if (T1 == T2)</code>','يقارن العناوين، لا المحتوى. قارن بحلقة.'],
['<code>int T[n];</code> بعد <code>scanf</code>','الحجم ثابت: <code>#define N 100</code> ثم <code>int T[N];</code>'],
['<code>for (i = 0; i <= n; i++)</code>','يصل إلى T[n] = débordement. الصحيح: <code>i < n</code>.'],
['<code>Pour i de 1 à 100</code> والطول n','نعمل حتى n وليس حتى الحجم الأقصى.'],
['<code>Max ← 0</code>','خطأ مع القيم السالبة. <code>Max ← T[1]</code>.'],
['الإدراج من البداية','يمسح القيم. الإدراج يبدأ من النهاية.'],
['<code>short C[4] = {1,10,9,4,5};</code>','قيم أكثر من الحجم = خطأ.']]}
);
