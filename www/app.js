/* App engine: rendering, navigation, demos (G = trace generators). */
{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- syntax ---------- */
const AK=new Set('Algorithme Def type const var Debut fin Si alors Sinon finsi Selon faire finselon Pour de à finpour Tant que fintantque Répéter jusqu Fonction Procedure retourner enregistrement tableau et ou non div mod pas'.split(' '));
const AT=new Set('entier reel caractere chaine booleen ttab tab Tab1 Etudiant Date Tableau'.split(' '));
const AF=new Set('lire ecrire Long Concat Majus Copier Position Valeur Chaine chr ord carre somme max2 max3 permuter remplir minMax afficher aff_tab Rempliretab somme_tab lire_nombre2 f'.split(' '));
const CK=new Set('int float double char void for if else do while return typedef struct switch case break default #include #define'.split(' '));
const CT=new Set('Etudiant Date'.split(' '));
function hl(line,isC){
  const re=isC?/(\/\*.*?\*\/|\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])'|#\w+|<[a-z.]+>|\d+(?:\.\d+)?|[A-Za-z_]\w*|\s+|.)/g
              :/(\{[^}]*\}|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])'|\d+(?:[.,]\d+)?|[A-Za-zÀ-ÿ_]+|←|\s+|.)/g;
  const t=line.match(re)||[];let o='';
  t.forEach((w,i)=>{let c='';
    if(isC){ if(w.startsWith('/*')||w.startsWith('//'))c='cm'; else if(/^["'<]/.test(w)&&w.length>1)c='s'; else if(CK.has(w))c='k'; else if(CT.has(w))c='ty'; else if(/^\d/.test(w))c='n'; else if(/^[A-Za-z_]/.test(w)){let k=i+1;while(t[k]&&/^\s+$/.test(t[k]))k++;if(t[k]==='(')c='f'} }
    else { if(w.startsWith('{'))c='cm'; else if(/^["']/.test(w)&&w.length>1)c='s'; else if(w==='←')c='ar'; else if(AK.has(w))c='ak'; else if(AT.has(w))c='ty'; else if(AF.has(w))c='f'; else if(/^\d/.test(w))c='n'; }
    o+=c?`<span class="${c}">${esc(w)}</span>`:esc(w)});
  return o||' ';
}
function pane(lines,isC,id){
  return `<div class="pane ${isC?'cl':'al'}" id="${id}"><div class="hd"><i style="background:${isC?'var(--cc)':'var(--alg)'}"></i>${isC?'LANGAGE C':'ALGORITHME'}<button class="cp" data-cp="${id}">Copy</button></div><pre>${lines.map((l,k)=>`<span class="l" data-n="${k+1}">${hl(l,isC)}</span>`).join('')}</pre></div>`;
}

/* ---------- demo generators ---------- */
const num=s=>s.split(/[,\s]+/).filter(x=>x!=='').map(Number).filter(x=>!isNaN(x));
function mk(sl){
  const st={vars:{},out:'',arrs:[],frames:null};const steps=[];
  const fi=(arr,sub,nth=1)=>{if(sub==null||!arr)return -1;let k=0;for(let i=0;i<arr.length;i++)if(arr[i].includes(sub)&&++k===nth)return i;return -1};
  const S=(a,c,note,o={})=>{Object.assign(st,o);steps.push(JSON.parse(JSON.stringify({...st,a:Array.isArray(a)?fi(sl.algo,a[0],a[1]):fi(sl.algo,a),c:Array.isArray(c)?fi(sl.c,c[0],c[1]):fi(sl.c,c),note})))};
  return {st,steps,S};
}
const AR=(n,v,o={})=>({n,v:v.slice(),hl:o.hl||{},p:o.p||{},base:o.base!==false,ghost:o.ghost||[]});
const G={
incr(sl){const{st,steps,S}=mk(sl);S('x ← 3','x = 3','x يأخذ 3.',{vars:{x:3,y:'?'}});S(['y ← x',1],'y = x++','x++: ننسخ أولًا ثم نزيد. y تأخذ 3.',{vars:{x:3,y:3}});S(['x ← x + 1',1],'y = x++','ثم x تصبح 4.',{vars:{x:4,y:3}});S(['x ← x + 1',2],'y = ++x','++x: نزيد أولًا: x تصبح 5.',{vars:{x:5,y:3}});S(['y ← x',2],'y = ++x','ثم ننسخ: y = 5.',{vars:{x:5,y:5}});return steps},
divmod(sl,I){const{steps,S}=mk(sl);const a=parseInt(I.a),b=parseInt(I.b);if(!b||isNaN(a)){S(null,null,'b لا يجب أن يكون 0.');return steps}
 const q=Math.trunc(a/b),r=a%b;S('div','a / b',`${a} div ${b} = <b>${q}</b> (كم مرة يدخل ${b} في ${a}).`,{vars:{a,b,q}});S('mod','a % b',`${a} mod ${b} = <b>${r}</b> (الباقي).`,{vars:{a,b,q,r}});S('a / b','(float)','القسمة الحقيقية = <b>'+(a/b).toFixed(2)+'</b>. في C: إذا كان a و b من نوع int يجب <code>(float)a / b</code>.',{vars:{a,b,q,r,x:+(a/b).toFixed(4)}});S('{ a =','17 =',`تحقق: ${q} × ${b} + ${r} = ${q*b+r} ✓`);return steps},
swap(sl){const{steps,S}=mk(sl);S(null,null,'البداية: A = 3، B = 8، Aux فارغ.',{vars:{A:3,B:8,Aux:'?'}});S('Aux ← A','Aux = A','نحفظ A في Aux.',{vars:{A:3,B:8,Aux:3}});S('A ← B','A = B','A تأخذ قيمة B. (لولا Aux لضاعت 3)',{vars:{A:8,B:8,Aux:3}});S('B ← Aux','B = Aux','B تأخذ القيمة المحفوظة. تم التبادل!',{vars:{A:8,B:3,Aux:3}});return steps},
digits(sl,I){const{steps,S}=mk(sl);const n=parseInt(I.n);if(!(n>=1000&&n<=9999)){S(null,null,'أدخل عددًا من 4 أرقام.');return steps}
 const u=n%10,d=Math.floor(n/10)%10,c=Math.floor(n/100)%10,m=Math.floor(n/1000);S('u ←','u =',`${n} mod 10 = ${u} (آخر رقم)`,{vars:{n,u}});S('d ←','d =',`(${n} div 10) mod 10 = ${Math.floor(n/10)} mod 10 = ${d}`,{vars:{n,u,d}});S('c ←','c =',`(${n} div 100) mod 10 = ${c}`,{vars:{n,u,d,c}});S('m ←','m =',`${n} div 1000 = ${m}`,{vars:{n,u,d,c,m}});const inv=u*1000+d*100+c*10+m;S('inv','inv',`المقلوب = ${inv}`,{vars:{n,u,d,c,m,inv}});S('s ←','s =',`مجموع الأرقام = ${u+d+c+m}`,{vars:{n,inv,s:u+d+c+m},out:`${inv}\n${u+d+c+m}`});return steps},
pair(sl,I){const{steps,S}=mk(sl);const x=parseInt(I.x);if(isNaN(x)){S(null,null,'أدخل عددًا.');return steps}const r=((x%2)+2)%2===0?0:x%2;S('r ←','r =',`r = ${x} mod 2 = ${r}`,{vars:{x,r}});S('Si (r = 0)','if (r == 0)',`هل r = 0؟ ${r===0?'نعم ← الفرع الأول':'لا ← نذهب إلى Sinon'}`);if(r===0)S('est pair"','est pair','',{out:`${x} est pair`});else{S('Sinon','else','Sinon بلا شرط.');S('impair','impair','',{out:`${x} est impair`})}return steps},
remise(sl,I){const{steps,S}=mk(sl);const m=parseFloat(I.m);if(isNaN(m)){S(null,null,'أدخل مبلغًا.');return steps}S('m ≥ 5000','m >= 5000',`${m} ≥ 5000؟ ${m>=5000?'نعم':'لا'}`,{vars:{m}});let x;if(m>=5000){x=m*0.1;S('m * 10','m * 10','تخفيض 10%',{vars:{m,x}})}else{S(['Sinon',1],'m >= 2000',`ندخل Sinon. ${m} ≥ 2000؟ ${m>=2000?'نعم':'لا'}`);if(m>=2000){x=m*0.05;S('m * 5','m * 5','تخفيض 5%',{vars:{m,x}})}else{x=0;S('x ← 0','x = 0','لا تخفيض',{vars:{m,x}})}}S('net','net',`الصافي = ${m-x}`,{out:`net = ${(m-x).toFixed(2)}`});return steps},
selon(sl,I){const{steps,S}=mk(sl);const M=parseInt(I.M),sans=I.brk==='sans';S('Selon (M)','switch (M)',`نقارن M = ${M} مع القيم.`,{vars:{M}});const g=[1,3,5,7,8,10,12].includes(M)?0:[4,6,9,11].includes(M)?1:M===2?2:3;const A=[['1, 3,','31 jours'],['4, 6,','30 jours'],['2 :','28 jours'],['Sinon :','Erreur']];const C=['case 1:','case 4:','case 2:','default:'];const P=['31 jours','30 jours','28 jours','Erreur'];
 S(A[g][0],C[g],g<3?`M موجود في هذه القائمة.`:'لا يطابق أي قيمة ← Sinon / default.');let out=P[g];S(A[g][1],C[g]===('default:')?'default:':['31 jours','30 jours','28 jours'][g],'',{out});
 if(sans&&g<3){for(let k=g+1;k<4;k++){out+='\n'+P[k];S(null,k<3?C[k]:'default:',`بدون break يسقط التنفيذ في ${k<3?'الـ case التالية':'default'}!`,{out})}S(null,null,'❌ في الخوارزمية يُنفَّذ فرع واحد فقط؛ في C بدون break نحصل على كل هذه الأسطر.')}else S('finselon','}','✓ break يخرج من switch.');return steps},
max3(sl,I){const{steps,S}=mk(sl);const a=+I.a,b=+I.b,c=+I.c;let max=a;S('max ← a',['max = a',2],`نفترض max = a = ${a}`,{vars:{a,b,c,max}});S('(b > max)','b > max',`${b} > ${max}؟ ${b>max?'نعم ← max = '+b:'لا'}`);if(b>max)max=b;S('(b > max)','b > max','',{vars:{a,b,c,max}});S('(c > max)','c > max',`${c} > ${max}؟ ${c>max?'نعم ← max = '+c:'لا'}`);if(c>max)max=c;S('(c > max)','c > max','النتيجة',{vars:{a,b,c,max},out:'max = '+max});return steps},
forsum(sl,I){const{steps,S}=mk(sl);const n=Math.min(12,Math.max(0,parseInt(I.n)||0));let s=0;S('S ← 0','S = 0','المجموع يبدأ من 0.',{vars:{n,S:0}});for(let i=1;i<=n;i++){S('Pour','for',`i = ${i} ≤ ${n} ✓ ندخل الحلقة`,{vars:{n,i,S:s}});s+=i;S('S ← S + i','S = S + i',`S = ${s-i} + ${i} = ${s}`,{vars:{n,i,S:s}})}S('Pour','for',`i = ${n+1} > ${n} ✗ نخرج. عدد الدورات = ${n}`,{vars:{n,i:n+1,S:s}});S('ecrire','printf','',{out:String(s)});return steps},
whileshow(sl,I){const{steps,S}=mk(sl);const n=Math.min(10,parseInt(I.n)||0);let out='';S('i ← 1','i = 1','تهيئة إجبارية قبل Tant que.',{vars:{n,i:1}});let i=1;while(true){S('Tant que','while',`${i} ≤ ${n}؟ ${i<=n?'نعم':'لا ← خروج'}`);if(i>n)break;out+=(out?'\n':'')+i;S('ecrire(i)','printf','',{out});i++;S('i ← i + 1','i++','نقدّم i (بدونها: حلقة لا نهائية).',{vars:{n,i}})}if(n<1)S(null,null,'الشرط خاطئ من البداية ← 0 دورة.');return steps},
saisie(sl,I){const{steps,S}=mk(sl);const v=num(I.v);let out='';for(const x of v){out+='Note (0 a 20) : '+x+'\n';S('ecrire','printf','نطلب القيمة.',{out});S('lire(note)','scanf','',{vars:{note:x}});const ok=x>=0&&x<=20;S("jusqu'à",'while',ok?`${x} صالحة: jusqu'à صحيح ← نتوقف (و while خاطئ).`:`${x} غير صالحة ← نعيد السؤال.`);if(ok)break}return steps},
fact(sl,I){const{steps,S}=mk(sl);const n=Math.min(10,parseInt(I.n)||0);S('lire(n)','scanf','',{vars:{n}});let F=1;S('F ← 1','F = 1','الجداء يبدأ من 1.',{vars:{n,F}});for(let i=2;i<=n;i++){F*=i;S('F ← F * i','F = F * i',`i = ${i}: F = ${F/i} × ${i} = ${F}`,{vars:{n,i,F}})}S('ecrire(n','printf("%d!','',{out:`${n}! = ${F}`});return steps},
menu(sl,I){const{steps,S}=mk(sl);let out='';for(const ch of num(I.v)){out+='1.Jouer 0.Quitter\n';S('ecrire("1.','printf("1.','',{out,vars:{choix:ch}});const k=ch===1?['1 :','case 1:','On joue']:ch===0?['0 :','case 0:','Au revoir']:['Sinon :','default:','Invalide'];out+=k[2]+'\n';S(k[0],k[1],`choix = ${ch}`,{out});S("jusqu'à",'while',ch===0?'choix = 0 ← نخرج.':'نعيد القائمة.');if(ch===0)break}return steps},
pyr(sl,I){const{steps,S}=mk(sl);const n=Math.min(8,Math.max(1,parseInt(I.n)||1));let out='';for(let i=1;i<=n;i++){S('Pour i','for (i',`السطر i = ${i}`,{vars:{n,i}});out+=' '.repeat(n-i);S(['Pour j',1],['for (j',1],`${n-i} مسافة`,{out});out+='*'.repeat(2*i-1);S(['Pour j',2],['for (j',2],`${2*i-1} نجمة`,{out});out+='\n';S('retour','printf("\\n")','سطر جديد',{out})}return steps},
idx(sl){const{steps,S}=mk(sl);const v=[12,-3,8,25,7];S(null,null,'تابلو من 5 خانات. الأخضر = فهرس الخوارزمية، البرتقالي = فهرس C.',{arrs:[AR('T',v)]});S(null,null,'الخانة الأولى: <code>T[1]</code> في الخوارزمية = <code>T[0]</code> في C.',{arrs:[AR('T',v,{hl:{0:'g'}})]});S(null,null,'<code>T[3]</code> (algo) = <code>T[2]</code> (C) = 8: نفس الخانة.',{arrs:[AR('T',v,{hl:{2:'b'}})]});S(null,null,'الأخيرة: <code>T[n]</code> algo = <code>T[n-1]</code> C.',{arrs:[AR('T',v,{hl:{4:'g'}})]});S(null,null,'<code>T[5]</code> في C خارج التابلو: débordement!',{arrs:[AR('T',[...v,'?'],{hl:{5:'r'},ghost:[5]})]});return steps},
fill(sl,I){const{steps,S}=mk(sl);const v=num(I.v).slice(0,10),n=v.length;const T=Array(n).fill('');S('lire(n)','scanf("%d", &n)',`n = ${n}`,{vars:{n},arrs:[AR('T',T)]});let out='';for(let i=0;i<n;i++){out+=`T[${i+1}] = ${v[i]}\n`;T[i]=v[i];S('lire(T[i])','&T[i]',`i = ${i+1} (algo) / ${i} (C) ← نقرأ ${v[i]}`,{vars:{n,i:i+1},out,arrs:[AR('T',T,{hl:{[i]:'y'},p:{i}})]})}S('finpour',['}',2],'التابلو ممتلئ.',{arrs:[AR('T',T,{hl:Object.fromEntries(T.map((_,k)=>[k,'g']))})]});return steps},
max(sl,I){const{steps,S}=mk(sl);const v=num(I.v).slice(0,10);if(!v.length)return steps;let M=v[0],im=0;S('Max ← T[1]','max = T[0]',`Max = T[1] = ${M}`,{vars:{Max:M},arrs:[AR('T',v,{hl:{0:'g'}})]});for(let i=1;i<v.length;i++){const b=v[i]>M;S('Si (T[i] > Max)','if (T[i] > max)',`${v[i]} > ${M}؟ ${b?'نعم':'لا'}`,{vars:{Max:M,i:i+1},arrs:[AR('T',v,{hl:{[im]:'g',[i]:'y'},p:{i}})]});if(b){M=v[i];im=i;S('Max ← T[i]','max = T[i]',`Max = ${M}`,{vars:{Max:M,i:i+1},arrs:[AR('T',v,{hl:{[i]:'g'},p:{i}})]})}}S('ecrire(Max)','printf','',{out:String(M),arrs:[AR('T',v,{hl:{[im]:'g'}})]});if(v.every(x=>x<0))S(null,null,'كل القيم سالبة: لو بدأنا بـ Max ← 0 لعرضنا 0 ❌',{});return steps},
sum(sl,I){const{steps,S}=mk(sl);const v=num(I.v).slice(0,10);let s=0,nb=0;S('S ← 0','S = 0','',{vars:{S:0,nb:0},arrs:[AR('T',v)]});v.forEach((x,i)=>{s+=x;S('S ← S + T[i]','S = S + T[i]',`S = ${s}`,{vars:{S:s,nb},arrs:[AR('T',v,{hl:{[i]:'y'},p:{i}})]});if(x%2===0){nb++;S('nb ← nb + 1','nb++',`${x} زوجي ← nb = ${nb}`,{vars:{S:s,nb}})}});S('moy ←','moy =',`المتوسط = ${s} / ${v.length} = ${(s/v.length).toFixed(2)}`,{vars:{S:s,nb,moy:+(s/v.length).toFixed(2)}});return steps},
search(sl,I){const{steps,S}=mk(sl);const v=num(I.v).slice(0,10),x=+I.x;let tr=0,i=0;S('Trouve ← 0','trouve = 0','',{vars:{x,Trouve:0,i:1},arrs:[AR('T',v)]});while(true){const cond=i<v.length&&tr===0;S('Tant que','while',`i ≤ n و Trouve = 0؟ ${cond?'نعم':'لا ← خروج'}`,{vars:{x,Trouve:tr,i:i+1},arrs:[AR('T',v,{hl:i<v.length?{[i]:'y'}:{},p:i<v.length?{i}:{}})]});if(!cond)break;if(v[i]===x){tr=1;S('Trouve ← 1','trouve = 1',`T[${i+1}] = ${x} ✓ وجدناها!`,{vars:{x,Trouve:1,i:i+1},arrs:[AR('T',v,{hl:{[i]:'g'},p:{i}})]})}else S('Si (T[i] = x)','if (T[i] == x)',`${v[i]} ≠ ${x}`);i++;S('i ← i + 1','i++','',{vars:{x,Trouve:tr,i:i+1}})}S(['Si (Trouve',1],'if (trouve',tr?'Trouve = 1':'Trouve = 0',{out:tr?'existe':"n'existe pas"});return steps},
insert(sl,I){const{steps,S}=mk(sl);const v=num(I.v).slice(0,9),pos=parseInt(I.pos),x=+I.x,n=v.length;if(!(pos>=1&&pos<=n+1)){S(null,null,`pos يجب أن يكون بين 1 و ${n+1}`);return steps}const T=[...v,''];S(null,null,`نُدرج ${x} في الموقع ${pos}. نحتاج خانة فارغة في الآخر.`,{vars:{n,pos,v:x},arrs:[AR('T',T,{ghost:[n]})]});for(let i=n;i>=pos;i--){T[i]=T[i-1];S('T[i + 1] ← T[i]','T[i + 1] = T[i]',`i = ${i}: ننقل T[${i}] إلى T[${i+1}]`,{arrs:[AR('T',T,{hl:{[i]:'y',[i-1]:'b'},p:{i:i-1}})]})}T[pos-1]=x;S('T[pos] ← v','T[pos - 1] = v',`نضع ${x} في T[${pos}]`,{arrs:[AR('T',T,{hl:{[pos-1]:'g'}})]});S('n ← n + 1','n++',`n = ${n+1}`,{vars:{n:n+1,pos,v:x}});return steps},
delete(sl,I){const{steps,S}=mk(sl);const v=num(I.v).slice(0,10),pos=parseInt(I.pos),n=v.length;if(!(pos>=1&&pos<=n)){S(null,null,`pos بين 1 و ${n}`);return steps}const T=v.slice();S(null,null,`نحذف T[${pos}] = ${v[pos-1]}`,{vars:{n,pos},arrs:[AR('T',T,{hl:{[pos-1]:'r'}})]});for(let i=pos;i<=n-1;i++){T[i-1]=T[i];S('T[i] ← T[i + 1]','T[i] = T[i + 1]',`T[${i}] ← T[${i+1}]`,{arrs:[AR('T',T,{hl:{[i-1]:'y',[i]:'b'},p:{i:i-1}})]})}T[n-1]='';S('n ← n - 1','n--',`n = ${n-1}: الخانة الأخيرة لم تعد مستعملة.`,{vars:{n:n-1,pos},arrs:[AR('T',T,{ghost:[n-1]})]});return steps},
bubble(sl,I){const{steps,S}=mk(sl);const T=num(I.v).slice(0,8),n=T.length;for(let i=0;i<n-1;i++){S(['Pour i',1],['for (i',1],`الدورة ${i+1}`,{vars:{i:i+1},arrs:[AR('T',T,{hl:Object.fromEntries([...Array(i)].map((_,k)=>[n-1-k,'g']))})]});for(let j=0;j<n-1-i;j++){const done=Object.fromEntries([...Array(i)].map((_,k)=>[n-1-k,'g']));const sw=T[j]>T[j+1];S('Si (T[j] > T[j + 1])','if (T[j] > T[j + 1])',`${T[j]} > ${T[j+1]}؟ ${sw?'نعم ← تبادل':'لا'}`,{vars:{i:i+1,j:j+1},arrs:[AR('T',T,{hl:{...done,[j]:sw?'r':'y',[j+1]:sw?'r':'y'},p:{i:j,j:j+1}})]});if(sw){const aux=T[j];T[j]=T[j+1];T[j+1]=aux;S('T[j + 1] ← aux','T[j + 1] = aux',`aux = ${aux} ← تم التبادل`,{vars:{i:i+1,j:j+1,aux},arrs:[AR('T',T,{hl:{...done,[j]:'b',[j+1]:'b'},p:{i:j,j:j+1}})]})}}}S(null,null,'التابلو مرتب ✓',{arrs:[AR('T',T,{hl:Object.fromEntries(T.map((_,k)=>[k,'g']))})]});return steps},
select(sl,I){const{steps,S}=mk(sl);const T=num(I.v).slice(0,8),n=T.length;for(let i=0;i<n-1;i++){let im=i;const done=Object.fromEntries([...Array(i)].map((_,k)=>[k,'g']));S('imin ← i','imin = i',`الدورة ${i+1}: imin = ${i+1}`,{vars:{i:i+1,imin:i+1},arrs:[AR('T',T,{hl:{...done,[i]:'b'}})]});for(let j=i+1;j<n;j++){if(T[j]<T[im])im=j;S('Si (T[j] < T[imin])','if (T[j] < T[imin])',`أصغر حتى الآن: ${T[im]}`,{vars:{i:i+1,imin:im+1},arrs:[AR('T',T,{hl:{...done,[im]:'b',[j]:'y'},p:{j}})]})}const a=T[i];T[i]=T[im];T[im]=a;S('T[imin] ← aux','T[imin] = aux',`نبادل T[${i+1}] و T[${im+1}]`,{arrs:[AR('T',T,{hl:{...done,[i]:'g'}})]})}S(null,null,'مرتب ✓',{arrs:[AR('T',T,{hl:Object.fromEntries(T.map((_,k)=>[k,'g']))})]});return steps},
matrix(sl,I){const{steps,S}=mk(sl);const l=Math.min(5,parseInt(I.l)||3),c=Math.min(6,parseInt(I.c)||4);const M=[...Array(l)].map(()=>Array(c).fill(''));let k=1;for(let i=0;i<l;i++)for(let j=0;j<c;j++){M[i][j]=k++;S('lire(M[i][j])','&M[i][j]',`i = ${i+1}, j = ${j+1} (algo) ← M[${i}][${j}] في C`,{vars:{i:i+1,j:j+1},arrs:M.map((r,q)=>AR('M['+(q+1)+']',r,{hl:q===i?{[j]:'y'}:{}}))})}S(null,null,`عدد الخانات = ${l} × ${c} = ${l*c}`);return steps},
word(sl,I){const{steps,S}=mk(sl);const w=(I.w||'').slice(0,14);const v=[...w,'\\0'];S('lire(ch)','scanf("%s", ch)',`كلمة من ${w.length} حروف تحتاج ${w.length+1} خانة.`,{arrs:[AR('ch',v,{hl:{[w.length]:'y'}})]});S('Long(ch)','strlen(ch)',`الطول = ${w.length} (بدون \\0)`,{vars:{L:w.length}});return steps},
readstr(sl,I){const{steps,S}=mk(sl);const w=(I.w||'').slice(0,16);const f=w.split(' ')[0];S(null,'scanf("%s", ch)',`scanf تتوقف عند الفراغ ← ch = "${esc(f)}"`,{arrs:[AR('ch',[...f,'\\0'],{hl:{[f.length]:'y'}})]});S(null,'gets(ch)',`gets تقرأ السطر كاملًا ← "${esc(w)}"`,{arrs:[AR('ch',[...w.replace(/ /g,'␣'),'\\0'],{hl:{[w.length]:'y'}})]});S(null,'fgets','fgets مثل gets لكن تحتفظ بـ \\n قبل \\0.',{arrs:[AR('ch',[...w.replace(/ /g,'␣'),'\\n','\\0'],{hl:{[w.length]:'r',[w.length+1]:'y'}})]});return steps},
upper(sl,I){const{steps,S}=mk(sl);const v=[...(I.w||'').slice(0,12),'\\0'];let i=0;S('i ← 1','i = 0','',{arrs:[AR('ch',v)]});while(v[i]!=='\\0'){const c=v[i];const low=c>='a'&&c<='z';S('Tant que','while',`ch[${i}] = '${esc(c)}' ≠ '\\0'`,{vars:{i},arrs:[AR('ch',v,{hl:{[i]:'y'},p:{i}})]});if(low){v[i]=String.fromCharCode(c.charCodeAt(0)-32);S('- 32','- 32',`'${c}' (${c.charCodeAt(0)}) − 32 = '${v[i]}' (${v[i].charCodeAt(0)})`,{arrs:[AR('ch',v,{hl:{[i]:'g'},p:{i}})]})}else S('Si (ch[i] ≥','if (ch[i] >=',`'${esc(c)}' ليس حرفًا صغيرًا ← لا تغيير`);i++}S('L ← i - 1','L = i',`وصلنا إلى \\0. الطول = ${i}`,{vars:{i,L:i},arrs:[AR('ch',v,{hl:{[i]:'r'}})]});return steps},
strfn(sl,I){const{steps,S}=mk(sl);const a=I.a||'',b=I.b||'';const cmp=a===b?0:(a<b?-1:1);S(null,null,`strlen("${esc(a)}") = Long = <b>${a.length}</b>`,{out:`strlen = ${a.length}`});S(null,null,`strcat / Concat ← "${esc(a+b)}"`,{out:`strlen = ${a.length}\nstrcat → "${a+b}"`});S(null,null,`strcmp = ${cmp} ${cmp===0?'(متساويتان)':cmp<0?'(ch1 قبل ch2 أبجديًا)':'(ch1 بعد ch2)'}`,{out:`strlen = ${a.length}\nstrcat → "${a+b}"\nstrcmp → ${cmp}`});const p=(a+b).indexOf('i');S(null,null,`Copier("${esc(a+b)}", 4, 4) = "${esc((a+b).substr(3,4))}" · Position("i", …) = ${p+1}`,{});return steps},
pal(sl,I){const{steps,S}=mk(sl);const w=(I.w||'').slice(0,12),v=[...w,'\\0'];let i=0,j=w.length-1;S('j ← Long','j = strlen',`i = ${i}، j = ${j} (C)`,{vars:{i,j},arrs:[AR('ch',v,{p:{i,j}})]});const ok=new Set();while(i<j&&w[i]===w[j]){ok.add(i);ok.add(j);S('Tant que','while',`'${w[i]}' = '${w[j]}' ✓ نقرّب`,{vars:{i,j},arrs:[AR('ch',v,{hl:Object.fromEntries([...ok].map(k=>[k,'g'])),p:{i,j}})]});i++;j--}const res=i>=j;S('Si (i ≥ j)','if (i >= j)',res?'التقيا دون اختلاف ← palindrome ✓':`'${w[i]}' ≠ '${w[j]}' ← ليست متناظرة`,{vars:{i,j},out:res?'palindrome':'non',arrs:[AR('ch',v,{hl:res?Object.fromEntries([...w].map((_,k)=>[k,'g'])):{...Object.fromEntries([...ok].map(k=>[k,'g'])),[i]:'r',[j]:'r'},p:res?{}:{i,j}})]});return steps},
words(sl,I){const{steps,S}=mk(sl);const w=(I.w||'').slice(0,26);const v=[...w.replace(/ /g,'␣'),'\\0'];let nb=0;const H={};for(let i=0;i<w.length;i++){const st=w[i]!==' '&&(i===0||w[i-1]===' ');if(st){nb++;H[i]='g'}S(st?'nb ← nb + 1':'Si (ch[i]',st?'nb++':'if (ch[i]',st?`بداية كلمة ← nb = ${nb}`:`'${w[i]===' '?'␣':esc(w[i])}' ليست بداية كلمة`,{vars:{i,nb},arrs:[AR('ch',v,{hl:{...H,[i]:st?'g':'y'},p:{i}})]})}S(null,null,`عدد الكلمات = ${nb}`,{out:String(nb)});return steps},
evens(sl,I){const{steps,S}=mk(sl);const v=num(I.v).slice(0,10);let out='';const H={};v.forEach((x,i)=>{const ok=x%2===0;S('Si (T[i] mod 2','if (T[i] % 2',`T[${i+1}] = ${x} · ${x} mod 2 = ${Math.abs(x%2)} ← ${ok?'زوجي، نعرضه':'فردي، نتجاوزه'}`,{vars:{i:i+1},arrs:[AR('T',v,{hl:{...H,[i]:ok?'g':'y'},p:{i}})]});if(ok){H[i]='g';out+=(out?'\n':'')+x;S('ecrire(T[i])','printf','',{out})}});S('finpour',null,`عرضنا ${Object.keys(H).length} عنصرًا زوجيًا.`,{arrs:[AR('T',v,{hl:H})]});return steps},
occ(sl,I){const{steps,S}=mk(sl);const a=(I.a||'').slice(0,6),b=(I.b||'').slice(0,18);const L=a.length;const v=[...b.replace(/ /g,'␣'),'\\0'];let nb=0;const H={};if(!L){S(null,null,'ch1 فارغة.');return steps}S('L ← Long(ch1)','L = strlen(ch1)',`L = ${L}، آخر موقع ممكن = ${b.length-L+1}`,{vars:{nb:0,L},arrs:[AR('ch2',v)]});for(let i=0;i<=b.length-L;i++){const part=b.substr(i,L),ok=part===a;const hl={...H};for(let k=0;k<L;k++)hl[i+k]=ok?'g':'y';S('Si (Copier','strncmp',`Copier(ch2, ${i+1}, ${L}) = "${esc(part)}" ${ok?'= ch1 ✓':'≠ ch1'}`,{vars:{i:i+1,nb,L},arrs:[AR('ch2',v,{hl,p:{i}})]});if(ok){nb++;for(let k=0;k<L;k++)H[i+k]='g';S('nb ← nb + 1','nb++',`nb = ${nb}`,{vars:{i:i+1,nb,L}})}}S('ecrire("nbr','printf("nbr','',{out:`nbr = ${nb}`,arrs:[AR('ch2',v,{hl:H})]});return steps},
digsum(sl,I){const{steps,S}=mk(sl);const n=Math.abs(parseInt(I.n)||0);const ch=String(n);const v=[...ch,'\\0'];S('ch ← Chaine(n)','sprintf',`Chaine(${n}) = "${ch}"`,{vars:{n},arrs:[AR('ch',v)]});S('Long(ch)','strlen',`عدد الأرقام = ${ch.length}`,{out:`Nbc = ${ch.length}`});let s=0;S('s ← 0','s = 0','',{vars:{n,s}});[...ch].forEach((c,i)=>{s+=+c;S('Valeur(ch[i]','ch[i] - \'0\'',`'${c}' ← ${c} · s = ${s}`,{vars:{n,i:i+1,a:+c,s},arrs:[AR('ch',v,{hl:{[i]:'y'},p:{i}})]})});S('la somme','la somme','',{out:`Nbc = ${ch.length}\nla somme est ${s}`});return steps},
call(sl){const{steps,S}=mk(sl);S('a ← 3','int a = 3','',{frames:[{n:'main',v:{a:3,r:'?'}}]});S('carre(a)','carre(a)','نستدعي carre: تولد خانة x جديدة وتأخذ نسخة من a.',{frames:[{n:'main',v:{a:3,r:'?'}},{n:'carre',v:{x:3}}]});S('carre(a)','carre(a)','return x * x = 9، ثم تختفي x.',{frames:[{n:'main',v:{a:3,r:'?'}},{n:'carre',v:{x:3,'return':9}}]});S('r ← carre','r = carre','r = 9',{frames:[{n:'main',v:{a:3,r:9}}]});S('ecrire(r)','printf','',{out:'9'});return steps},
byval(sl){const{steps,S}=mk(sl);S('a ← 5','int a = 5','',{frames:[{n:'main',v:{a:5}}]});S('f(a)','f(a);','الاستدعاء: x نسخة من a.',{frames:[{n:'main',v:{a:5}},{n:'f',v:{x:5}}]});S('x ← 10','x = 10','نغيّر النسخة فقط.',{frames:[{n:'main',v:{a:5}},{n:'f',v:{x:10}}]});S(['fin',1],'}','f تنتهي: x تختفي.',{frames:[{n:'main',v:{a:5}}]});S('ecrire(a)','printf','a = 5 لم تتغير!',{out:'5'});return steps},
byref(sl){const{steps,S}=mk(sl);const F=(x,y,a)=>[{n:'main',v:{x,y}},...(a?[{n:'permuter',v:a}]:[])];S(null,'permuter(&x, &y)','x = 3، y = 7. نرسل العنوانين &x و &y.',{frames:F(3,7,{a:'&x',b:'&y'})});S('aux ← a','int aux = *a','*a = الصندوق x = 3',{frames:F(3,7,{a:'&x',b:'&y',aux:3})});S('a ← b','*a = *b','نكتب في x مباشرة: x = 7',{frames:F(7,7,{a:'&x',b:'&y',aux:3})});S('b ← aux','*b = aux','y = 3',{frames:F(7,3,{a:'&x',b:'&y',aux:3})});S(['fin',1],'}','الأصل تغيّر فعلًا: x = 7، y = 3 ✓',{frames:F(7,3)});return steps},
max3f(sl,I){const{steps,S}=mk(sl);const a=+I.a,b=+I.b,c=+I.c;const m1=Math.max(b,c),m2=Math.max(a,m1);S('max2(a, max2','max2(a, max2',`max3(${a}, ${b}, ${c}) تستدعي max2(${b}, ${c}) أولًا.`,{frames:[{n:'max3',v:{a,b,c}},{n:'max2',v:{a:b,b:c}}]});S(['Si (a > b)',1],['if (a > b)',1],`max2(${b}, ${c}) = ${m1}`,{frames:[{n:'max3',v:{a,b,c}},{n:'max2',v:{a:b,b:c,'return':m1}}]});S('max2(a, max2','max2(a, max2',`ثم max2(${a}, ${m1})`,{frames:[{n:'max3',v:{a,b,c}},{n:'max2',v:{a,b:m1,'return':m2}}]});S('max2(a, max2','return max2',`النتيجة = ${m2}`,{frames:[{n:'max3',v:{a,b,c,'return':m2}}],out:String(m2)});return steps},
card(sl){const{steps,S}=mk(sl);S('Etudiant = ','typedef struct','تعريف النوع: قالب فقط، لا ذاكرة بعد.',{frames:[{n:'Etudiant (type)',v:{nom:'chaine',code:'entier',moy:'reel'}}]});S('e : Etudiant','Etudiant e;','المتغير e يحجز ثلاث خانات.',{frames:[{n:'e',v:{nom:'?',code:'?',moy:'?'}}]});S(null,null,'بعد القراءة:',{frames:[{n:'e',v:{nom:'"Sara"',code:1024,moy:14.5}}]});return steps},
major(sl){const{steps,S}=mk(sl);const nm=['Sara','Ali','Omar','Lina'],mo=[12.5,16,9.5,14];let im=0;const A2=(h,p)=>[AR('T[i].nom',nm,{hl:h,p}),AR('T[i].moy',mo,{hl:h})];S('imax ← 1','imax = 0','نفترض الأول هو T[1].',{vars:{imax:1},arrs:A2({0:'g'})});for(let i=1;i<4;i++){const b=mo[i]>mo[im];S('Si (T[i].moy','if (T[i].moy',`${mo[i]} > ${mo[im]}؟ ${b?'نعم':'لا'}`,{arrs:A2({[im]:'g',[i]:'y'},{i})});if(b){im=i;S('imax ← i','imax = i',`imax = ${i+1}`,{vars:{imax:i+1},arrs:A2({[i]:'g'},{i})})}}S('ecrire(T[imax]','printf','',{out:`${nm[im]} ${mo[im].toFixed(2)}`});return steps}
};

/* ---------- mascot: live Zakomi rig (www/vendor/zkchar.js) ---------- */
// One persistent element, moved into each slide's .teach block (never rebuilt).
// Falls back to the static .webp images if ZK did not load.
const Masc=(()=>{
  const LIVE=typeof ZK!=='undefined'&&ZK.svg&&ZK.sample;
  const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VB=[0,60,1000,1240],BLEND=0.35,REACT=1.5;
  // the bubble is to the mascot's right (viewer side): "point", "wave", "think" already face it;
  // "present" uses the right arm by default, so mirror it onto the left arm (state.flip would mirror the Z logo).
  const FIX={present:{upperR:10,foreR:6,handR:0,upperL:62,foreL:38,handL:20,handShapeL:'open',head:-5,lean:-2}};
  const WAVE=[{p:'foreL',amp:22,hz:2.2}];
  const el=document.createElement('div');el.className='masc';el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-label','Zakomi');
  if(!LIVE){el.innerHTML='<img alt="Zakomi" src="img/open.webp">';el.classList.add('static')}
  const now=()=>performance.now()/1000;
  let busy=true,keys=[{t:0,pose:'idle',expr:'happy'}],hops=[],timers=[],shown=-1,talkFrom=0,talkTo=0,tw=null,slidePose=null,back=null,raf=0,last=0,lastKey='',seen=true;
  const key=(pose,expr,extra)=>Object.assign({pose,expr,set:Object.assign({},FIX[pose]||{},extra&&extra.set||{})},extra&&extra.osc?{osc:extra.osc}:{});
  // pose change: blend from the exact current state to the new key
  function to(pose,expr,extra){
    const t=now();
    if(!LIVE){el.firstChild.src=/point|present|think/.test(pose)?'img/point.webp':'img/open.webp';return}
    const cur=ZK.sample({keys,idle:false,blink:false},t);
    keys=[{t:0,pose:'idle',expr:'neutral',set:cur},Object.assign({t:t+(RM?0:BLEND),blend:RM?0.001:BLEND},key(pose,expr,extra))];
    if(extra&&extra.hop&&!RM)hops=[t+BLEND*0.5];
    kick();
  }
  function frame(){
    const t=now();let s=ZK.sample({keys,hop:hops,idle:!RM,blink:!RM},t);
    const talking=!RM&&t<talkTo;
    if(talking){const u=t-talkFrom;const v=Math.max(0,Math.sin(u*2*Math.PI*5.2))**.7*(.55+.45*Math.sin(u*1.7)**2);s.mouthOpen=Math.max(s.mouthOpen,v)}
    // skip the DOM write when nothing visible changed
    const k=Object.keys(s).map(n=>typeof s[n]==='number'?Math.round(s[n]*20):s[n]).join(',');
    if(k!==lastKey){lastKey=k;el.innerHTML=ZK.svg(s,{style:'full',viewBox:VB,bg:null})}
    if(tw)typeStep(t);
    return talking||(tw!=null)||t<keys[keys.length-1].t+0.1||hops.some(h=>t<h+0.4);
  }
  function loop(ms){
    raf=0;if(document.hidden||!seen||!el.isConnected)return;
    // ~30 fps while talking/blending/reacting, ~20 fps when only breathing
    if(ms-last>=(busy?32:48)){last=ms;busy=frame();if(RM&&!busy)return}
    raf=requestAnimationFrame(loop);
  }
  function kick(){busy=true;if(LIVE&&!raf&&!document.hidden)raf=requestAnimationFrame(loop)}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick()});
  if('IntersectionObserver' in window)new IntersectionObserver(e=>{seen=e[0].isIntersecting;kick()}).observe(el);
  // typewriter on the bubble, in sync with the mouth (tap the bubble to show everything)
  function typeStart(bub,dur){
    const nodes=[];const w=document.createTreeWalker(bub,NodeFilter.SHOW_TEXT);while(w.nextNode())nodes.push([w.currentNode,w.currentNode.nodeValue]);
    const total=nodes.reduce((a,n)=>a+n[1].length,0);if(!total)return;
    nodes.forEach(n=>n[0].nodeValue='');
    nodes.forEach(n=>{const e=n[0].parentNode;if(e!==bub&&e.childNodes.length===1)e.style.display='none'});
    tw={bub,nodes,total,t0:now(),dur};bub.addEventListener('click',typeEnd,{once:true});
  }
  function typeStep(t){const p=Math.min(1,(t-tw.t0)/tw.dur);let left=Math.ceil(tw.total*p);
    for(const[n,v]of tw.nodes){const c=Math.min(v.length,Math.max(0,left));if(n.nodeValue.length!==c)n.nodeValue=v.slice(0,c);const e=n.parentNode;if(e!==tw.bub&&e.childNodes.length===1)e.style.display=c?'':'none';left-=v.length}
    if(p>=1)tw=null}
  function typeEnd(){if(!tw)return;for(const[n,v]of tw.nodes){n.nodeValue=v;if(n.parentNode!==tw.bub)n.parentNode.style.display=''}tw=null;talkTo=Math.min(talkTo,now()+0.3)}
  // default pose/expression for a slide (sl.pose / sl.expr override)
  const VARY=[['point','happy'],['present','happy'],['idle','happy'],['open_arms','happy'],['hips','happy']];
  function pick(sl,i){
    const first=sl.ch>=1&&i===SL.findIndex(s=>s.ch===sl.ch)&&!sl.kind;
    let talk,rest;
    if(sl.pose||sl.expr){talk=rest=[sl.pose||'idle',sl.expr||'happy']}
    else if(sl.kind==='cover'){talk=['open_arms','excited'];rest=['open_arms','happy']}
    else if(sl.kind==='road'||sl.kind==='mind'){talk=rest=['present','happy']}
    else if(sl.kind==='todo'){talk=rest=['think','neutral']}
    else if(sl.kind==='flip'){talk=rest=['think','think']}
    else if(sl.kind==='quiz'){talk=rest=['idle','neutral']}
    else if(sl.kind==='check'){talk=rest=['hips','happy']}
    else if(first){talk=['wave','happy',{osc:WAVE}];rest=['idle','happy']}
    else if((sl.traps||[]).length){talk=['point','think'];rest=['idle','neutral']}
    else{const prev=i>0?pick(SL[i-1],i-1).talk[0]:'';let j=i%VARY.length;if(VARY[j][0]===prev)j=(j+1)%VARY.length;talk=rest=VARY[j]}
    return{talk,rest};
  }
  // called by render(): place the mascot, choose the pose, start talking
  const clear=()=>{timers.forEach(clearTimeout);timers=[];clearTimeout(back);back=null};
  function show(sl,i,slot,bub){
    slot.appendChild(el);
    if(i===shown){tw=null;talkTo=Math.min(talkTo,now());kick();return} // same slide re-rendered (to-do ticks): keep going
    shown=i;clear();
    const p=pick(sl,i);slidePose=p;
    const txt=(bub&&bub.textContent||'').trim();
    const dur=txt?Math.min(7,Math.max(1.5,txt.length/14)):0;
    tw&&typeEnd();talkFrom=now();talkTo=talkFrom+dur;
    if(LIVE&&!RM&&dur)typeStart(bub,dur);
    to(...p.talk);
    if(dur&&p.rest!==p.talk)back=setTimeout(()=>{back=null;to(...p.rest)},dur*1000);
    lastKey='';kick();
  }
  // short reaction, then back to the slide's pose
  function react(seq){
    if(!slidePose)return;clear();
    let d=0;seq.forEach(([pose,expr,extra,len])=>{timers.push(setTimeout(()=>to(pose,expr,extra),d*1000));d+=len||REACT});
    back=setTimeout(()=>{back=null;to(...(now()<talkTo?slidePose.talk:slidePose.rest))},d*1000);
  }
  const R={
    tap:()=>react([['wave','laugh',{osc:WAVE,hop:1}]]),
    demo(note,k,n){if(k<0)return;const t=String(note||'').replace(/<[^>]+>/g,'');
      if(/❌|✗|خطأ|فخ/.test(t))react([['oops','surprised']]);
      else if(k===n-1)react([['idle','happy',{hop:1}]]);
      else if(/✓/.test(t))react([['cheer','excited']])},
    flip(shown){react(shown?[['think','think',null,0.6],['idle','happy',null,1.2]]:[['think','think']])},
    quiz(ok){react([ok?['cheer','excited',{hop:1}]:['oops','sad']])}
  };
  el.addEventListener('click',R.tap);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();R.tap()}});
  return Object.assign({show,live:LIVE},R);
})();

