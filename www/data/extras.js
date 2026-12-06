/* Final checklist, quiz (QCM), to-do list, mind map. */

const CHECK=['للخوارزمية اسم، وDef var، وDebut، وfin.','كل المتغيرات معرّفة بالنوع الصحيح (entier مع mod/div والمؤشرات، reel مع الفاصلة).','أسماء المتغيرات نفسها في كل مكان (n ≠ m).','كل Si لها finsi، وكل Pour لها finpour، وكل Tant que لها fintantque، وكل Selon لها finselon.','لا شرط بعد Sinon.','قبل كل lire يوجد ecrire يشرح.','التعيين ← والمقارنة = (وفي C: = و ==).','المجاميع مهيّأة: S ← 0، الجداء ← 1، Max ← T[1].','لا تعديل للعدّاد داخل Pour، وتقدّم المتغير في كل Tant que/Répéter.','الإدخالات المقيّدة داخل Répéter … jusqu\'à.','التابلو من 1 إلى n (في C من 0 إلى n-1)، لا إلى الحجم الأقصى.','في C: & في scanf، break في switch، \\n في printf.','محاكاة يدوية على مثال صغير، خاصة آخر دورتين.'];

const QZ=[
['printf("%d", 7 / 2); يطبع:',['3.5','3','4','erreur'],1],
['صيغة قراءة double في scanf:',['%f','%d','%lf','%c'],2],
['int x; scanf("%d", x); :',['correct','il manque &','il faut %f','il manque ;'],1],
['17 % 5 =',['3','2','3.4','5'],1],
['if (x = 5) :',['يختبر المساواة','يعيّن 5، الشرط دائمًا صحيح','خطأ ترجمة','دائمًا خطأ'],1],
['case بدون break :',['erreur','ينفّذ الـ case التالية أيضًا','يخرج من switch','حلقة لا نهائية'],1],
['«x بين 10 و20 تمامًا» :',['10 < x < 20','x > 10 && x < 20','x > 10 || x < 20','x > 10, x < 20'],1],
['switch يقبل متغيرًا من نوع:',['float','chaîne','int أو char','tableau'],2],
['عدد دورات for (i = 0; i < 5; i++) :',['4','5','6','لا نهائي'],1],
['الحلقة التي تُنفَّذ مرة على الأقل:',['for','while','do…while','لا شيء'],2],
['int i = 10; while (i < 5) i++; ← عدد الدورات:',['0','5','10','لا نهائي'],0],
['بعد for (i = 1; i <= 3; i++); قيمة i :',['1','3','4','0'],2],
['int T[10]; آخر فهرس:',['10','9','11','0'],1],
['نسخ T1 في T2 :',['T2 = T1;','حلقة خانة خانة','strcpy(T2, T1);','مستحيل'],1],
['int M[3][4]; يحتوي:',['7','12','3','4'],1],
['الوصول لـ T[10] مع int T[10]; :',['آخر عنصر','débordement، سلوك غير محدد','دائمًا 0','خطأ ترجمة'],1],
['أقل حجم لتخزين "EPI" :',['3','4','5','2'],1],
['اختبار تساوي سلسلتين:',['ch1 == ch2','strcmp(ch1, ch2) == 0','strcpy(ch1, ch2)','strlen(ch1) == strlen(ch2)'],1],
['scanf("%s", ch); مع الإدخال Bonjour Tunis ← ch :',['Bonjour Tunis','Bonjour','Tunis','rien'],1],
['char ch[10]; ch = "abc"; :',['صحيح','خطأ ← strcpy(ch, "abc")','صحيح إذا ch[20]','يطبع abc'],1],
['void f(int x){x = 10;} ثم int a = 5; f(a); ← a :',['10','5','0','erreur'],1],
['لكي تعدّل دالة المتغير a :',['f(a) مع int x','f(&a) مع int *x','return a','مستحيل'],1],
['الإجراء (بدون قيمة مُرجعة) يُعرَّف بـ:',['int','void','return','main'],1],
['التابلو كمعامل:',['يُنسخ','يُرسل بعنوانه فيمكن تعديله','لا يمكن إرساله','فقط T[0]'],1],
['الوصول لحقل moy من e :',['e->moy','e.moy','e[moy]','moy.e'],1],
['Etudiant e1, e2; e2 = e1; :',['ممنوع','ينسخ كل الحقول','ينسخ الاسم فقط','خطأ تنفيذ'],1],
['قراءة nom (char nom[30]) لـ T[i] :',['scanf("%s", T[i].nom);','scanf("%s", T.nom[i]);','scanf("%c", T[i].nom);','scanf("%s", nom.T[i]);'],0],
['p مؤشر على Etudiant. الوصول لـ moy :',['p.moy','p->moy','*p.moy','&p.moy'],1],
['char var = 353; printf("%c", var); يطبع:',['353','a','خطأ ترجمة','لا شيء'],1],
['int const v = 2; ثم case v: في C :',['مسموح','خطأ ترجمة: استعمل #define','مسموح مع default فقط','يُعامل كـ case 0'],1],
['Pour i de 1 à 20 faire ← قيمة pas الافتراضية:',['0','1','-1','يجب كتابتها دائمًا'],1],
['strncpy(ch, "Programmation", 4); ثم printf("%s", ch); بأمان يحتاج:',['لا شيء','ch[4] = \'\\0\';','strcat','&ch'],1],
['في ملاحظات الأستاذ، معامل يتغيّر داخل الإجراء يُكتب:',['a : entier','var a : entier','retourner(a)','*a : entier'],1],
['struct etudiant E = {"test", 21, 12}; ← 21 تذهب إلى:',['nom','age','moyenne','خطأ'],1]];

