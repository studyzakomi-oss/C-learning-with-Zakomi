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
traps:['<code>char ch[3]</code> لا تكفي لـ "EPI": تحتاج 4.','<code>char c[] = \'abc\';</code> خطأ: السلسلة بين <code>" "</code>.'],
oks:['في الخوارزمية: <code>ch1 : chaine</code> أو بطول محدد <code>ch2 : chaine[40]</code>.']},

{ch:5,t:'التهيئة، العرض، وعرض السلسلة بطريقتين',say:'يمكن ملء السلسلة حرفًا حرفًا، أو بقائمة بين <code>{ }</code>، أو مباشرة بنص بين <code>" "</code>، وحينها يضيف المترجم <code>\'\\0\'</code> وحده. وللعرض: السلسلة كاملة دفعة واحدة، أو حرفًا حرفًا بحلقة (تمرين الأستاذ).',
algo:A`
Def var : ch : chaine
ecrire("Donner une chaine")
lire(ch)
ecrire(ch)              { méthode 1 }
Pour i de 1 à Long(ch) faire
   ecrire(ch[i])        { méthode 2 }
finpour`,
c:A`
char ch[50];
printf("Donner une chaine : ");
gets(ch);
printf("%s\n", ch);     /* ou puts(ch); */
for (i = 0; i < strlen(ch); i++)
    printf("%c", ch[i]);
`,
html:`<div class="scroll"><table class="t"><tr><th>C</th><th>الحجم المحجوز</th></tr>
<tr><td class="c">char c[4]; c[0]='B'; c[1]='O'; c[2]='N'; c[3]='\\0';</td><td>4</td></tr>
<tr><td class="c">char c[] = {'H','e','l','l','o','\\0'};</td><td>6</td></tr>
<tr><td class="c">char c[] = "HELLO";</td><td>6 (\\0 تلقائي)</td></tr>
<tr><td class="c">char c[] = "";</td><td>1 (سلسلة فارغة)</td></tr></table></div>`,
traps:['<code>char c[5] = "HELLO";</code> لا تترك مكانًا لـ <code>\\0</code> (تحتاج 6).','<code>char h[4] = {\'a\',\'b\',\'c\'};</code> صحيحة: الخانة الرابعة تصبح <code>\\0</code> تلقائيًا.','<code>puts(ch)</code> تضيف سطرًا جديدًا وحدها، و<code>printf("%s", ch)</code> لا.']},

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
traps:['<code>if (ch1 == ch2)</code> يقارن العناوين ← <code>strcmp</code>.','<code>ch = "abc";</code> ممنوع ← <code>strcpy(ch, "abc")</code>.','strcat تحتاج مكانًا كافيًا في ch1.','في الأمثلة: <code>Position("tun", "Tunisie 2030") = 0</code> لأن الحروف الكبيرة والصغيرة مختلفة، و<code>Copier("Tunisie 2030", 9, 10) = "2030"</code> (يتوقف عند النهاية).','<code>Valeur("2030 Tunisie", n, err)</code> ← err = 5: موقع أول حرف لا يمكن تحويله.']},

{ch:5,t:'strncpy · strncat · strcmp خطوة بخطوة',say:'<code>strncpy</code> و<code>strncat</code> تنسخان أو تلصقان <b>n حرفًا فقط</b>. و<code>strcmp</code> تقارن حرفًا حرفًا حتى أول اختلاف: "Bon" و"Ben" يختلفان في الحرف الثاني، و<code>\'e\' &lt; \'o\'</code> فالنتيجة موجبة.',
c:A`
char ch1[20] = "", ch2[20];
strncpy(ch1, "Programmation", 4);
ch1[4] = '\0';                /* "Prog" */
strcpy(ch1, "Cours de ");
strcpy(ch2, "Programmation");
strncat(ch1, ch2, 4);         /* "Cours de Prog" */
strcpy(ch1, "Bon");
strcpy(ch2, "Ben");
if (strcmp(ch1, ch2) == 0)    /* ou !strcmp(...) */
    printf("egales\n");
else
    printf("differentes\n"); /* strcmp > 0 */`,
traps:['في الدرس: <code>strcpy(chaine1, "Programmation", 4)</code> خطأ؛ الدالة ذات الثلاثة معاملات هي <code>strncpy</code>.','<code>strncpy</code> لا تضيف <code>\\0</code> إذا نسخت n حرفًا بالضبط: أضفه بنفسك.','<code>strcmp</code> ترجع 0 عند التساوي، لذلك <code>if (strcmp(a, b))</code> تعني «مختلفتان».'],
oks:['<code>strncat</code> تضيف <code>\\0</code> دائمًا في النهاية.']},

