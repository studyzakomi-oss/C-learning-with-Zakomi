/* Shared helpers + chapter list. Lessons push their slides into SL. */
const A=s=>s.raw[0].replace(/^\n/,'').replace(/\n$/,'').split('\n');
const CH=[
 {n:'00',name:'Accueil',ar:'البداية',col:'#4da3ff'},
 {n:'01',name:'Bases et E/S',ar:'الأساسيات والإدخال/الإخراج',col:'#ff7a85'},
 {n:'02',name:'Conditionnelles',ar:'البنى الشرطية',col:'#ffcc66'},
 {n:'03',name:'Itératives',ar:'الحلقات',col:'#3ddc97'},
 {n:'04',name:'Tableaux',ar:'التابلو',col:'#4da3ff'},
 {n:'05',name:'Chaînes',ar:'السلاسل النصية',col:'#c792ea'},
 {n:'06',name:'Sous-programmes',ar:'البرامج الفرعية',col:'#66d9ef'},
 {n:'07',name:'Structures',ar:'الستروكت',col:'#ffa066'},
 {n:'🏁',name:'Révision finale',ar:'المراجعة النهائية',col:'#ff5c6c'}];
const NOTE_LATER='<div class="ok"><b class="t">ملاحظة</b><span>صياغة الخوارزمية في هذا الدرس هي الصياغة المعتادة؛ الأستاذ لم يصل لهذا الفصل في ملاحظاتك بعد، فراجع كلماته عندما يشرحه.</span></div>';

const SL=[];