const TODO=[
['Bases et E/S',['Structure : #include, main, return 0','Variables : nom, type, portée, commentaires','Types et formats %d %f %lf %c %s','printf / scanf avec &','Constante #define PI 3.14','div → / · mod → % · division réelle','Traduction algorithme → C','Ex. 1 QCM (4/4)','Ex. 2 Facile','Ex. 3 Moyen','Ex. 4 Difficile'],true],
['Conditionnelles',['if / else if / else','Accolades { } dès plusieurs instructions','&& || ! · == ≠ =','Conditions indépendantes vs imbriquées','switch / case / break / default','Règles du switch (case unique, constantes entières, un seul default)','Ex. 1 QCM (4/4)','Ex. 2 Facile','Ex. 3 Moyen','Ex. 4 Difficile']],
['Itératives',['for : nombre de tours connu','while : tant que','do…while : au moins une fois','Compteur, somme (s = 0), produit (p = 1), max','Boucles imbriquées','Répéter … jusqu\'à avec réponse O/N','Simulation (trace) à la main','Ex. 1 QCM (4/4)','Ex. 2 Facile','Ex. 3 Moyen','Ex. 4 Difficile']],
['Tableaux',['Déclaration, #define N, taille max vs n','Remplir, afficher, max / min, somme, compter','Recherche d\'un élément (Pour puis Tant que + Trouve)','Parcourir + tester + agir (pairs, positifs)','Tri à bulles / par sélection','Insertion et suppression (décalages)','Matrices : deux boucles imbriquées','Ex. 1 QCM (4/4)','Ex. 2 Facile','Ex. 3 Moyen','Ex. 4 Difficile']],
['Chaînes',['Fin de chaîne \'\\0\', taille + 1','scanf("%s") vs gets / fgets','strlen strcpy strcat strcmp','strncpy strncat · tableau de chaînes','Long Concat Copier Position Valeur Chaine (algo)','Parcours ch[i] != \'\\0\'','Majuscule ↔ minuscule (± 32)','Ex. 1 QCM (4/4)','Ex. 2 Facile','Ex. 3 Moyen','Ex. 4 Difficile']],
['Sous-programmes',['Procedure / Fonction : tête, Def var, Debut … fin','Paramètre donnée vs donnée-résultat (var)','Fonction (return) vs procédure (void)','Prototype','Passage par valeur vs par adresse (*, &)','Tableau en paramètre + taille n','Ex. 1 QCM (4/4)','Ex. 2 Facile','Ex. 3 Moyen','Ex. 4 Difficile']],
['Structures',['struct + typedef (3 formes) + initialisation {…}','e.champ · T[i].champ · p->champ','Rechercher / supprimer par id (strcmp, int *n)','Tableau de structures','Structure en paramètre','Ex. 1 QCM (4/4)','Ex. 2 Facile','Ex. 3 Moyen','Ex. 4 Difficile']],
['Final',['Une série d\'exercices du cours en temps réel, sur papier','Liste de mes erreurs répétées, relue avant l\'examen']]];

const MIND=[
['Bases et E/S',['int float double char','printf / scanf + &','%d %f %lf %c %s','7/2 = 3 · 17%5 = 2']],
['Conditionnelles',['if / else if / else','switch · case · break','== ≠ =','&& || !']],
['Itératives',['for : tours connus','while : tant que','do…while : ≥ 1 fois','somme · compteur · max']],
['Tableaux',['indices 0 … n-1','#define N 100','recherche · tri','2D : M[l][c]']],
['Chaînes',["fin = '\\0' (taille+1)",'%s sans & · gets','strlen strcpy strcat strcmp','maj/min ± 32']],
['Sous-programmes',['Fonction … : type → retourner','Procedure → void','donnée vs var (* &)','tableau + taille n']],
['Structures',['struct + typedef','e.champ · T[i].champ','p->champ','e2 = e1 autorisé']]];
