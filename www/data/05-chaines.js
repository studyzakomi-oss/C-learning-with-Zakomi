/* Lesson 05 — slides for this chapter. ch = index in CH (core.js). */
SL.push(
{ch:5,t:'السلسلة = تابلو من char ينتهي بـ \\0',say:'السلسلة تابلو من الحروف، وفي آخرها حرف خفي <code>\'\\0\'</code> يعلن النهاية. لذلك كلمة من n حرف تحتاج <b>n + 1</b> خانة. اكتب كلمة وانظر.',
algo:A`
Def var
   ch : chaine
   L : entier
ecrire("Donner un mot")
lire(ch)
L ← Long(ch)`,
c:A`
#include <string.h>
char ch[20];        /* 19 caracteres max */
int L;
printf("Donner un mot : ");
scanf("%s", ch);    /* sans & */
L = strlen(ch);`,
demo:{gen:'word',inp:[{k:'w',l:'الكلمة',v:'EPI'}]},
traps:['<code>char ch[3]</code> لا تكفي لـ "EPI": تحتاج 4.','<code>char c[] = \'abc\';</code> خطأ: السلسلة بين <code>" "</code>.']},

{ch:5,t:'قراءة سلسلة: scanf أم gets؟',say:'<code>scanf("%s", ch)</code> بدون <code>&</code> لأن اسم التابلو عنوان أصلًا، لكنها تتوقف عند أول فراغ. للجمل: <code>gets</code> أو <code>fgets</code>. اكتب جملة فيها فراغ.',
algo:A`
lire(ch)     { toute la ligne }`,
c:A`
scanf("%s", ch);           /* s'arrete a l'espace */
gets(ch);                  /* lit les espaces */
fgets(ch, 100, stdin);     /* garde le '\n' */`,
demo:{gen:'readstr',inp:[{k:'w',l:'الإدخال',v:'Mohamed Ali'}]},
traps:['<code>scanf("%s", &ch)</code> مع & خطأ.','<code>fgets</code> تحتفظ بـ <code>\'\\n\'</code> في آخر السلسلة.']},

{ch:5,t:'المرور حرفًا حرفًا · الطول بدون strlen · ±32',say:'نمرّ حتى <code>\'\\0\'</code>. الطول بدون strlen = عدد الدورات. وللتحويل إلى حرف كبير نطرح 32 (الفرق في جدول ASCII). اكتب كلمة.',
algo:A`
i ← 1
Tant que (ch[i] ≠ '\0') faire
   Si (ch[i] ≥ 'a' et ch[i] ≤ 'z') alors
      ch[i] ← chr(ord(ch[i]) - 32)
   finsi
   i ← i + 1
fintantque
L ← i - 1`,
c:A`
i = 0;
while (ch[i] != '\0') {
    if (ch[i] >= 'a' && ch[i] <= 'z')
        ch[i] = ch[i] - 32;

    i++;
}
L = i;`,
demo:{gen:'upper',inp:[{k:'w',l:'الكلمة',v:'epi2026'}]},
oks:['<code>\'a\' - \'A\' = 32</code>. كبير ← صغير: <code>+ 32</code>.'],
traps:['الطول في C هو <code>i</code> (الفهرس من 0)، وفي الخوارزمية <code>i - 1</code> (من 1).']},

{ch:5,t:'دوال السلاسل: string.h ↔ دوال الخوارزمية',say:'في الخوارزمية للأستاذ دوال جاهزة (Long، Concat، Copier...) والمواقع تبدأ من 1. وفي C مكتبة <code>string.h</code>. جرّب الدوال على سلسلتين.',
html:`<div class="scroll"><table class="t"><tr><th>Algorithme</th><th>C</th><th>الدور</th></tr>
<tr><td class="a">Long(ch)</td><td class="c">strlen(ch)</td><td>الطول بدون \\0. Long("TUNISIE") = 7</td></tr>
<tr><td class="a">ch1 ← ch2</td><td class="c">strcpy(ch1, ch2)</td><td>نسخ ch2 في ch1</td></tr>
<tr><td class="a">Concat(ch1, ch2)</td><td class="c">strcat(ch1, ch2)</td><td>لصق ch2 في آخر ch1</td></tr>
<tr><td class="a">ch1 = ch2</td><td class="c">strcmp(ch1, ch2) == 0</td><td>مقارنة: 0 إذا تساوتا، سالب إذا ch1 قبل ch2</td></tr>
<tr><td class="a">Majus(ch)</td><td class="c">±32 بحلقة</td><td>تحويل لحروف كبيرة</td></tr>
<tr><td class="a">Copier(ch, pos, n)</td><td class="c">—</td><td>n حرف من pos. Copier("Tunisie 2030", 4, 4) = "isie"</td></tr>
<tr><td class="a">Position(ch1, ch2)</td><td class="c">—</td><td>موقع ch1 في ch2 أو 0. Position("2030","Tunisie 2030") = 9</td></tr>
<tr><td class="a">Valeur(ch, n, err)</td><td class="c">—</td><td>سلسلة ← عدد، err = 0 إذا نجح</td></tr>
<tr><td class="a">Chaine(nb)</td><td class="c">—</td><td>عدد ← سلسلة</td></tr></table></div>`,
demo:{gen:'strfn',inp:[{k:'a',l:'ch1',v:'Tunisie'},{k:'b',l:'ch2',v:' 2030'}]},
traps:['<code>if (ch1 == ch2)</code> يقارن العناوين ← <code>strcmp</code>.','<code>ch = "abc";</code> ممنوع ← <code>strcpy(ch, "abc")</code>.','strcat تحتاج مكانًا كافيًا في ch1.']},

{ch:5,t:'تمرين: الكلمة المتناظرة (palindrome)',say:'مؤشران: i في البداية وj في آخر حرف. نقارن ونقترب حتى نلتقي. أي اختلاف = ليست متناظرة. جرّب radar ثم radio.',
algo:A`
i ← 1
j ← Long(ch)
Tant que (i < j et ch[i] = ch[j]) faire
   i ← i + 1
   j ← j - 1
fintantque
Si (i ≥ j) alors ecrire("palindrome")
Sinon ecrire("non") finsi`,
c:A`
i = 0;
j = strlen(ch) - 1;
while (i < j && ch[i] == ch[j]) {
    i++;
    j--;
}
if (i >= j) printf("palindrome\n");
else printf("non\n");`,
demo:{gen:'pal',inp:[{k:'w',l:'الكلمة',v:'radar'}]}},

{ch:5,t:'تمرين: عدد الكلمات في جملة',say:'كلمة جديدة تبدأ عندما نجد حرفًا ليس فراغًا، والحرف الذي قبله فراغ (أو نحن في البداية). هكذا تعمل حتى مع فراغات متعددة.',
algo:A`
nb ← 0
i ← 1
Tant que (ch[i] ≠ '\0') faire
   Si (ch[i] ≠ ' ' et (i = 1 ou ch[i-1] = ' ')) alors
      nb ← nb + 1
   finsi
   i ← i + 1
fintantque`,
c:A`
nb = 0;
i = 0;
while (ch[i] != '\0') {
    if (ch[i] != ' ' && (i == 0 || ch[i-1] == ' '))
        nb++;

    i++;
}`,
demo:{gen:'words',inp:[{k:'w',l:'الجملة',v:'  Bonjour   EPI  Sousse'}]}}
);