{ch:5,t:'تابلو من السلاسل',say:'تابلو من السلاسل هو مصفوفة من char: كل سطر سلسلة. <code>jours[0]</code> هي السلسلة الأولى، و<code>jours[0][4]</code> حرفها الخامس.',
c:A`
char jours[7][9] = {"Lundi", "Mardi", "Mercredi",
    "Jeudi", "Vendredi", "Samedi", "Dimanche"};
printf("c'est %s\n", jours[0]);              /* Lundi */
printf("%c %c\n", jours[0][0], jours[0][4]); /* L i */
strcpy(jours[6], "Sunday");                  /* pas = */
for (i = 0; i < 7; i++)
    printf("%s : %d\n", jours[i], (int)strlen(jours[i]));`,
traps:['<code>[9]</code> لأن أطول كلمة "Mercredi" فيها 8 حروف + <code>\\0</code>.','<code>jours[6] = "Sunday";</code> ممنوع ← <code>strcpy</code>.']},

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
demo:{gen:'words',inp:[{k:'w',l:'الجملة',v:'  Bonjour   EPI  Sousse'}]}},

{ch:5,t:'تمرين الأستاذ: عدد مرات ظهور ch1 في ch2',say:'نجرّب كل موقع i في ch2: هل الجزء الذي يبدأ عنده يساوي ch1؟ نستعمل <code>Copier</code> في الخوارزمية. مثال الأستاذ: "ab" في "abadabeabf" = 3. جرّب.',
algo:A`
nb ← 0
L ← Long(ch1)
Pour i de 1 à Long(ch2) - L + 1 faire
   Si (Copier(ch2, i, L) = ch1) alors
      nb ← nb + 1
   finsi
finpour
ecrire("nbr = ", nb)`,
c:A`
nb = 0;
L = strlen(ch1);
for (i = 0; i <= (int)strlen(ch2) - L; i++)
    if (strncmp(ch2 + i, ch1, L) == 0)
        nb++;


printf("nbr = %d\n", nb);`,
demo:{gen:'occ',inp:[{k:'a',l:'ch1',v:'ab'},{k:'b',l:'ch2',v:'abadabeabf'}]},
traps:['آخر موقع ممكن هو <code>Long(ch2) − Long(ch1) + 1</code>؛ بعده لا يتسع الجزء لـ ch1.','<code>strlen</code> ترجع عددًا بدون إشارة: حوّلها إلى <code>(int)</code> قبل طرح L، وإلا قد تصبح الحلقة طويلة جدًا.'],
oks:['<code>strncmp(a, b, n)</code> تقارن أول n حرف فقط؛ و<code>ch2 + i</code> هي السلسلة التي تبدأ من الخانة i.']},

{ch:5,t:'مثال الأستاذ: عدد أرقام عدد ومجموعها (Chaine · Valeur)',say:'نحوّل العدد إلى سلسلة بـ <code>Chaine(n)</code>، فيصبح عدد الأرقام هو <code>Long(ch)</code>. ثم نحوّل كل حرف إلى عدد بـ <code>Valeur</code> ونجمع. في C نطرح <code>\'0\'</code> من الحرف.',
algo:A`
Def var : ch : chaine
          n, a, e, s, i : entier
ecrire("Donner un entier")
lire(n)
ch ← Chaine(n)
ecrire("Nbc = ", Long(ch))
s ← 0
Pour i de 1 à Long(ch) faire
   Valeur(ch[i], a, e)
   s ← s + a
finpour
ecrire("la somme est ", s)`,
c:A`
char ch[12];
int n, s, i;
printf("Donner un entier : ");
scanf("%d", &n);
sprintf(ch, "%d", n);      /* Chaine(n) */
printf("Nbc = %d\n", (int)strlen(ch));
s = 0;
for (i = 0; ch[i] != '\0'; i++)

    s = s + (ch[i] - '0');  /* Valeur */

printf("la somme est %d\n", s);`,
demo:{gen:'digsum',inp:[{k:'n',l:'n',v:'5426'}]},
traps:['<code>ch[i] - \'0\'</code> تحوّل الحرف \'7\' إلى العدد 7؛ بدونها نجمع رموز ASCII (\'7\' = 55).','الطريقة بدون سلاسل: <code>n mod 10</code> و<code>n div 10</code> داخل Tant que (درس الحلقات).']}
);