/* ---------- render ---------- */
let cur=0,timer=null;
const stage=$('#stage');
function teach(sl){return `<div class="teach"><div class="bub" id="bub">${sl.say||''}</div><div class="mslot" id="mslot"></div></div>`}
function lists(sl){return (sl.traps||[]).map(t=>`<div class="trap"><b class="t">فخ</b><span>${t}</span></div>`).join('')+(sl.oks||[]).map(t=>`<div class="ok"><b class="t">✓</b><span>${t}</span></div>`).join('')}
function todoState(){return LS.get('cpres-todo',null)||(()=>{const o={};TODO[0][1].forEach((_,j)=>o['0-'+j]=true);return o})()}
function phasePct(p){const s=todoState();const it=TODO[p][1];return Math.round(100*it.filter((_,j)=>s[p+'-'+j]).length/it.length)}
const firstOf=ch=>SL.findIndex(s=>s.ch===ch);

function render(){
  clearInterval(timer);timer=null;
  const sl=SL[cur],ch=CH[sl.ch];
  $('#chip').textContent=ch.n+' · '+ch.name;$('#chip').style.color=ch.col;$('#chip').style.borderColor=ch.col;
  $('#ttl').innerHTML=sl.t;$('#cnt').textContent=(cur+1)+' / '+SL.length;
  $('#barI').style.width=((cur+1)/SL.length*100)+'%';
  $('#bPrev').disabled=cur===0;$('#bNext').disabled=cur===SL.length-1;
  let main='';
  if(sl.kind==='cover')main=coverHTML();
  else if(sl.kind==='road')main=roadHTML();
  else if(sl.kind==='mind')main=mindHTML();
  else if(sl.kind==='todo')main=todoHTML();
  else if(sl.kind==='flip')main=`<div class="flip">${sl.flips.map((f,i)=>`<button data-fl="${i}"><span>${f[0]}</span></button>`).join('')}</div>`;
  else if(sl.kind==='check')main=`<div class="card">${CHECK.map((c,i)=>`<label class="todo"><input type="checkbox"><span>${i+1}. ${esc(c)}</span></label>`).join('')}</div>`;
  else if(sl.kind==='quiz')main=QZ.map((q,i)=>`<div class="qz" data-q="${i}"><p>${i+1}. ${esc(q[0])}</p>${q[1].map((o,j)=>`<button data-o="${j}" class="m" style="font-family:inherit">${esc(o)}</button>`).join('')}</div>`).join('')+'<div class="card" id="score"></div>';
  else{
    if(sl.algo||sl.c)main+=`<div class="twin">${sl.algo?pane(sl.algo,false,'pa'):''}${sl.c?pane(sl.c,true,'pc'):''}</div>`;
    if(sl.demo)main+=demoHTML(sl);
    if(sl.html)main+=`<div style="margin-top:14px">${sl.html}</div>`;
  }
  stage.innerHTML=`<section class="slide"><h1 class="st">${sl.t}</h1><div class="grid"><div>${main}</div><aside class="side">${teach(sl)}${lists(sl)}${sl.ch>=1&&sl.ch<=7&&cur===firstOf(sl.ch)?`<div class="card"><h4>ماذا يوجد في هذا الدرس</h4>${SL.map((s,i)=>s.ch===sl.ch?`<a href="#s${i+1}" style="display:block;color:var(--acc);text-decoration:none;padding:3px 0">${i-firstOf(sl.ch)+1}. ${s.t}</a>`:'').join('')}</div>`:''}</aside></div></section>`;
  Masc.show(sl,cur,$('#mslot'),$('#bub'));
  if(sl.demo)initDemo(sl);
  bindKinds(sl);
  window.scrollTo({top:0});
  LS.set('cpres-last',cur);
  buildToc($('#q').value);
}
function coverHTML(){return `<div class="card" style="padding:22px"><div class="big">C ↔ Algo</div><p style="font-size:18px;margin:10px 0 18px">كل دروس <b>Structures des données et Algorithmique I</b> من 01 إلى 07، مع خارطة الطريق والخريطة الذهنية وقائمة المهام، وأهم الفخاخ، و${QZ.length} سؤال QCM.</p>
<div class="kpi"><div><b>${SL.length}</b>شريحة</div><div><b>${Object.keys(G).length}</b>تجربة تفاعلية</div><div><b>${QZ.length}</b>سؤال QCM</div></div></div>
<h3 style="margin:20px 0 10px">افتح درسًا مباشرة</h3><div class="chg">${CH.slice(1).map((c,i)=>`<button data-go="${firstOf(i+1)}"><b style="color:${c.col}">${c.n}</b>${c.name}<br><span style="color:var(--dim)">${c.ar}</span></button>`).join('')}</div>
<div class="card" style="margin-top:16px"><h4>طريقة الاستعمال</h4>← و → على لوحة المفاتيح أو الأزرار في الأسفل للتنقّل · ☰ للفهرس والبحث · التجارب: ▶ خطوة، ⏵ تشغيل تلقائي، ⟲ إعادة · زر Copy ينسخ الكود · آخر شريحة فتحتها تُحفظ.</div>`}
function roadHTML(){return `<div class="road">${CH.slice(1,8).map((c,i)=>{const p=phasePct(i);return `<button class="stop ${p===100?'done':''}" data-go="${firstOf(i+1)}"><span class="num" style="color:${c.col}">${c.n}</span><span><b style="font-size:17px">${c.name}</b> · ${c.ar}<div class="pbar"><i style="width:${p}%"></i></div><span class="lbl">${p}% من قائمة المهام</span></span></button>`}).join('')}<button class="stop" data-go="${firstOf(8)}"><span class="num" style="color:var(--red);border-color:var(--red)">🏁</span><span><b style="font-size:17px">Examen</b> · سلسلة تمارين الدرس في وقت حقيقي، على الورق</span></button></div>`}
function mindHTML(){const W=1000,H=660,cx=500,cy=330;let s='';MIND.forEach((m,i)=>{const ang=-Math.PI/2+i*2*Math.PI/7;const x=cx+Math.cos(ang)*300,y=cy+Math.sin(ang)*235;const col=CH[i+1].col;s+=`<path d="M${cx} ${cy} Q ${(cx+x)/2+Math.sin(ang)*40} ${(cy+y)/2-Math.cos(ang)*40} ${x} ${y}" stroke="${col}" stroke-width="3" fill="none" opacity=".7"/>`;s+=`<g data-go="${firstOf(i+1)}" style="cursor:pointer"><rect x="${x-108}" y="${y-58}" width="216" height="116" rx="16" fill="#141a23" stroke="${col}" stroke-width="2"/><text x="${x}" y="${y-32}" text-anchor="middle" fill="${col}" font-size="17" font-weight="700" font-family="JetBrains Mono">${CH[i+1].n} ${esc(m[0])}</text>${m[1].map((d,k)=>`<text x="${x}" y="${y-8+k*20}" text-anchor="middle" fill="#c9d1db" font-size="13" font-family="JetBrains Mono">${esc(d)}</text>`).join('')}</g>`});
 s+=`<circle cx="${cx}" cy="${cy}" r="78" fill="#16324f" stroke="#4da3ff" stroke-width="3"/><text x="${cx}" y="${cy-4}" text-anchor="middle" fill="#fff" font-size="24" font-weight="700" font-family="JetBrains Mono">Langage C</text><text x="${cx}" y="${cy+24}" text-anchor="middle" fill="#8b96a8" font-size="15" font-family="JetBrains Mono">Examen</text>`;
 return `<div class="mm"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="Mind map">${s}</svg></div><style>@media(max-width:640px){.mm svg{display:none!important}.mmc{display:grid!important}}</style><div class="mmc chg" style="display:none">${MIND.map((m,i)=>`<button data-go="${firstOf(i+1)}"><b style="color:${CH[i+1].col}">${CH[i+1].n} ${esc(m[0])}</b><span class="m" style="display:block;direction:ltr;text-align:right;font-size:14px;color:#c9d1db">${m[1].map(esc).join('<br>')}</span></button>`).join('')}</div>`}
