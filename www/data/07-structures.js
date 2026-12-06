/* Lesson 07 — slides for this chapter. ch = index in CH (core.js). */
SL.push(
{ch:7,t:'Enregistrement ↔ struct + typedef',say:'التابلو يجمع قيمًا من <b>نفس النوع</b>. الستروكت (enregistrement) تجمع <b>حقولًا من أنواع مختلفة</b> تصف شيئًا واحدًا: طالب له اسم ورمز ومعدّل.',
algo:A`
Def type
   Etudiant = enregistrement
      nom : chaine
      code : entier
      moy : reel
   fin enregistrement
Def var
   e : Etudiant`,
c:A`
typedef struct {

    char  nom[30];
    int   code;
    float moy;
} Etudiant;

Etudiant e;`,
demo:{gen:'card'},
html:NOTE_LATER+`<div class="card"><h4>بدون typedef</h4><pre class="m" style="margin:0;color:var(--cc);white-space:pre-wrap">struct etudiant { char nom[30]; int age; float moy; };
struct etudiant E1;     /* il faut répéter "struct" */</pre></div>`,
traps:['حقلان في نفس الستروكت لا يحملان نفس الاسم.','تعريف الستروكت لا يحجز ذاكرة؛ يجب تعريف متغير منها.','<code>;</code> بعد <code>}</code> إجبارية.']},

{ch:7,t:'الوصول للحقول · القراءة · النسخ',say:'النقطة توصلك للحقل: <code>e.moy</code>. في scanf: الحقل العددي يحتاج <code>&</code>، والاسم (سلسلة) لا. ومفاجأة: <code>e2 = e1</code> <b>مسموح</b> مع الستروكت، بعكس التابلو.',
algo:A`
lire(e.nom)
lire(e.code)
lire(e.moy)
ecrire(e.nom, " : ", e.moy)
e2 ← e
e.nom[1]      { 1er caractère du nom }`,
c:A`
scanf("%s", e.nom);     /* sans & */
scanf("%d", &e.code);
scanf("%f", &e.moy);
printf("%s : %.2f\n", e.nom, e.moy);
e2 = e;                 /* autorise ! */
e.nom[0]`,
traps:['<code>scanf("%s", &e.nom)</code> خطأ.','<code>e.nom = "Ali";</code> ممنوع ← <code>strcpy(e.nom, "Ali")</code>.'],
oks:['النسخ حقلًا حقلًا أيضًا ممكن: <code>E1.moy = E2.moy;</code>']},

{ch:7,t:'تابلو من الستروكت: الأول على الدفعة',say:'<code>T[i].moy</code>: نختار الطالب بالمؤشر، ثم الحقل بالنقطة. للبحث عن الأول نحفظ <b>موقعه</b> <code>imax</code> لنعرض اسمه ومعدّله.',
algo:A`
imax ← 1
Pour i de 2 à n faire
   Si (T[i].moy > T[imax].moy) alors
      imax ← i
   finsi
finpour
ecrire(T[imax].nom, T[imax].moy)`,
c:A`
imax = 0;
for (i = 1; i < n; i++)
    if (T[i].moy > T[imax].moy)
        imax = i;


printf("%s %.2f\n", T[imax].nom, T[imax].moy);`,
demo:{gen:'major'},
traps:['<code>T.moy[i]</code> خطأ ← <code>T[i].moy</code>.']},

{ch:7,t:'المؤشر -> · ستروكت داخل ستروكت · ستروكت كمعامل',say:'إذا كان <code>p</code> مؤشرًا على ستروكت: <code>p->moy</code> = <code>(*p).moy</code>. والستروكت قد تحتوي ستروكت أخرى (تاريخ) أو تابلو (notes). ولتعديل ستروكت داخل دالة نرسل عنوانها.',
algo:A`
Def type
   Date = enregistrement
      j, m, a : entier
   fin enregistrement
   Etudiant = enregistrement
      nom : chaine
      naissance : Date
      notes : tableau [1 .. 4] reel
   fin enregistrement`,
c:A`
typedef struct { int j, m, a; } Date;
typedef struct {
    char  nom[30];
    Date  naissance;
    float notes[4];
} Etudiant;
Etudiant e, *p = &e;
p->notes[3] = 15;  e.naissance.a = 2007;
void augmenter(Etudiant *p) { p->notes[0] += 1; }`,
traps:['<code>*p.moy</code> خطأ (الأولوية) ← <code>(*p).moy</code> أو <code>p->moy</code>.','<code>E2.notes[3]</code> = النقطة الرابعة.']}
);
