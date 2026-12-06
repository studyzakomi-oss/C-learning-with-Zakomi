/* Lesson FINAL — slides for this chapter. ch = index in CH (core.js). */
SL.push(
{ch:8,kind:'flip',t:'أهم الفخاخ في كل الدروس',say:'هذه الأخطاء التي تضيع فيها النقاط. اقرأ الخطأ، فكّر في التصحيح، ثم اضغط على البطاقة.',flips:[
['<code>Si (x = 5)</code> → <code>if (x = 5)</code>','<code>if (x == 5)</code>'],
['<code>Répéter … jusqu\'à (n > 0)</code> → <code>while (n > 0);</code>','الشرط معكوس: <code>while (!(n > 0));</code>'],
['<code>Pour i de 1 à n</code> → <code>for (i = 1; i <= n; i++)</code> على تابلو','<code>for (i = 0; i < n; i++)</code>'],
['<code>lire(x)</code> → <code>scanf("%d", x);</code>','<code>scanf("%d", &x);</code>'],
['<code>Selon</code> → case بدون break','<code>case 1: ... break;</code>'],
['<code>7 / 2</code> في C','= 3. للحقيقي: <code>7 / 2.0</code>'],
['<code>Max ← 0</code>','<code>Max ← T[1]</code>'],
['<code>F ← 0</code> للجداء','<code>F ← 1</code>'],
['<code>char ch[3]</code> لـ "EPI"','<code>char ch[4]</code> (+1 لـ \\0)'],
['<code>scanf("%s", &ch)</code>','<code>scanf("%s", ch)</code>'],
['<code>ch1 == ch2</code>','<code>strcmp(ch1, ch2) == 0</code>'],
['<code>f(a)</code> لتعديل a','<code>f(&a)</code> + <code>int *x</code>'],
['<code>T2 = T1</code> (تابلو)','ممنوع؛ لكن <code>e2 = e1</code> (ستروكت) مسموح'],
['شرط بعد <code>Sinon</code>','Sinon لا تحمل شرطًا أبدًا'],
['<code>double</code> مع <code>%f</code> في scanf','<code>%lf</code>'],
['<code>for (...);</code> أو <code>if (...);</code>','لا <code>;</code> بعد القوس'],
['<code>Procedure permuter(a : entier, b : entier)</code>','لا تغيّر الأصل: <code>(var a : entier, var b : entier)</code>'],
['<code>fflush(stdin); scanf("%c", &c);</code>','<code>scanf(" %c", &c);</code> (مسافة قبل %c)'],
['<code>strncpy(ch1, ch2, 4);</code> ثم طباعة','أضف <code>ch1[4] = \'\\0\';</code>'],
['<code>(n)--</code> مع <code>int *n</code>','<code>(*n)--</code>']]},
{ch:8,kind:'check',t:'قبل تسليم الورقة',say:'راجع هذه القائمة في آخر 5 دقائق من الامتحان.'},
{ch:8,kind:'quiz',t:'اختبر نفسك (34 سؤالًا)',say:'أسئلة QCM من كل الدروس. اختر الإجابة وسترى فورًا إن كانت صحيحة.'}
);