function todoHTML(){const s=todoState();let tot=0,dn=0;const ph=TODO.map((p,i)=>{const it=p[1].map((t,j)=>{tot++;const on=!!s[i+'-'+j];if(on)dn++;return `<label class="todo ${on?'dn':''}"><input type="checkbox" data-td="${i}-${j}" ${on?'checked':''}><span class="m" style="font-family:inherit;direction:ltr;unicode-bidi:plaintext">${esc(t)}</span></label>`}).join('');const p2=phasePct(i);return `<div class="phase"><h3><span>${i<7?'Phase '+(i+1)+' — ':''}${esc(p[0])}</span><small>${p2}%</small></h3><div class="pbar"><i style="width:${p2}%"></i></div>${it}</div>`}).join('');
 return `<div class="kpi" style="margin-bottom:12px"><div><b>${dn}/${tot}</b>نقاط منجزة</div><div><b>${Math.round(dn/tot*100)}%</b>التقدّم الكلي</div></div><div class="ok"><b class="t">القاعدة</b><span>لا تنتقل للمرحلة التالية إلا بعد نجاح التمارين الأربعة على الورق بدون ملاحظات (الخوارزمية ثم الكود)، ثم التحقق على الجهاز.</span></div>${ph}<button class="ctl" id="tdReset" style="margin-top:8px;height:44px;border-radius:12px;border:1px solid var(--ln);background:var(--p2);padding:0 14px">إعادة القائمة إلى حالتها الأصلية</button>`}
