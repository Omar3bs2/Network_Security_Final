'use strict';
const lectures=['','مبادئ أمن الشبكات','التشفير المتماثل','المفاتيح العامة والهاش','التوقيع وإثبات الهوية','البريد الآمن وTLS','شبكات VPN وIPsec','أمان Wi-Fi وشبكات المحمول','الجدار الناري وكشف التسلل','أمان إنترنت الأشياء'];
const en=['','Security Fundamentals','Symmetric Encryption','Public-Key Cryptography','Message Authentication','Secure Email & TLS','VPN & IPsec','Wireless & Mobile Security','Firewalls & IDS','IoT Security'];
const sizes=[0,36,48,36,33,22,41,26,24,38], db={}, core=[],extra=[], allMid=[], mainLessons=topics.filter(t=>t.lec<9);
const key='miran-network-1';
let state={theme:'light',lang:'ar',ti:0,answers:{},saved:[],history:[],exam:null,practice:null};
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
function persist(){try{localStorage.setItem(key,JSON.stringify(state))}catch{toast('حفظ التقدّم مش متاح على المتصفح ده')}}
let noticeTimer;
function toast(msg){$('#notice').textContent=msg;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#notice').textContent='',2200)}
topics.forEach((t,i)=>{
 t.i=i;t.mid=[];t.ids=t.qs.map(([s,stem,opts,a,ex],j)=>{
  const id='q'+i+'_'+j; db[id]={id,i,l:t.lec,s,stem,opts,a,ex};(t.lec<9?core:extra).push(id);return id
 })
})
const literal=[];
lines.forEach(([l,s,stem,opts,a,ex,quote],j)=>{
 const t=topics.find(t=>t.lec===l&&s>=t.from&&s<=t.to),id='p'+j;
 db[id]={id,i:t.i,l,s,stem,opts,a,ex,quote};
 t.ids.push(id);core.push(id);literal.push(id);
})
const paired={1:30,7:20,8:18,9:23,10:21,17:17,18:30,21:26}
for(const yr of [26,25]){
 exams[yr].forEach(([l,s,stem,opts,a,ex,rc],j)=>{
 const t=topics.find(t=>t.lec===l&&s>=t.from&&s<=t.to),id='m'+yr+'_'+j;
 const same=yr===25&&stem===exams[26][j][2]
 const lookup=yr===25&&j===8?9:paired[j+1];
 const quote=lines.find(row=>row[0]===l&&row[1]===s&&s===lookup)?.[6];
 db[id]={id,i:t.i,l,s,stem,opts,a,ex,yr,n:j+1,rc,quote};
 if(!same){t.mid.push(id);allMid.push(id)}
 else db['m26_'+j].repeat=true;
 })
}
const extraIds=[], origIds=[], pdfExtraIds=[];
if(typeof EXTRA_QS!=='undefined'){
 EXTRA_QS.forEach((item,j)=>{
  const t=topics.find(t=>t.lec===item.l&&item.s>=t.from&&item.s<=t.to)||topics.find(t=>t.lec===item.l)||topics[0];
  const id='x'+j;
  db[id]={id,i:t.i,l:item.l,s:item.s,stem:item.stem,opts:item.opts,a:item.a,ex:item.ex,srcTag:item.src};
  core.push(id);extraIds.push(id);
  if(item.src.includes('extra.pdf'))pdfExtraIds.push(id); else origIds.push(id);
 })
}
const nav=[['learn','book','المذاكرة'],['finals','test','الفاينل'],['comp','pen','المصطلحات'],['bank','layers','بنك الأسئلة'],['labs','target','المسائل'],['tricks','lamp','التريكات'],['rev','retry','المراجعة']];
let page=state.exam?'sitting':'learn',expanded=topics[state.ti].lec, railOpen=false, quiz=state.practice, review=null,slideL,slideS,bankL='all',bankType='all',bankPrio='all',bankWord='',bankMax=12;
const b=(ac,label,ic='',cl='',att='')=>'<button type="button" data-go="'+ac+'" class="'+cl+'" '+att+'>'+(ic?icon(ic,19):'')+label+'</button>';
const small=(ac,label,ic,on=false)=>b(ac,'',ic,'square'+(on?' active':''),'aria-label="'+label+'" title="'+label+'"');
const sel=(id,entries,current,lab)=>'<select id="'+id+'" aria-label="'+lab+'">'+entries.map(([v,k])=>'<option value="'+v+'" '+(String(v)===String(current)?'selected':'')+'>'+esc(k)+'</option>').join('')+'</select>';
const pill=(tx,ic='')=>'<span class="pill">'+(ic?icon(ic,16):'')+tx+'</span>';
const badge=(id)=>small('save:'+id,state.saved.includes(id)?'إزالة من المحفوظات':'حفظ للمراجعة','bookmark',state.saved.includes(id));
const bar=(v,max)=>'<div class="bar"><i style="width:'+Math.min(100,100*v/max)+'%"></i></div>';
const num=n=>String(n).padStart(2,'0'), frac=(v,n)=>'<bdi dir="ltr">'+v+' / '+n+'</bdi>';
const has=(ob,k)=>Object.prototype.hasOwnProperty.call(ob,k),answered=id=>has(state.answers,id),correct=id=>state.answers[id]===db[id].a;
const done=t=>t.ids.every(answered),wrong=()=>Object.keys(state.answers).filter(id=>db[id]&&!correct(id));
const mix=xs=>{const a=[...xs];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ref=(l,s,txt)=>b('slide:'+l+':'+s,txt||'سلايد '+s,'screen','ref');
const midLabel=q=>q.srcTag?q.srcTag:q.yr?'ميد 20'+q.yr+' · س '+q.n+(q.repeat?' · اتكرر في 2025':''):q.quote?'كمّل السلايد':'تدريب من المحاضرة';
const where=q=>q.srcTag?('محاضرة '+q.l+' · '+q.srcTag):('محاضرة '+q.l+' · '+midLabel(q));
const openFile=(name,txt,cl='link')=>'<a href="papers/'+name+'" class="'+cl+'" target="_blank" rel="noopener">'+icon('file',18)+txt+'</a>';
const transCache={};
try{Object.assign(transCache,JSON.parse(localStorage.getItem('miran-ns-trans-v1')||'{}'))}catch{}
function saveTrans(){try{localStorage.setItem('miran-ns-trans-v1',JSON.stringify(transCache))}catch{}}
const NS_GLOSSARY={
 'confidentiality':'السرية','privacy':'الخصوصية','integrity':'السلامة','availability':'الإتاحة',
 'authenticity':'إثبات الهوية','accountability':'المساءلة','nonrepudiation':'عدم الإنكار','access control':'التحكم في الوصول',
 'passive attack':'هجوم سلبي','active attack':'هجوم نشط','traffic analysis':'تحليل حركة الاتصال','masquerade':'انتحال الهوية',
 'replay':'إعادة الإرسال','denial of service':'حجب الخدمة','eavesdropping':'التنصت',
 'symmetric':'متماثل','asymmetric':'غير متماثل','public-key':'مفتاح عام','private key':'مفتاح خاص',
 'plaintext':'النص الأصلي','ciphertext':'النص المشفّر','block cipher':'تشفير بالكتل','stream cipher':'تشفير انسيابي',
 'keystream':'تيار المفتاح','round key':'مفتاح الجولة','key expansion':'توليد مفاتيح الجولات',
 'hash function':'دالة هاش','digest':'بصمة الرسالة','preimage resistance':'مقاومة عكس البصمة',
 'second preimage':'رسالة ثانية بنفس البصمة','collision resistance':'مقاومة التصادم',
 'digital signature':'التوقيع الرقمي','trusted third party':'طرف ثالث موثوق','one-time pad':'المفتاح لمرة واحدة',
 'tunnel mode':'وضع النفق','transport mode':'وضع النقل','authentication header':'ترويسة المصادقة (AH)',
 'encapsulating security payload':'تغليف الحمولة الأمنية (ESP)','firewall':'جدار ناري','intrusion detection':'كشف التسلل',
 'signature-based':'قائم على البصمات','anomaly-based':'قائم على السلوك الشاذ','offline dictionary':'هجوم القاموس غير المتصل',
 'deciphering key':'مفتاح فك التشفير','encrypt':'تشفير','decrypt':'فك التشفير','shared key':'المفتاح المشترك',
 'permutation':'إعادة ترتيب','substitution':'استبدال','transposition':'تبديل المواضع'
};
function glossHits(txt){
 const low=txt.toLowerCase();
 return Object.entries(NS_GLOSSARY).filter(([k])=>low.includes(k)).slice(0,5).map(([k,v])=>`<code>${esc(k)}</code>: ${esc(v)}`).join(' · ');
}
async function fetchAr(text){
 const k=text.trim();
 if(transCache[k])return transCache[k];
 const url='https://api.mymemory.translated.net/get?q='+encodeURIComponent(k)+'&langpair=en|ar';
 const res=await fetch(url);
 if(!res.ok)throw new Error('net');
 const data=await res.json();
 const tr=data?.responseData?.translatedText;
 if(!tr)throw new Error('empty');
 transCache[k]=tr;saveTrans();
 return tr;
}
function renderTransBox(q){
 if(!state._showTrans)return '';
 const cached=transCache[q.stem.trim()];
 const g=glossHits(q.stem+' '+q.opts.join(' '));
 return '<div class="trans-box" id="trbox-'+q.id+'"><small>🌐 الترجمة العربية للمساعدة</small>'+
  '<div class="trans-text">'+(cached?esc(cached):'جارٍ ترجمة السؤال...')+'</div>'+
  (g?'<div class="trans-terms">مصطلحات مهمة: '+g+'</div>':'')+'</div>';
}
async function hydrateTrans(q){
 if(!state._showTrans)return;
 const box=document.getElementById('trbox-'+q.id);
 if(!box)return;
 try{
  const mainTr=await fetchAr(q.stem);
  const el=box.querySelector('.trans-text');
  if(el)el.textContent=mainTr;
  const optEls=document.querySelectorAll('.opt-tr-'+q.id);
  for(const oel of optEls){
   const idx=+oel.dataset.idx;
   if(q.opts[idx]&&!['True','False'].includes(q.opts[idx])){
    oel.textContent=await fetchAr(q.opts[idx]);
   }else if(q.opts[idx]==='True')oel.textContent='صح';
   else if(q.opts[idx]==='False')oel.textContent='خطأ';
  }
 }catch{
  const el=box.querySelector('.trans-text');
  if(el&&!transCache[q.stem.trim()])el.textContent='تعذّر الاتصال بخدمة الترجمة الآن — راجع المصطلحات المهمة تحت أو جرّب مرة تانية.';
 }
}
function head(){
 const sitting=page==='sitting', isEn=state.lang==='en';
 $('#head').innerHTML=b(sitting?'noop':'nav:learn','<img src="mark.svg" alt="" width="39" height="39">مِران','','logo')+
 (sitting?'<strong class="testing">وضع الامتحان</strong>':'<nav>'+nav.map(([k,i,txt])=>b('nav:'+k,(k==='bank'?'<span class="long">بنك الأسئلة</span><span class="short">الأسئلة</span>':k==='finals'?'<span class="long">الامتحانات</span><span class="short">الفاينل</span>':txt)+(k==='rev'&&wrong().length?'<span class="count">'+wrong().length+'</span>':''),i,page===k||(page==='review'&&k==='finals')||(page==='finalSit'&&k==='finals')||(page==='finalResult'&&k==='finals')||(page==='exam'&&k==='finals')||(page==='wrong'&&k==='rev')||(page==='saved'&&k==='rev')?'chosen':'')).join('')+'</nav>')+
 '<div class="tools">'+b('switchLang',isEn?'<span class="keep-ar">عربي</span>':'EN','','lang-toggle','title="تبديل لغة الصفحة بالكامل عربي / English" aria-label="Switch page language"')+
 (sitting?'':small('search','بحث في الشرح والأسئلة','find'))+small('theme',state.theme==='dark'?'الوضع الفاتح':'الوضع الداكن',state.theme==='dark'?'sun':'moon')+(sitting?'':b('stats',icon('bars',19),'','user','aria-label="تقدّمي" title="تقدّمي"'))+'</div>';
}
function hero(){
 const totalUnique=(typeof NS_STATS!=='undefined'&&NS_STATS.uniqueTotal)?NS_STATS.uniqueTotal:core.length;
 return '<section class="hero"><div><h1>أمن الشبكات <bdi>Network Security</bdi></h1><div class="meta"><span>'+icon('cap')+'د. حسام مفتاح</span><span>'+icon('book',18)+'9 محاضرات · 56 درس</span><span>'+icon('pen',18)+totalUnique+' سؤال فريد</span></div></div><img src="mascot.svg" alt="" width="400" height="170"></section>';
}
function rail(){
 let n=mainLessons.filter(done).length,cur=topics[state.ti];
 return '<aside class="card rail '+(railOpen?'open':'')+'"><div class="railhead"><div class="spread"><h2>'+icon('layers')+' المحاضرات</h2><span class="muted">'+frac(n,mainLessons.length)+' درس</span></div>'+bar(n,mainLessons.length)+'</div>'+
 b('rail','محاضرة '+cur.lec+' · '+lectures[cur.lec]+icon('down',18),'list','railbtn')+
 '<div class="rails">'+lectures.map((title,l)=>{
 if(!l)return ''; const ts=topics.filter(t=>t.lec===l), active=l===expanded;
 return (l===5?'<div class="extra prio-banner">⭐ محاضرات الأولوية العالية للفاينل (5–9)</div>':'')+'<div class="lec '+(active?'expanded':'')+'">'+
 b('expand:'+l,'<span class="number">'+(ts.every(done)?icon('check'):num(l))+'</span><span>'+title+(l>=5?' <span class="prio-dot" title="أولوية عالية">★</span>':'')+'<small dir="ltr">'+en[l]+'</small></span>'+icon('down',17),'','lechead','aria-expanded="'+active+'"')+
 (active?'<div class="lessons">'+ts.map(t=>b('topic:'+t.i,(done(t)?icon('check',16):'<i></i>')+'<span dir="ltr">'+esc(t.title)+'</span>','','topic '+(t===cur?'on':''),t===cur?'aria-current="true"':'')).join('')+'</div>':'')+'</div>'
 }).join('')+'</div></aside>'
}
const cia=[
 ['lock','Confidentiality','السرية','مين يقدر يشوف المعلومة؟','حد فتح كشف الدرجات من غير تصريح، حتى لو ما غيّرش أي درجة.'],
 ['shield','Integrity','السلامة','مين يقدر يغيّرها؟','حد غيّر درجتك من غير صلاحية. حتى لو محدش تاني شاف الكشف، سلامة البيانات اتأثرت.'],
 ['signal','Availability','الإتاحة','هل الخدمة متاحة وقت الحاجة؟','الموقع وقع وقت تسجيل المواد. البيانات سليمة، لكن الطلبة مش قادرين يوصلوا للخدمة.']
];
function triad(){
 return '<div class="triad">'+cia.map(([ic,e,a,s],i)=>b('cia:'+i,icon(ic,26)+'<strong>'+e+'</strong><b>'+a+'</b><span>'+s+'</span>','','cia c'+i,'aria-expanded="false"')).join('')+'</div><p id="scenario" hidden></p>'
}
function shaTable(){
 return '<div class="compare"><table lang="en" dir="ltr"><thead><tr><th>Algorithm</th><th>Digest</th><th>Block</th><th>Word</th><th>Steps</th></tr></thead><tbody>'+
 [[1,160,512,32,80],[224,224,512,32,64],[256,256,512,32,64],[384,384,1024,64,80],[512,512,1024,64,80]].map(([n,d,b,w,s])=>'<tr><th>SHA-'+n+'</th><td class="'+(n===1?'picked':'')+'">'+d+'</td><td class="'+(n===512?'picked':'')+'">'+b+'</td><td>'+w+'</td><td>'+s+'</td></tr>').join('')+'</tbody></table></div><p class="muted">الأحجام بالبت. الخانتين الملوّنتين هما اللي اتسألوا في س ٥ وس ٦ في الميدين.</p>'
}
function lesson(t){
 const deep=(typeof DEEP_NOTES!=='undefined'&&DEEP_NOTES[t.i])?DEEP_NOTES[t.i]:'';
 return '<div class="pad"><div class="spread kicker"><span>المحاضرة '+t.lec+' &nbsp; / &nbsp; '+esc(t.title)+'</span>'+badge('t'+t.i)+'</div>'+
 '<h2 class="title">'+esc(t.ar)+'</h2><p class="intro">'+esc(t.intro)+'</p>'+(t.i===0?triad():t.i===21?shaTable():'')+
 (deep?'<section class="deep-section"><div class="deep-head"><h3>'+icon('book',20)+' الشرح التفصيلي الكامل للسلايدات</h3><span class="pill">سلايد '+t.from+(t.to>t.from?'–'+t.to:'')+'</span></div><div class="deep-body">'+deep+'</div></section>':'')+
 '<section class="note sample"><h3>'+icon('target')+' مثال تطبيقي</h3><p>'+esc(t.example)+'</p></section>'+
 '<section class="note trap"><h3>'+icon('lamp')+' من بين السطور</h3><p>'+esc(t.trap)+'</p></section>'+
 '<details class="quick-recap"'+(deep?'':' open')+'><summary>'+icon('layers',18)+' ملخص سريع لكروت السلايدات ('+t.facts.length+' نقاط)</summary><div class="facts">'+t.facts.map(([s,en,ar])=>'<section><div class="spread"><h3 dir="ltr">'+esc(en)+'</h3>'+ref(t.lec,s)+'</div><p>'+esc(ar)+'</p></section>').join('')+'</div></details>'+
 (t.mid.length?'<div class="real"><h3>'+icon('test')+' اتسألت إزاي في الميد؟</h3>'+t.mid.map(id=>qRow(id,'solo')).join('')+'</div>':'')+
 '<div class="spread foot">'+b('solve','حل أسئلة الدرس ('+t.ids.length+')','pen','primary')+(t.i<topics.length-1?b('topic:'+(t.i+1),t.i===50?'المحاضرة الإضافية':'الدرس التالي','','text'):'')+'</div></div>';
}
function learning(){
 const t=topics[state.ti],q=quiz&&quiz.owner==='learn'&&quiz.topic===t.i?quiz:null;
 const focusNote=(typeof LEC_FINAL_FOCUS!=='undefined'&&LEC_FINAL_FOCUS[t.lec])?'<div class="warn focus-warn">'+LEC_FINAL_FOCUS[t.lec]+'</div>':'';
 const dash=(typeof renderDashboard==='function')?renderDashboard():'';
 return hero()+dash+'<div class="columns">'+rail()+'<article class="card" id="focus"><div class="tabs">'+b('read','الشرح','book',!q?'tab current':'tab')+b('solve','حل الأسئلة','pen',q?'tab current':'tab')+ref(t.lec,t.from,'السلايدات')+'</div>'+
 focusNote+
 (q?play(q):lesson(t))+'</article></div>'
}
function makeQuiz(ids,owner,title,other={}){
 const order={};for(const id of ids){const q=db[id],a=q.opts.map((_,i)=>i);order[id]=q.yr||a.length===2?a:mix(a)}
 return {ids,owner,title,at:0,order,marks:{},flags:[],...other}
}
function start(ids,owner,title,other={}){
 if(!ids.length)return;
 quiz=makeQuiz(ids,owner,title,other);state.practice=quiz;page=owner;persist();render('focus')
}
function drop(){quiz=state.practice=null;persist()}
function gotoTopic(i){
 if(!topics[i])return;drop();state.ti=i;expanded=topics[i].lec;railOpen=false;page='learn';persist();render('focus')
}
function qRow(id,action){
 const q=db[id];return b(action+':'+id,'<span><small>'+where(q)+'</small><bdi dir="ltr">'+esc(q.stem)+'</bdi></span>'+icon(correct(id)?'check':'pen',17),'','qrow')
}
function feedback(q,val){
 const ok=val===q.a;
 const d=state.qDiff?.[q.id];
 return '<div class="feedback '+(ok?'yes':'no')+'" role="status"><h3>'+icon(ok?'check':'cross')+(ok?'إجابة صح':val==null?'السؤال متساب':'الإجابة محتاجة مراجعة')+'</h3>'+
 (!ok?'<bdi dir="ltr">'+esc(q.opts[q.a])+'</bdi>':'')+(q.quote?'<div class="sourceLine"><small>من نص السلايد</small><bdi dir="ltr">'+esc(q.quote)+'</bdi></div>':'')+'<p>'+esc(q.ex)+'</p>'+(q.correction?'<p dir="ltr" class="muted"><b>Correction:</b> '+esc(q.correction)+'</p>':'')+(q.correctionNote?'<p class="muted">'+esc(q.correctionNote)+'</p>':'')+
 '<div class="inline">'+ref(q.l,q.s,'محاضرة '+q.l+' · سلايد '+q.s)+(q.rc?openFile('rc4.pdf#page=3','سكشن 3'):'')+b('explain:'+q.i,'راجع الشرح','book','ref')+b('toggleDiff:'+q.id+':difficult',d==='difficult'?'صعب !':'علّم كصعب','lamp','ref'+(d==='difficult'?' active':''))+b('toggleDiff:'+q.id+':mastered',d==='mastered'?'متقن ✓':'أتقنته','check','ref'+(d==='mastered'?' active':''))+'</div></div>'
}
function play(run,mode='practice'){
 const {ids,marks,at,order}=run,sit=mode==='sit',rev=mode==='review',normal=!sit&&!rev;
 if(run.finished&&normal)return summary(run);
 const id=ids[at],q=db[id],picked=has(marks,id),show=!sit&&(picked||rev),val=marks[id],last=at===ids.length-1;
 const title=normal?(run.owner==='learn'?esc(topics[q.i].title):esc(run.title)):esc(run.title);
 return '<section class="pad playing"><div class="spread"><h2>'+title+'</h2>'+(sit?b('flag',run.flags.includes(at)?'إلغاء العلامة':'علّم للمراجعة','flag','outline '+(run.flags.includes(at)?'active':'')):badge(id))+'</div>'+
 '<div class="spread info"><span>السؤال '+(at+1)+' من '+ids.length+'</span><span class="inline">'+(sit?(q.opts.length===2?'صح أو غلط':'اختيار من متعدد'):where(q))+(!sit&&state.lang!=='en'?' '+b('toggleTrans',state._showTrans?'إخفاء الترجمة':'🌐 ترجم','','trans-btn'+(state._showTrans?' on':'')):'')+'</span></div>'+bar(sit?Object.keys(marks).length:at+(picked||rev?1:0),ids.length)+
 '<div class="english" lang="en" dir="ltr">'+(q.quote&&!q.yr?'<div class="context">'+esc(({0:'Network security',1:'Passive attacks',2:'Active attacks',3:'X.800 services',6:'3DES',7:'AES',8:'AES',9:'Stream cipher',10:'Public-key encryption',11:'Diffie-Hellman',13:'One-way hash functions',15:'SHA-512',18:'Kerberos',19:'Secure e-mail',20:'TLS',21:'Toy TLS',22:'Toy TLS',23:'TLS 1.3',24:'TLS 1.3 · 0-RTT',25:'Tunneling',26:'Site-to-site VPN',27:'Authentication Header',28:'IPsec',30:'IPsec · Incoming datagram',31:'IKE',32:'802.11',33:'WPA3 handshake model',42:'Intrusion detection'})[+id.slice(1)]||topics[q.i].title)+'</div>':'')+'<h3>'+esc(q.stem)+'</h3>'+(!sit?renderTransBox(q):'')+'<div class="options">'+order[id].map((x,k)=>{
  const cls=show&&x===q.a?'right':val===x?show?'incorrect':'selected':'';
  const oTr=(!sit&&state._showTrans)?'<span class="trans-opt opt-tr-'+q.id+'" data-idx="'+x+'">'+esc(transCache[q.opts[x].trim()]||(q.opts[x]==='True'?'صح':q.opts[x]==='False'?'خطأ':''))+'</span>':'';
  return b('answer:'+x,'<b>'+String.fromCharCode(65+k)+'</b><span style="flex:1">'+esc(q.opts[x])+oTr+'</span>'+(cls==='right'||cls==='incorrect'?icon(cls==='right'?'check':'cross'):''),'','option '+cls,(show?'disabled ':'')+'aria-pressed="'+(val===x)+'"')
 }).join('')+'</div></div>'+(show?feedback(q,val):'')+
 '<div class="spread foot">'+b('prev','السابق','','outline',at===0?'disabled':'')+
 (sit?b('clear','مسح الاختيار','','text',picked?'':'disabled'):normal&&run.owner!=='learn'?b('leave','إنهاء التدريب','','text'):'')+
 b(last?(sit?'submit':rev?'history':'result'):'next',last?(sit?'تسليم الامتحان':rev?'نتيجة الامتحان':'النتيجة'):'التالي','','primary',normal&&!picked?'disabled':'')+'</div></section>'
}
const score=run=>run.ids.filter(id=>run.marks[id]===db[id].a).length;
function summary(run,isExam=false){
 const good=score(run),total=run.ids.length,miss=run.ids.filter(id=>run.marks[id]!==db[id].a),unanswered=total-Object.keys(run.marks).length;
 return '<div class="pad result"><div class="ring" style="--score:'+Math.round(good/total*360)+'deg"><strong>'+frac(good,total)+'</strong></div><h2>'+(good===total?'ممتاز، كله صح!':esc(run.title))+'</h2><p>'+good+' صح &nbsp; · &nbsp; '+(miss.length-unanswered)+' غلط &nbsp; · &nbsp; '+unanswered+' متساب</p>'+
 (run.expired?'<p>انتهى الوقت واتصحّحت إجاباتك تلقائيًا.</p>':'')+
 '<div class="actions">'+(isExam?b('review:0','مراجعة كل الإجابات','test','primary'):'')+(miss.length?b(isExam?'missExam':'miss','حل الغلط تاني','retry',isExam?'outline':'primary'):'')+
 (!isExam?b('retry','إعادة التدريب','shuffle','outline'):'')+
 (run.owner==='learn'&&run.topic!==50&&run.topic<topics.length-1?b('topic:'+(run.topic+1),'الدرس التالي','book','primary'):b('nav:'+(isExam?'exam':run.owner),isExam?'الامتحانات':run.owner==='learn'?'الشرح':'رجوع','','outline'))+'</div>'+
 (isExam?'<div class="breakdown">'+lectures.map((name,l)=>{const a=run.ids.filter(id=>db[id].l===l);return a.length?'<div class="spread"><span>'+name+'</span>'+frac(a.filter(id=>run.marks[id]===db[id].a).length,a.length)+'</div>':''}).join('')+'</div>':'')+
 (miss.length?'<div class="real"><h3>أسئلة محتاجة مراجعة</h3>'+miss.map(id=>qRow(id,isExam?'revId':'solo')).join('')+'</div>':'')+'</div>'
}
function inBank(){
 const pool=(typeof NS_STATS!=='undefined'&&NS_STATS.uniqueIds.length)?NS_STATS.uniqueIds.filter(id=>db[id]&&db[id].type!=='complete'):[...core,...extra];
 let source;
 if(bankL==='all')source=pool;
 else if(bankL==='core')source=core;
 else if(bankL==='lines')source=literal;
 else if(bankL==='mid')source=allMid;
 else if(bankL==='repeat')source=allMid.filter(id=>db[id].repeat);
 else if(bankL==='final2026')source=Object.keys(db).filter(id=>db[id].examForm==='final2026');
 else if(bankL==='practice')source=Object.keys(db).filter(id=>['practiceA','practiceB','practiceC'].includes(db[id].examForm)&&db[id].type!=='complete');
 else if(bankL==='extrapdf')source=pdfExtraIds;
 else if(bankL==='origqs')source=origIds;
 else source=pool.filter(id=>db[id].l===+bankL);
 return source.filter(id=>{
  const q=db[id];if(!q)return false;
  const tpOk=bankType==='all'||(bankType==='new'?!answered(id):bankType==='wrong'?(answered(id)&&!correct(id)):bankType==='saved'?state.saved.includes(id):bankType==='difficult'?state.qDiff?.[id]==='difficult':q.opts.length===+bankType);
  const prOk=bankPrio==='all'||(bankPrio==='last5'?q.l>=5:bankPrio==='first4'?q.l<=4:q.isPrevExam||q.yr);
  return tpOk&&prOk&&matches([q.stem,...(q.opts||[]),q.srcTag||'',q.topic||'',topics[q.i]?.ar||'',topics[q.i]?.title||''],bankWord);
 });
}
function matches(items,word){return word.trim().toLowerCase().split(/\s+/).every(w=>items.join(' ').toLowerCase().includes(w))}
function pageTitle(h,desc,ic){return '<div class="pageTitle"><h1>'+icon(ic,28)+h+'</h1><p>'+desc+'</p></div>'}
function bank(){
 const uniqCount=(typeof NS_STATS!=='undefined'&&NS_STATS.uniqueTotal)?NS_STATS.uniqueTotal:core.length;
 return pageTitle('بنك الأسئلة',`قاعدة موحّدة بلا تكرار (${uniqCount} سؤال فريد شاملة 360 مصطلحاً علمياً و312 سؤال أكمل في تبويب "المصطلحات"). فلتر بالمحاضرة أو المصدر أو الأولوية أو النوع.`,'layers')+
 '<div class="quick"><div>'+icon('lamp')+'<span><b>جديد:</b> 360 مصطلحاً علمياً + فاينل 40 سؤالاً (20 MCQ + 10 T/F + 10 مصطلحات)!</span></div><div class="inline">'+b('openFinal:final2026:practice','فاينل 2026','test','outline')+b('compMode:study','المصطلحات (360)','pen','primary')+'</div></div>'+
 '<section class="card pad" id="focus"><div class="filters">'+
 sel('bankL',[['all','كل الأسئلة الفريدة (MCQ + T/F)'],['final2026','فاينل يناير 2026 (30)'],['practice','نماذج A / B / C (90)'],['mid','الميدتيرم بدون تكرار'],['repeat','المتكرر في الميدين'],['lines','كمّل السلايد (43)'],['extrapdf','نماذج extra.pdf'],['origqs','أسئلة مقترحة'],...lectures.slice(1).map((x,i)=>[i+1,'م'+(i+1)+' · '+x+(i>=4?' ⭐':'')])],bankL,'اختار المحاضرة أو المصدر')+
 sel('bankType',[['all','كل الأنواع والحالات'],[4,'اختيار من متعدد (MCQ)'],[2,'صح أو غلط (T/F)'],['new','غير محلولة'],['wrong','أخطائي'],['saved','محفوظاتي'],['difficult','الصعبة']],bankType,'نوع السؤال')+
 sel('bankPrio',[['all','كل الأولويات'],['last5','الأولوية العالية (م5–9)'],['first4','الأساسيات (م1–4)'],['prev','امتحانات سابقة فقط']],bankPrio,'الأولوية')+
 '<input type="search" id="bankWord" value="'+esc(bankWord)+'" placeholder="ابحث عن كلمة أو مصطلح" aria-label="بحث في الأسئلة"></div><div id="banklist">'+bankList()+'</div></section>'
}
function bankList(){
 const ids=inBank();
 return '<div class="spread call"><strong>'+ids.length+' سؤال</strong><div class="inline">'+b('random','تدريب عشوائي ('+Math.min(ids.length,10)+')','shuffle','outline',ids.length?'':'disabled')+b('train','حل الكل','pen','primary',ids.length?'':'disabled')+'</div></div>'+
 (ids.length?ids.slice(0,bankMax).map(id=>qRow(id,'solo')).join('')+(ids.length>bankMax?b('more','عرض المزيد','down','more outline'):''):'<p class="empty">جرّب كلمة تانية أو غيّر الفلتر.</p>')
}
function collection(save){
 const arr=save?state.saved.filter(id=>db[id]):wrong(), lessons=save?state.saved.filter(id=>id[0]==='t').map(id=>topics[+id.slice(1)]):[];
 return pageTitle(save?'المحفوظات':'أخطائي',save?'هنا هتلاقي الدروس والأسئلة اللي حفظتها.':'أي سؤال تغلط فيه أو تسيبه في الامتحان هيفضل هنا لحد ما تحلّه صح.',''+(save?'bookmark':'retry'))+
 '<section class="card pad" id="focus">'+lessons.map(t=>lessonRow(t)).join('')+(arr.length?'<div class="spread call"><strong>'+arr.length+' سؤال</strong>'+b('group','ابدأ التدريب','pen','primary')+'</div>'+arr.map(id=>qRow(id,'solo')).join(''):lessons.length?'':'<div class="empty">'+icon(save?'bookmark':'check',38)+'<h2>'+(save?'لسه مفيش محفوظات':'مفيش أخطاء للمراجعة')+'</h2>'+b('nav:bank','افتح بنك الأسئلة','layers','outline')+'</div>')+'</section>'
}
function lessonRow(t){
 return b('topic:'+t.i,'<span><small>محاضرة '+t.lec+' · '+esc(t.title)+'</small>'+esc(t.ar)+'</span>'+icon('book',18),'','qrow')
}
function record(id,v){
 state.answers[id]=v??null;
 if(typeof bumpDailyRev==='function')bumpDailyRev();
 if(db[id].repeat||db[id].yr===25&&db['m26_'+(db[id].n-1)]?.repeat){
 const pair='m'+(db[id].yr===26?25:26)+'_'+(db[id].n-1);
 if(has(state.answers,pair))delete state.answers[pair]
 }
}
function examsPage(){
 return pageTitle('الامتحانات','حلّ في الوقت المحدد، وبعد التسليم راجع إجاباتك مع السلايدات.','test')+
 '<div class="examgrid">'+[26,25].map(yr=>'<section class="card pad"><div class="spread">'+pill('ميد د. حسام','test')+'<span class="muted">'+(yr===26?23:20)+' نوفمبر 20'+yr+'</span></div><h2>ميد نوفمبر 20'+yr+'</h2><p>١٦ اختيار من متعدد و٥ صح أو غلط · ٦٠ دقيقة</p><div class="inline">'+b('exam:'+yr,'ابدأ الامتحان','clock','primary')+openFile('mid'+yr+'.pdf','نسخة بالإجابات')+'</div></section>').join('')+'</div>'+
 '<p class="annotation">الترتيب والاختيارات زي الورقة. ضفنا معطيات المسائل لكل سؤال عشان تقدر تحلّه لوحده. النتيجة بعدد الإجابات الصح من ٢١.</p>'+
 '<section class="card pad custom"><h2>'+icon('shuffle')+' امتحان تدريبي للفاينل</h2><p>نموذج من بنك التدريب على تفاصيل المحاضرات. مفيش نسخة مؤكدة من فاينل السنة اللي فاتت لد. حسام.</p><div class="filters">'+
 sel('scope',[['core','المقرر الأساسي (١–٨)'],['second','بعد الميد (٥–٨)'],['first','قبل الميد (١–٤)'],['extra','الإضافي (٩)']],'core','نطاق التدريب')+
 sel('qty',[[21,'١٦ اختيار و٥ صح أو غلط'],[10,'٨ اختيار و٢ صح أو غلط'],[40,'٣٢ اختيار و٨ صح أو غلط']],21,'عدد الأسئلة')+
 sel('mins',[[60,'٦٠ دقيقة'],[15,'١٥ دقيقة'],[30,'٣٠ دقيقة'],[90,'٩٠ دقيقة']],60,'مدة الامتحان')+
 b('exam:mock','ابدأ التدريب','clock','primary')+'</div><p id="scopeNote" role="status"></p></section>'+
 (state.history.length?'<section class="card pad block"><h2>آخر المحاولات</h2>'+state.history.map((r,i)=>b('past:'+i,'<span>'+esc(r.title)+'<small>'+new Date(r.date).toLocaleString('ar-EG')+'</small></span>'+frac(score(r),r.ids.length),'','qrow')).join('')+'</section>':'')+
 '<section class="card pad block"><h2>'+icon('file')+' الملفات الأصلية والسكاشن</h2><div class="filegrid">'+openFile('nov-1.jpg','ميد 2026 · صورة ١')+openFile('nov-2.jpg','ميد 2026 · صورة ٢')+openFile('assignment-1.pdf','واجب RSA')+openFile('assignment-2.pdf','واجب Diffie-Hellman')+openFile('des.pdf','واجب S-DES')+openFile('extra.pdf','نماذج إضافية بالحل')+'</div><details open><summary>المحاضرات كاملة (PDF للقراءة)</summary><div class="filegrid">'+lectures.slice(1).map((txt,i)=>openFile('lec-'+(i+1)+'.pdf','محاضرة '+(i+1)+' · '+txt)).join('')+'</div></details><details><summary>السكاشن العشرة</summary><div class="filegrid">'+['Introduction','Classical Algorithms','RC4','AES','AES Decryption','Cryptographic Keys','3DES','Hash & HMAC','VPN','Wireless Security'].map((txt,i)=>openFile(i===2?'rc4.pdf':'sec-'+(i+1)+'.pdf','سكشن '+(i+1)+' · '+txt)).join('')+'</div></details><details><summary>امتحانات أقدم للتدريب</summary><p>نسبة الورقتين لد. حسام مش مؤكدة.</p><div class="filegrid">'+openFile('bs24.pdf','بني سويف 2023/2024')+openFile('it22.pdf','نموذج IT قديم')+'</div></details></section>';
}
function initExam(mode){
 let ids,minutes=60,title;
 if(mode==='mock'){
  const l=$('#scope').value,n=+$('#qty').value;minutes=+$('#mins').value;
  const source=l==='extra'?extra:core.filter(id=>l==='core'||(l==='first'?db[id].l<=4:db[id].l>=5));
  const tf=n===21?5:n/5,part=k=>mix(source.filter(id=>db[id].opts.length===k))
  ids=[...part(4).slice(0,n-tf),...part(2).slice(0,tf)]
  if(ids.length<n){$('#scopeNote').textContent='المحاضرة الإضافية فيها ٤ أسئلة صح وغلط. اختار نموذج الـ١٠ أسئلة.';return}
  title='تدريب · '+$('#scope').selectedOptions[0].text
 }else{ids=exams[mode].map((_,j)=>'m'+mode+'_'+j);title='ميد نوفمبر 20'+mode}
 state.exam=makeQuiz(ids,'exam',title,{end:Date.now()+60000*minutes});page='sitting';drop();render('top')
}
function tick(){
 if(!state.exam)return;
 const n=Math.ceil((state.exam.end-Date.now())/1000);
 if(n<=0){finishExam(true);return}
 if($('#time'))$('#time').textContent=num(Math.floor(n/60))+':'+num(n%60)
}
function finishExam(expired=false){
 if(!state.exam)return;
 dlg.close();const r=state.exam;
 for(const id of r.ids)record(id,r.marks[id]);
 r.expired=expired;r.date=Date.now();state.history.unshift(r);state.history=state.history.slice(0,10);
 state.exam=null;review=r;page='result';persist();render('top')
}
function examBoard(r,sit){
 const miss=r.ids.length-Object.keys(r.marks).length;
 return '<div class="columns board"><aside class="card pad"><div class="spread">'+(sit?'<strong class="timer">'+icon('clock')+' <bdi dir="ltr" id="time"></bdi></strong><span>باقي '+miss+' سؤال</span>':'<strong>النتيجة</strong>'+frac(score(r),r.ids.length))+'</div><div class="map">'+r.ids.map((id,i)=>{
 const flagged=r.flags.includes(i),chosen=has(r.marks,id);
 return b('jump:'+i,(i+1)+(flagged?'•':''),'','box '+(sit?chosen?'marked':'':r.marks[id]===db[id].a?'correct':'error')+(i===r.at?' here':''),'aria-label="السؤال '+(i+1)+(flagged?' معلّم':'')+(chosen?' مجاب':'')+'"')
 }).join('')+'</div>'+(sit?'<p class="muted">النقطة بتوضح الأسئلة المعلّمة للمراجعة. الوقت بيستمر لو قفلت الصفحة.</p>'+b('submit','تسليم الامتحان','check','primary wide'):b('history','رجوع للنتيجة','bars','outline wide'))+'</aside><article class="card" id="focus">'+play(r,sit?'sit':'review')+'</article></div>'
}
function modal(title,html,cl=''){
 dlg.className=cl;dlg.innerHTML='<div class="spread dialoghead"><h2>'+title+'</h2>'+small('close','إغلاق','close')+'</div>'+html;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function showSlide(l,s){
 slideL=l;slideS=s;
 const src='slides/'+l+'-'+num(s)+'.jpg';
 const pdf='papers/lec-'+l+'.pdf';
 modal('محاضرة '+l+' · '+lectures[l],
 '<div class="viewer"><img id="slideImg" src="'+src+'" alt="سلايد '+s+' من المحاضرة '+l+'" onerror="this.style.display=\'none\';document.getElementById(\'slideFallback\').hidden=false;"><div id="slideFallback" class="slide-fallback" hidden><p>تعذّر تحميل صورة السلايد — افتح ملف الـ PDF الكامل بالأسفل.</p><a class="primary" href="'+pdf+'" target="_blank" rel="noopener">'+icon('file',18)+'افتح PDF المحاضرة</a></div></div><div class="spread controls">'+b('slide:'+l+':'+(s-1),'السابق','','outline',s===1?'disabled':'')+
 sel('slideNo',Array.from({length:sizes[l]},(_,i)=>[i+1,'سلايد '+(i+1)+' من '+sizes[l]]),s,'رقم السلايد')+
 '<a class="outline" href="'+pdf+'" target="_blank" rel="noopener" title="افتح PDF المحاضرة كاملاً">'+icon('file',17)+' PDF</a>'+
 '<a class="square" href="'+src+'" target="_blank" rel="noopener" title="افتح الصورة بحجمها الكامل" aria-label="افتح الصورة بحجمها الكامل">'+icon('zoom')+'</a>'+b('slide:'+l+':'+(s+1),'التالي','','primary',s===sizes[l]?'disabled':'')+'</div>','slide');
 if(typeof applyPageLanguage==='function')applyPageLanguage(state.lang||'ar');
 $('#slideNo').focus({preventScroll:true})
}
function searchFor(word){
 const strip=h=>(h||'').replace(/<[^>]+>/g,' ');
 const ts=topics.filter(t=>matches([t.title,t.ar,t.intro,t.trap,t.example,typeof DEEP_NOTES!=='undefined'?strip(DEEP_NOTES[t.i]):'',...t.facts.flat()],word));
 const pool=(typeof NS_STATS!=='undefined'&&NS_STATS.uniqueIds.length)?NS_STATS.uniqueIds:[...core,...extra,...allMid];
 const ids=word.trim()?pool.filter(id=>{const q=db[id];return q&&matches([q.stem,q.ans||'',q.ar||'',...(q.opts||[])],word)}).slice(0,40):[];
 return ts.map(lessonRow).join('')+ids.map(id=>db[id].type==='scientific_term'
  ? b('compMode:study','<span><small>مصطلح علمي · م'+db[id].l+' · س'+(db[id].slideLabel||db[id].s)+'</small><bdi dir="ltr">'+esc(db[id].definition)+' — <b>'+esc(db[id].answer)+'</b></bdi></span>'+icon('book',17),'','qrow')
  : db[id].type==='complete'
  ? b('compMode:traditional','<span><small>أكمل · م'+db[id].l+' · س'+(db[id].slideLabel||db[id].s)+'</small><bdi dir="ltr">'+esc(db[id].stem)+'</bdi></span>'+icon('pen',17),'','qrow')
  : qRow(id,'solo')).join('')||'<p class="empty">مفيش نتيجة بالاسم ده.</p>'
}
function stats(){
 const st=(typeof getMasteryStats==='function')?getMasteryStats():null;
 if(!st){
  modal('تقدّمي','<p>حلّ كل أسئلة الدرس عشان يتعلّم كمكتمل. تقدّمك محفوظ على المتصفح ده.</p><div class="numbers"><div><b>'+mainLessons.filter(done).length+'</b>درس مكتمل</div><div><b>'+core.filter(answered).length+'</b>سؤال أساسي</div><div><b>'+core.filter(correct).length+'</b>إجابة صح</div></div>'+lectures.slice(1).map((name,i)=>{const a=[...core,...extra].filter(id=>db[id].l===i+1),ct=a.filter(answered).length;return '<div class="stat"><div class="spread">'+name+frac(ct,a.length)+'</div>'+bar(ct,a.length)+'</div>'}).join(''));
  return;
 }
 modal('تقدّمي الشامل','<p>إحصائيات حقيقية من قاعدة الأسئلة الموحّدة بلا تكرار (محفوظة على متصفحك).</p><div class="numbers"><div><b>'+st.uniqueTotal+'</b>سؤال فريد</div><div><b>'+st.termStats.memorized+'/'+st.termStats.total+'</b>مصطلحات</div><div><b>'+st.acc+'%</b>الدقة</div><div><b>'+st.compMastered+'/'+st.compTotal+'</b>أكمل</div></div>'+
 lectures.slice(1).map((name,i)=>{const s=st.lecStat[i+1];return '<div class="stat"><div class="spread">م'+(i+1)+' · '+name+(i>=4?' ⭐':'')+frac(s.att,s.total)+'</div>'+bar(s.att,s.total)+'</div>'}).join(''))
}
function labsPage(){
 const openMap=state._labOpen||{};
 const drafts=state._labDrafts||{};
 return pageTitle('معمل المسائل (RSA & Diffie-Hellman)','حاسبة خطوة بخطوة + كل تمارين واجبات د. حسام ونماذج extra.pdf مع مصحح أرقام تلقائي!','target')+
 '<section class="card calc-panel"><div class="lab-head"><h2>'+icon('lamp')+' حاسبة RSA التفاعلية (خطوة بخطوة)</h2><span class="src-badge">RSA Calc</span></div>'+
 '<div class="calc-grid"><label>p<input id="rc-p" type="number" value="11"></label><label>q<input id="rc-q" type="number" value="3"></label><label>e<input id="rc-e" type="number" value="3"></label><label>M<input id="rc-m" type="number" value="14"></label></div>'+
 b('calcRsa','احسب ووضّح الخطوات','check','primary')+'<div id="rc-out" class="lab-out" hidden></div></section>'+
 '<section class="card calc-panel"><div class="lab-head"><h2>'+icon('lamp')+' حاسبة Diffie-Hellman التفاعلية</h2><span class="src-badge">DH Calc</span></div>'+
 '<div class="calc-grid"><label>p (prime)<input id="dh-p" type="number" value="7"></label><label>g (root)<input id="dh-g" type="number" value="3"></label><label>a (secret A)<input id="dh-a" type="number" value="2"></label><label>b (secret B)<input id="dh-b" type="number" value="5"></label></div>'+
 b('calcDh','احسب ووضّح الخطوات','check','primary')+'<div id="dh-out" class="lab-out" hidden></div></section>'+
 '<div class="lab-list">'+LAB_PROBLEMS.map(p=>{
  const isOpen=!!openMap[p.id], d=drafts[p.id]||{};
  return '<article class="card pad"><div class="lab-head"><span class="src-badge '+(p.src.includes('extra')?'is-extra':'')+'">'+esc(p.src)+'</span><span class="muted">'+esc(p.kind.toUpperCase())+'</span></div>'+
  '<h3 dir="ltr" style="text-align:left;margin-bottom:6px">'+esc(p.title)+'</h3><p dir="ltr" style="text-align:left;color:var(--muted)">'+esc(p.prompt)+'</p>'+
  '<div class="calc-grid">'+p.fields.map(f=>'<label>'+esc(f.label)+'<input type="number" data-lab-in="'+p.id+':'+f.id+'" value="'+esc(d[f.id]??'')+'" placeholder="?"></label>').join('')+'</div>'+
  '<div class="inline">'+b('checkLab:'+p.id,'تحقق من أرقامي ✓','check','primary')+b('toggleLab:'+p.id,isOpen?'إخفاء الحل':'اعرض خطوات الحل','book','outline')+'</div>'+
  (isOpen?'<div class="lab-out">'+esc(p.steps)+'</div>':'')+'</article>';
 }).join('')+'</div>';
}
function tricksPage(){
 return pageTitle('تريكات د. حسام والمقارنات السريعة','أهم الجداول والفروق المتكررة في الامتحانات عشان تراجع المنهج في 10 دقايق.','lamp')+
 '<div class="tricks-grid">'+NETSEC_TRICKS.map(t=>'<article class="card pad trick-card"><span class="src-badge">'+esc(t.badge)+'</span><h3 style="margin:8px 0 6px">'+esc(t.title)+'</h3>'+t.html+'</article>').join('')+'</div>';
}
function render(pos){
 document.documentElement.dataset.theme=state.theme;
 head();let content;
 if(page==='learn')content=learning();
 else if(page==='finals'&&typeof finalsPage==='function')content=finalsPage();
 else if(page==='finalSit'&&typeof finalSittingView==='function')content=finalSittingView();
 else if(page==='finalResult'&&typeof finalResultView==='function')content=finalResultView();
 else if(page==='comp'&&typeof completionPage==='function')content=completionPage();
 else if(page==='rev'&&typeof revisionPage==='function')content=revisionPage();
 else if(page==='sitting')content=examBoard(state.exam,true);
 else if(page==='review')content=examBoard(review,false);
 else if(page==='result')content='<article class="card single">'+summary(review,true)+'</article>';
 else if(quiz&&quiz.owner===page)content='<article class="card single" id="focus">'+play(quiz)+'</article>';
 else if(page==='bank')content=bank();
 else if(page==='exam')content=examsPage();
 else if(page==='labs')content=labsPage();
 else if(page==='tricks')content=tricksPage();
 else content=collection(page==='saved');
 main.innerHTML=content;tick();
 if(typeof applyPageLanguage==='function')applyPageLanguage(state.lang||'ar');
 if(state._showTrans&&state.lang!=='en'&&page!=='sitting'){
  const activeRun=page==='review'?review:quiz;
  if(activeRun&&activeRun.ids&&activeRun.ids[activeRun.at]){const q=db[activeRun.ids[activeRun.at]];if(q)hydrateTrans(q)}
 }
 if(pos==='top')window.scrollTo(0,0);
 if(page==='sitting'&&window.innerWidth<=800&&$('.map .here')){const box=$('.map .here'),grid=$('.map');grid.scrollLeft=box.offsetLeft-grid.offsetLeft-grid.clientWidth/2+box.clientWidth/2}
 if(pos==='focus'){const f=$('#focus');if(f&&page==='sitting'&&window.innerWidth<=800){window.scrollTo(0,0);return}if(f){const y=f.getBoundingClientRect().top;if(y<0||y>180||window.innerWidth<801)f.scrollIntoView({block:'start'})}}
}
function handle(cmd,el){
 if(typeof handleEnhanced==='function'&&handleEnhanced(cmd))return;
 const [a,v,z]=cmd.split(':'),i=+v;
 const sit=page==='sitting',rev=page==='review',r=sit?state.exam:rev?review:quiz;
 if(sit&&Date.now()>=state.exam.end){finishExam(true);return}
 if(a==='close')return dlg.close();
 if(a==='noop')return;
 if(a==='theme'){state.theme=state.theme==='dark'?'light':'dark';persist();document.documentElement.dataset.theme=state.theme;head();if(typeof applyPageLanguage==='function')applyPageLanguage(state.lang||'ar');return}
 if(a==='switchLang'){state.lang=state.lang==='en'?'ar':'en';if(state.lang==='en')state._showTrans=false;persist();toast(state.lang==='en'?'Switched to English (LTR) 🌐':'تم التحويل إلى العربية (RTL) 🌐');render();return}
 if(a==='toggleTrans'){state._showTrans=!state._showTrans;persist();toast(state._showTrans?'تم تفعيل الترجمة العربية 🌐':'تم إخفاء الترجمة');render();return}
 if(a==='search'){modal('بحث في مِران','<input type="search" id="search" autocomplete="off" placeholder="اسم درس، مصطلح أو سؤال" aria-label="اسم درس أو كلمة"><div id="matches">'+searchFor('')+'</div>');if(typeof applyPageLanguage==='function')applyPageLanguage(state.lang||'ar');$('#search').focus();return}
 if(a==='stats'){stats();if(typeof applyPageLanguage==='function')applyPageLanguage(state.lang||'ar');return}
 if(a==='explain'){
  const t=topics[i];
  return modal(esc(t.title),'<h3>'+esc(t.ar)+'</h3><p>'+esc(t.intro)+'</p><div class="facts">'+t.facts.map(([s,e,ar])=>'<section><div class="spread"><h3 dir="ltr">'+esc(e)+'</h3>'+ref(t.lec,s)+'</div><p>'+esc(ar)+'</p></section>').join('')+'</div><div class="note trap">'+esc(t.trap)+'</div>')
 }
 if(a==='slide')return showSlide(i,+z);
 if(a==='save'){
  const on=state.saved.includes(v);
  if(on)state.saved=state.saved.filter(x=>x!==v);else state.saved.unshift(v);
  persist();el.outerHTML=badge(v);toast(on?'اتشال من المحفوظات':'اتحفظ للمراجعة');return
 }
 if(a==='cia'){
  const item=$('#scenario'),was=el.getAttribute('aria-expanded')==='true';
  document.querySelectorAll('.cia').forEach(x=>x.setAttribute('aria-expanded','false'));
  el.setAttribute('aria-expanded',String(!was));item.hidden=was;item.textContent=cia[i][4];return
 }
 dlg.close();
 if(a==='nav'){page=v;railOpen=false;drop();render('top');return}
 if(a==='calcRsa'){
  const pv=$('#rc-p').value.trim(),qv=$('#rc-q').value.trim(),ev=$('#rc-e').value.trim(),mv=$('#rc-m').value.trim(),out=$('#rc-out');
  const p=+pv,q=+qv,e=+ev,m=+mv;
  out.hidden=false;
  const isPrime=x=>{if(!Number.isInteger(x)||x<2)return false;for(let i=2;i*i<=x;i++)if(x%i===0)return false;return true};
  if(!isPrime(p)||!isPrime(q)||p===q){out.textContent='Error: p and q must be two DISTINCT prime numbers (e.g., p=11, q=3).';return}
  if(!Number.isInteger(e)||e<2){out.textContent='Error: e must be an integer ≥ 2.';return}
  if(!Number.isInteger(m)||m<0){out.textContent='Error: M must be a non-negative integer.';return}
  const n=BigInt(p)*BigInt(q),phi=BigInt(p-1)*BigInt(q-1),d=nsModInv(e,phi);
  if(!d){out.textContent=`Error: gcd(e=${e}, φ(n)=${phi}) ≠ 1! Choose a coprime e.`;return}
  const enc=nsModPow(m,e,n),dec=nsModPow(enc.result,d,n);
  out.textContent=`n = ${p} × ${q} = ${n}\nφ(n) = (${p}-1)(${q}-1) = ${phi}\nd = ${e}⁻¹ mod ${phi} = ${d}   (Check: ${BigInt(e)*d%phi})\n\nEncryption: C = ${m}^${e} mod ${n} = ${enc.result}\n${enc.steps.join('\n')}\n\nDecryption: M = ${enc.result}^${d} mod ${n} = ${dec.result}`;
  return;
 }
 if(a==='calcDh'){
  const p=+$('#dh-p').value,g=+$('#dh-g').value,aa=+$('#dh-a').value,bb=+$('#dh-b').value,out=$('#dh-out');
  out.hidden=false;
  if(!Number.isInteger(p)||p<3||!Number.isInteger(g)||g<2||!Number.isInteger(aa)||aa<1||!Number.isInteger(bb)||bb<1){
   out.textContent='Error: Enter valid positive integers (p ≥ 3, g ≥ 2, a ≥ 1, b ≥ 1).';return;
  }
  const A=nsModPow(g,aa,p),B=nsModPow(g,bb,p),K1=nsModPow(B.result,aa,p),K2=nsModPow(A.result,bb,p);
  out.textContent=`A = ${g}^${aa} mod ${p} = ${A.result}\nB = ${g}^${bb} mod ${p} = ${B.result}\nK (from Alice) = ${B.result}^${aa} mod ${p} = ${K1.result}\nK (from Bob)   = ${A.result}^${bb} mod ${p} = ${K2.result}\nMatch: ${K1.result===K2.result?'YES ✓':'NO ✕'}`;
  return;
 }
 if(a==='toggleLab'){
  state._labOpen=state._labOpen||{};state._labOpen[v]=!state._labOpen[v];persist();render();return;
 }
 if(a==='checkLab'){
  const prob=LAB_PROBLEMS.find(x=>x.id===v);if(!prob)return;
  let ok=0;
  prob.fields.forEach(f=>{
   const inp=document.querySelector(`[data-lab-in="${v}:${f.id}"]`);if(!inp)return;
   const good=inp.value.trim()!==''&&Number(inp.value)===f.ans;
   inp.classList.toggle('ok',good);inp.classList.toggle('bad',!good);
   if(good)ok++;
  });
  toast(`النتيجة: ${ok} من ${prob.fields.length} أرقام صح!`);return;
 }
 if(a==='topic')return gotoTopic(i);
 if(a==='rail'){railOpen=!railOpen;$('.rail').classList.toggle('open',railOpen);return}
 if(a==='expand'){
  const y=el.getBoundingClientRect().top;expanded=expanded===i?0:i;$('.rail').outerHTML=rail();
  const next=$('[data-go="'+cmd+'"]');if(next.getBoundingClientRect().top<0)next.scrollIntoView({block:'start'});else if(y<0)window.scrollBy(0,-y);return
 }
 if(a==='read'||a==='leave'){drop();render('focus');return}
 if(a==='solve'){
  const t=topics[state.ti];if(quiz&&quiz.owner==='learn'&&!quiz.finished)return;
  return start(t.ids,'learn',t.title,{topic:t.i})
 }
 if(a==='lines')return start(mix(literal),'bank','كمّل السلايد');
 if(a==='more'){bankMax+=20;$('#banklist').innerHTML=bankList();if(typeof applyPageLanguage==='function')applyPageLanguage(state.lang||'ar');return}
 if(a==='random'||a==='train'){return start(a==='random'?mix(inBank()).slice(0,10):inBank(),'bank','بنك الأسئلة')}
 if(a==='solo'){
  const owner=['wrong','saved','bank'].includes(page)?page:'bank';
  return start([v],owner,db[v].yr?'تدريب من الميد':'تدريب على سؤال')
 }
 if(a==='group')return start(page==='wrong'?wrong():state.saved.filter(x=>db[x]),page,page==='wrong'?'مراجعة الأخطاء':'المحفوظات')
 if(a==='exam')return initExam(v);
 if(a==='past'){review=state.history[i];page='result';render('top');return}
 if(a==='history'){page='result';render('top');return}
 if(a==='revId'||a==='review'){review.at=a==='review'?i:review.ids.indexOf(v);page='review';render('top');return}
 if(a==='missExam')return start(review.ids.filter(id=>review.marks[id]!==db[id].a),'wrong','تصحيح الامتحان');
 if(!r)return;
 const id=r.ids[r.at];
 if(a==='answer'&&!rev&&(sit||!has(r.marks,id))){
  r.marks[id]=i;
  if(!sit)record(id,i);
  persist();render();
  if(!sit){const f=$('.feedback');if(f&&f.getBoundingClientRect().bottom>innerHeight)f.scrollIntoView({block:'nearest',behavior:'smooth'})}
  return
 }
 if(a==='submit'&&sit){
  const missing=r.ids.length-Object.keys(r.marks).length;
  return modal('تسليم الامتحان؟','<p>'+(missing?'لسه فيه '+missing+' سؤال من غير إجابة. هيتحسبوا غلط لو سلّمت دلوقتي.':'جاوبت على كل الأسئلة. بعد التسليم هتظهر النتيجة والشرح.')+'</p><div class="actions">'+b('close','راجع إجاباتك','','outline')+b('confirm','سلّم واعرض النتيجة','check','primary')+'</div>')
 }
 if(a==='confirm'&&sit)return finishExam();
 if(a==='clear'&&sit)delete r.marks[id];
 if(a==='flag'&&sit){if(r.flags.includes(r.at))r.flags=r.flags.filter(k=>k!==r.at);else r.flags.push(r.at)}
 if(a==='jump')r.at=i;
 if(a==='prev'||a==='next')r.at=Math.max(0,Math.min(r.ids.length-1,r.at+(a==='prev'?-1:1)));
 if(a==='result')r.finished=true;
 if(a==='retry'||a==='miss')return start(a==='retry'?r.ids:r.ids.filter(id=>r.marks[id]!==db[id].a),r.owner,r.title,{topic:r.topic})
 persist();render(['clear','flag'].includes(a)?'':'focus')
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-go]');if(el&&!el.disabled)handle(el.dataset.go,el)})
document.addEventListener('input',e=>{
 const el=e.target;if(el.id==='search'){$('#matches').innerHTML=searchFor(el.value);if(typeof applyPageLanguage==='function')applyPageLanguage(state.lang||'ar');}
 if(el.id==='bankWord'){bankWord=el.value;bankMax=12;$('#banklist').innerHTML=bankList();if(typeof applyPageLanguage==='function')applyPageLanguage(state.lang||'ar');}
 if(el.dataset&&el.dataset.labIn){
  const [pid,fid]=el.dataset.labIn.split(':');
  state._labDrafts=state._labDrafts||{};state._labDrafts[pid]=state._labDrafts[pid]||{};
  state._labDrafts[pid][fid]=el.value;el.classList.remove('ok','bad');persist();
 }
})
document.addEventListener('change',e=>{
 const {id,value}=e.target;
 if(id==='bankL'||id==='bankType'||id==='bankPrio'){
  if(id==='bankL')bankL=value;else if(id==='bankType')bankType=value;else bankPrio=value;
  bankMax=12;$('#banklist').innerHTML=bankList();if(typeof applyPageLanguage==='function')applyPageLanguage(state.lang||'ar');
 }
 if(id==='scope'){
  const x=value==='extra';for(const o of $('#qty').options)o.disabled=x&&o.value!=='10';
  if(x)$('#qty').value='10';$('#scopeNote').textContent=x?'نموذج المحاضرة الإضافية متاح في ١٠ أسئلة.':''
 }
 if(id==='slideNo')showSlide(slideL,+value)
})
document.addEventListener('keydown',e=>{
 if(dlg.open||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 if(e.key==='/'&&page!=='sitting'){e.preventDefault();handle('search')}
 if(/^[1-4]$/.test(e.key))document.querySelectorAll('.option')[+e.key-1]?.click()
})
dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}})
if(quiz&&!state.exam&&!state.finalExam)page=quiz.owner;
setInterval(tick,1000);
if(typeof initUnifiedBank==='function'){initUnifiedBank();render();}