function bindKinds(sl){
  stage.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.go)));
  stage.querySelectorAll('[data-cp]').forEach(b=>b.addEventListener('click',()=>{const t=[...document.querySelectorAll('#'+b.dataset.cp+' .l')].map(l=>l.textContent).join('\n');navigator.clipboard?.writeText(t).then(()=>{b.textContent='✓ Copied'},()=>{b.textContent='—'})}));
  stage.querySelectorAll('[data-td]').forEach(c=>c.addEventListener('change',()=>{const s=todoState();s[c.dataset.td]=c.checked;LS.set('cpres-todo',s);render()}));
  const r=$('#tdReset');if(r)r.addEventListener('click',()=>{try{localStorage.removeItem('cpres-todo')}catch(e){}render()});
  stage.querySelectorAll('[data-fl]').forEach(b=>b.addEventListener('click',()=>{const f=sl.flips[+b.dataset.fl];const sh=b.classList.toggle('sh');Masc.flip(sh);b.innerHTML=sh?`<span>✓ ${f[1]}</span>`:`<span>${f[0]}</span>`}));
  if(sl.kind==='quiz'){const res=LS.get('cpres-quiz',{});const upd=()=>{const k=Object.keys(res);$('#score').innerHTML=`<h4>النتيجة</h4><b class="m" style="font-size:28px">${k.filter(i=>res[i]===QZ[i][2]).length} / ${k.length}</b> من ${QZ.length} <button id="qzR" style="margin-inline-start:12px;height:44px;border-radius:12px;border:1px solid var(--ln);background:var(--p2);padding:0 14px">إعادة</button>`;$('#qzR').onclick=()=>{LS.set('cpres-quiz',{});render()}};
    const paint=(box,i)=>{if(res[i]==null)return;box.querySelectorAll('button').forEach((b,j)=>{b.classList.toggle('yes',j===QZ[i][2]);b.classList.toggle('no',j===res[i]&&j!==QZ[i][2])})};
    stage.querySelectorAll('.qz').forEach(box=>{const i=+box.dataset.q;paint(box,i);box.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(res[i]!=null)return;res[i]=+b.dataset.o;LS.set('cpres-quiz',res);Masc.quiz(res[i]===QZ[i][2]);paint(box,i);upd()}))});upd()}
}
function demoHTML(sl){const ins=(sl.demo.inp||[]).map(p=>`<label>${p.l} ${p.opts?`<select data-k="${p.k}">${p.opts.map(o=>`<option ${o===p.v?'selected':''}>${o}</option>`).join('')}</select>`:`<input data-k="${p.k}" value="${esc(p.v)}" size="${Math.max(4,p.v.length+2)}">`}</label>`).join('');
 return `<div class="demo" id="demo"><div class="row" style="justify-content:space-between"><b>▶ جرّب بنفسك</b><span class="lbl" id="dstep"></span></div>${ins?`<div class="row">${ins}</div>`:''}<div class="ctl"><button data-a="reset" title="إعادة">⟲</button><button data-a="prev" title="خطوة للخلف">◀</button><button data-a="next" class="go" title="خطوة">▶ خطوة</button><button data-a="auto" title="تشغيل">⏵ تشغيل</button></div><div class="note" id="dnote"></div><div class="arrs" id="darr"></div><div id="dfr"></div><div class="vars" id="dvars"></div><div class="out" id="dout" style="margin-top:10px"></div></div>`}
function initDemo(sl){const box=$('#demo');let steps=[],k=-1,prevVars={};
 const inp=()=>{const o={};box.querySelectorAll('[data-k]').forEach(e=>o[e.dataset.k]=e.value);return o};
 const build=()=>{steps=G[sl.demo.gen](sl,inp());k=-1;clearInterval(timer);timer=null;show()};
 const lines=(id,i)=>{document.querySelectorAll('#'+id+' .l').forEach((l,j)=>l.classList.toggle('on',j===i))};
 const show=()=>{const s=steps[k];$('#dstep').textContent=(k+1)+' / '+steps.length;
  if(!s){$('#dnote').innerHTML='اضغط <b>▶ خطوة</b> لتبدأ التتبع، أو <b>⏵ تشغيل</b>.';$('#darr').innerHTML='';$('#dfr').innerHTML='';$('#dvars').innerHTML='';$('#dout').textContent='';lines('pa',-1);lines('pc',-1);prevVars={};return}
  $('#dnote').innerHTML=s.note||'&nbsp;';Masc.demo(s.note,k,steps.length);lines('pa',s.a);lines('pc',s.c);
  $('#darr').innerHTML=(s.arrs||[]).map(a=>`<div class="arr"><span class="nm">${esc(a.n)}</span><div class="cells">${a.v.map((v,i)=>`<div class="cell ${a.hl[i]||''} ${String(v).startsWith('\\')?'z':''} ${a.ghost.includes(i)?'ghost':''}">${esc(v)}<span class="ia">${i+1}</span><span class="ic">${i}</span>${a.p.i===i?`<span class="ptr" style="left:50%">▲ i</span>`:''}${a.p.j===i?`<span class="ptr j" style="left:50%;bottom:-48px">▲ j</span>`:''}</div>`).join('')}</div></div>`).join('')+((s.arrs||[]).length?'<div class="lbl" style="direction:rtl">الرقم الأخضر فوق = فهرس الخوارزمية · البرتقالي تحت = فهرس C</div>':'');
  $('#dfr').innerHTML=s.frames?`<div class="vars" style="margin-bottom:10px">${s.frames.map(f=>`<div class="var" style="border-color:${f.n==='main'?'var(--acc)':'var(--pur)'};padding:10px 12px"><div class="lbl" style="font-family:JetBrains Mono">${esc(f.n)}</div>${Object.entries(f.v).map(([a,b])=>`<div><b>${esc(a)}</b>${esc(b)}</div>`).join('')}</div>`).join('')}</div>`:'';
  $('#dvars').innerHTML=Object.entries(s.vars||{}).map(([a,b])=>`<div class="var ${prevVars[a]!==b?'ch':''}"><b>${esc(a)}</b>${esc(b)}</div>`).join('');prevVars={...s.vars};
  $('#dout').textContent=s.out||'';};
 box.querySelectorAll('[data-k]').forEach(e=>e.addEventListener('change',build));
 box.querySelectorAll('[data-a]').forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.a;
  if(a==='reset')build();else if(a==='prev'){if(k>-1)k--;show()}else if(a==='next'){if(k<steps.length-1)k++;show()}
  else{if(timer){clearInterval(timer);timer=null;b.textContent='⏵ تشغيل';return}if(k>=steps.length-1)k=-1;b.textContent='⏸ إيقاف';timer=setInterval(()=>{if(k<steps.length-1){k++;show()}else{clearInterval(timer);timer=null;b.textContent='⏵ تشغيل'}},1100)}}));
 build()}

/* ---------- toc + nav ---------- */
function buildToc(q){q=(q||'').trim().toLowerCase();const strip=h=>h.replace(/<[^>]+>/g,'');let h='';CH.forEach((c,ci)=>{const items=SL.map((s,i)=>({s,i})).filter(o=>o.s.ch===ci&&(!q||strip(o.s.t+' '+(o.s.say||'')+' '+(o.s.algo||[]).join(' ')+' '+(o.s.c||[]).join(' ')).toLowerCase().includes(q)));if(!items.length)return;h+=`<h3><b style="background:${c.col}">${c.n}</b>${c.name} · ${c.ar}</h3>`+items.map(o=>`<a href="#s${o.i+1}" class="${o.i===cur?'cur':''}"><span>${o.i+1}</span>${o.s.t}</a>`).join('')});$('#toc').innerHTML=h||'<p style="color:var(--dim);padding:10px">لا نتيجة.</p>'}
function go(k){k=Math.max(0,Math.min(SL.length-1,k));if(location.hash!=='#s'+(k+1))location.hash='s'+(k+1);else{cur=k;render()}}
function fromHash(){const m=location.hash.match(/^#s(\d+)$/);const k=m?+m[1]-1:LS.get('cpres-last',0);cur=Math.max(0,Math.min(SL.length-1,k|0));render();$('#drawer').classList.remove('on')}
window.addEventListener('hashchange',fromHash);
$('#bPrev').onclick=()=>go(cur-1);$('#bNext').onclick=()=>go(cur+1);
const openD=()=>{$('#drawer').classList.add('on');buildToc($('#q').value);setTimeout(()=>document.querySelector('#toc a.cur')?.scrollIntoView({block:'center'}),50)};
$('#bMenu').onclick=openD;$('#bMenu2').onclick=openD;$('#shade').onclick=()=>$('#drawer').classList.remove('on');
$('#q').addEventListener('input',e=>buildToc(e.target.value));
document.addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='Escape')$('#drawer').classList.remove('on');if(e.key==='ArrowLeft'||e.key==='PageDown')go(cur+1);if(e.key==='ArrowRight'||e.key==='PageUp')go(cur-1)});
fromHash();

/* ---------- update check (only inside the app build) ---------- */
(function(){const V=window.APP_VERSION,REPO=window.APP_REPO;if(!V||V==='dev'||!REPO)return;
 const n=t=>+(String(t).match(/(\d+)\s*$/)||[0,0])[1];
 setTimeout(()=>fetch('https://api.github.com/repos/'+REPO+'/releases/latest').then(r=>r.ok?r.json():null).then(j=>{if(!j||n(j.tag_name)<=n(V))return;
  const a=(j.assets||[]).find(x=>/\.apk$/.test(x.name));const el=document.createElement('a');el.className='upd';el.href=a?a.browser_download_url:j.html_url;el.target='_blank';el.rel='noopener';
  el.textContent='⬇ تحديث جديد متوفر ('+j.tag_name+')';document.body.appendChild(el)}).catch(()=>{}),1500)})();
}
