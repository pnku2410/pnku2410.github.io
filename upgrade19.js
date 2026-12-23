/* EduRaya V19 — local workspace enhancements. No analytics or remote data storage. */
(()=>{
const cats={all:'All tools',teacher:'Teacher tools',documents:'PDF & printing',study:'Student practice',creative:'Creative tools'};
const groups={printMaster18:'documents',edNotice:'teacher',studio:'teacher',reportCards18:'teacher',birthdayStudio:'creative',pdf13:'documents',edWriting:'teacher',letter13:'teacher',v10Activity:'teacher',home:'study',bg13:'creative'};
let group='all';
const original=dashboard;
dashboard=function(){
 original();const home=document.getElementById('desk16');if(!home)return;
 const hero=home.querySelector('.hero16'),copy=hero.querySelector('.copy16'),bar=hero.querySelector('.bar16');
 copy.querySelector('.ey16').textContent='EDURAYA • FREE SCHOOL WORKSPACE';
 copy.querySelector('h1').innerHTML='Teach smarter.<br><em>Create with ease.</em>';
 copy.querySelector('h1').insertAdjacentHTML('afterend','<p class="intro19">Question papers, report cards, notices and PDF tools in one place.</p>');
 const old=bar.querySelector('button'),form=document.createElement('form');form.className='search19';form.setAttribute('role','search');form.innerHTML='<label class="sr19" for="quickSearch19">Search EduRaya tools</label>'+g16('search')+'<input id="quickSearch19" type="search" autocomplete="off" placeholder="Search in Hindi, English or Hinglish…" aria-controls="quickHits19"><button type="submit">Search</button>';
 old.replaceWith(form);let suggestions=document.createElement('div');suggestions.id='quickHits19';suggestions.className='hits19';suggestions.hidden=true;form.after(suggestions);const inp=form.querySelector('input');
 function render(){let q=inp.value.trim();suggestions.replaceChildren();if(!q){suggestions.hidden=true;return}const matches=matches13(q).slice(0,6);for(const i of matches){let b=document.createElement('button');b.type='button';b.textContent=items13[i][0];b.onclick=()=>jump13(i);suggestions.append(b)}if(!matches.length){let p=document.createElement('p');p.textContent='No exact matches. Try a shorter search.';suggestions.append(p)}suggestions.hidden=false}
 inp.addEventListener('input',render);inp.addEventListener('keydown',e=>{if(e.key==='Escape'){suggestions.hidden=true;inp.blur()}if(e.key==='ArrowDown'&&suggestions.querySelector('button')){e.preventDefault();suggestions.querySelector('button').focus()}});
 form.addEventListener('submit',e=>{e.preventDefault();lookup13(inp.value.trim())});
 const head=home.querySelector('.head16'),grid=home.querySelector('.grid16'),filters=document.createElement('div');filters.className='filter19';filters.setAttribute('aria-label','Tool categories');
 function select(k){group=k;filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===k)));[...grid.children].forEach((el,i)=>{el.hidden=k!=='all'&&groups[cards16[i]?.[0]]!==k})}
 for(let [k,v] of Object.entries(cats)){let b=document.createElement('button');b.type='button';b.dataset.category=k;b.textContent=v;b.onclick=()=>select(k);filters.append(b)}head.after(filters);select(group);
 const shortcuts=document.createElement('section');shortcuts.className='start19';shortcuts.innerHTML='<div><h2>Start a task</h2><p>Go straight to your most common school work.</p></div><div class="quick19"></div>';
 const quick=[['Write a parent notice','edNotice'],['Generate question paper','studio'],['Create report cards','reportCards18'],['Arrange a PDF','printMaster18']];
 quick.forEach(([label,key])=>{let b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>jump13(by16(key));shortcuts.querySelector('.quick19').append(b)});
 home.querySelector('.aiStrip18').before(shortcuts);
 const links=home.querySelector('.links16');if(links)links.insertAdjacentHTML('beforeend','<a href="report-card-maker.html">Bulk report card guide</a><a href="print-master.html">Booklet and duplex guide</a>');
};
const oldPrivacy=edPrivacy;
edPrivacy=function(){oldPrivacy();let list=app.querySelector('ul');if(list)list.insertAdjacentHTML('beforeend','<li>Report cards remain in memory while this tab is open; the same report-card session resumes when you return to that tool. Use New marksheet or clear this session to remove it. No student records are saved to local storage by the report-card tool.</li>')};
document.addEventListener('click',e=>{const box=document.getElementById('quickHits19');if(box&&!e.target.closest('.search19,.hits19'))box.hidden=true});
const dest=new URLSearchParams(location.search).get('tool');
if(dest==='print')printMaster18();else if(dest==='report')reportCards18();else if(!['ptm','paper','class8','birthday'].includes(dest))dashboard();
})();

/* V22 - task-first UX. Preserve original tool implementations. */
(()=>{
const $=id=>document.getElementById(id),button=(label,fn,cls='')=>{let b=document.createElement('button');b.type='button';b.textContent=label;b.className=cls;b.onclick=fn;return b},make=(tag,cls,txt)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
function heading(el,label){let h=make('h2','er22-section',label);el.before(h);return h}
function detailsBlock(summary,nodes){let first=nodes.find(Boolean);if(!first)return;let fold=make('details','er22-fold');fold.append(make('summary','',summary));first.before(fold);nodes.filter(Boolean).forEach(n=>fold.append(n));return fold}
const oldDash=dashboard;dashboard=function(){oldDash();let home=$('desk16');if(!home)return;let tasks=home.querySelector('.start19'),hero=home.querySelector('.hero16');if(tasks&&hero)hero.after(tasks);let copy=home.querySelector('.copy16');if(copy){copy.querySelector('h1').innerHTML='Your school<br><em>work, simplified.</em>';let intro=copy.querySelector('.intro19');if(intro)intro.textContent='Choose a task, enter details, download or print.'}let shortcuts=tasks?.querySelector('.quick19');if(shortcuts){let actions=[['Report cards','reportCards18','Marks → A4 cards'],['Notice / WhatsApp','edNotice','Write & print slips'],['Question paper','studio','Type, upload or use AI'],['Print Master','printMaster18','Booklet & repeated pages']];shortcuts.replaceChildren();actions.forEach(([title,key,sub],i)=>{let b=button('',()=>jump13(by16(key)));let strong=make('strong','',title),small=make('small','',sub);b.append(strong,small);if(i===0)b.classList.add('er22-first');shortcuts.append(b)})}if(tasks){let h=tasks.querySelector('h2');if(h)h.textContent='What do you need to do?';let desc=tasks.querySelector('p');if(desc)desc.remove()}};
const oldNotice=edNotice;edNotice=function(){oldNotice();let form=app.querySelector('.edForm'),message=$('edText'),out=$('edOutput');if(!form||!message||!out)return;form.classList.add('er22-noticeform');out.classList.add('er22-noticepreview');let bar=make('div','er22-counter'),update=()=>{bar.textContent=message.value.trim().split(/\s+/).filter(Boolean).length+' words · '+message.value.length+' characters'};message.closest('label').after(bar);message.addEventListener('input',update);update();let grid=form.querySelector('.v9formgrid');if(grid){let field=$('edSize')?.closest('label');if(field){let f=detailsBlock('Font size (optional)',[field]);f.classList.add('span2')}}let templates=form.querySelector('select[onchange*="v9NoticeTemplate"]');if(templates){for(let [v,t] of [['holiday-hi','Holiday / अवकाश (Hindi)'],['ptm-hi','PTM / अभिभावक बैठक (Hindi)'],['exam-hi','Exam / परीक्षा (Hindi)']]){let o=make('option','',t);o.value=v;templates.append(o)}}let h=make('h2','er22-previewtitle','A4 preview');out.before(h);requestAnimationFrame(()=>{zoomSheet12()})};
const oldNoticeTemplate=v9NoticeTemplate;v9NoticeTemplate=function(type){let h={ 'holiday-hi':['अवकाश सूचना','प्रिय अभिभावकों,\nविद्यालय [दिनांक] को [कारण] के चलते बंद रहेगा। नियमित कक्षाएँ [दिनांक] से पुनः शुरू होंगी।\nधन्यवाद।'],'ptm-hi':['अभिभावक-शिक्षक बैठक','प्रिय अभिभावकों,\nविद्यालय में [दिनांक] को [समय] से [समय] तक अभिभावक-शिक्षक बैठक आयोजित की जाएगी। कृपया उपस्थित रहें।\nधन्यवाद।'],'exam-hi':['परीक्षा सूचना','प्रिय अभिभावकों,\nपरीक्षाएँ [दिनांक] से प्रारंभ होंगी। कृपया आवश्यक सामग्री और तैयारी सुनिश्चित करें।\nधन्यवाद।']}[type];if(!h)return oldNoticeTemplate(type);if($('edText').value.trim()&&!confirm('Replace the current notice?'))return;$('edTitle').value=h[0];$('edText').value=h[1];$('edText').dispatchEvent(new Event('input',{bubbles:true}));edNoticePreview()};
let autoCount=true;function countQuestions(){let qs=$('studioQs'),n=$('stCount');if(!qs||!n)return;let count=new Set(qs.value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)).size;if(autoCount)n.value=Math.max(1,count);let el=$('paperCount22');if(el)el.textContent=count+' unique questions · '+(Math.max(1,+n.value||1)*Math.max(1,+$('stMarks').value||1))+' total marks'}
const oldPick=pickQuestions;pickQuestions=function(){oldPick();countQuestions()};
const oldStudio=studio;studio=function(){oldStudio();let area=$('manual16'),qs=$('studioQs');if(!area||!qs)return;autoCount=true;let upload=$('srcfile'),raw=$('rawStudio'),extract=$('extractStatus'),first=$('firstpg'),last=$('lastpg'),ocr=$('ocrLang'),detect=area.querySelector('button[onclick*="pickQuestions"]'),extractBtn=area.querySelector('button[onclick*="extractStudio"]');let uploadNodes=[upload,ocr?.closest('label'),first?.closest('p'),extractBtn,extract,raw?.closest('label'),detect].filter(Boolean);if(uploadNodes.length)detailsBlock('Optional: import questions from PDF or photo',uploadNodes);let title=area.querySelector('h2');if(title)title.textContent='1. Write or paste questions';qs.rows=7;qs.placeholder='Enter one question per line, e.g.\nSolve 2x + 5 = 15.\nFind the area of a rectangle…';let count=make('div','er22-counter');count.id='paperCount22';qs.after(count);let label=make('label','er22-inline');let cb=make('input');cb.type='checkbox';cb.checked=true;cb.onchange=()=>{autoCount=cb.checked;countQuestions()};label.append(cb,document.createTextNode('Use all questions automatically'));count.after(label);$('stCount').addEventListener('input',()=>{autoCount=false;cb.checked=false;countQuestions()});$('stMarks').addEventListener('input',countQuestions);qs.addEventListener('input',countQuestions);countQuestions();let b=area.querySelector('button[onclick="studioPreview()"]');if(b){b.classList.add('primary');b.textContent='Preview paper';let old=b.onclick;b.onclick=()=>{countQuestions();if(studioPreview())$('paperout').scrollIntoView({block:'nearest'})}}let oldP=$('paperout');if(oldP&&!oldP.innerHTML.trim())oldP.innerHTML='<p class="muted">Your question paper preview will appear here.</p>';};
const oldWriting=edWriting;edWriting=function(){oldWriting();let src=$('text12');if(!src)return;let label=src.closest('label'),bar=make('div','row12 er22-writingbar');bar.append(button('Try an example',()=>{if(src.value.trim()&&!confirm('Replace the existing text?'))return;src.value='Dear parants, school will be remain close tommorow.';src.dispatchEvent(new Event('input',{bubbles:true}));checker12('text12')}),button('Clear text',()=>{if(src.value.trim()&&!confirm('Clear this text?'))return;src.value='';src.dispatchEvent(new Event('input',{bubbles:true}));src.focus()}));label.after(bar);let count=make('small','er22-counter'),update=()=>count.textContent=src.value.trim().split(/\s+/).filter(Boolean).length+' words';bar.after(count);src.addEventListener('input',update);update()};
const oldPdf=pdf13;pdf13=function(i=0){oldPdf(i);let input=$('filesP'),build=$('buildP');if(!input||!build)return;let label=input.closest('label');label.classList.add('er22-drop');let hint=make('small','', 'Choose or drop your file here.');label.append(hint);let names=$('namesP'),status=$('statusP');let sync=()=>{let files=[...input.files];build.disabled=!files.length;names.textContent=files.length?files.map(f=>f.name+' ('+Math.max(1,Math.round(f.size/1024))+' KB)').join(' · '):'No file selected';if(!files.length)status.textContent='Choose the file to begin.'};input.addEventListener('change',sync);label.addEventListener('dragover',e=>{e.preventDefault();label.classList.add('er22-drag')});label.addEventListener('dragleave',()=>label.classList.remove('er22-drag'));label.addEventListener('drop',e=>{e.preventDefault();label.classList.remove('er22-drag');let files=[...e.dataTransfer.files];if(!input.multiple&&files.length>1){status.textContent='Choose one file for this task.';return}let dt=new DataTransfer();files.forEach(f=>dt.items.add(f));input.files=dt.files;input.dispatchEvent(new Event('change',{bubbles:true}))});sync();build.textContent='Create output';let out=$('viewP');if(out&&!out.querySelector('.er22-previewtitle'))out.insertAdjacentHTML('afterbegin','<h3 class="er22-previewtitle">Output preview</h3>')};
const oldBirthday22=birthdayStudio;birthdayStudio=function(){oldBirthday22();let frame=$('form12'),wish=$('wish12'),photo=frame?.querySelector('input[type=file][multiple]');if(!frame||!wish)return;let rail=$('rail12');if(rail){rail.classList.add('er22-theme-rail');let note=make('p','er22-counter','Choose a template, add a photo and name, then preview or create video.');rail.before(note)}let extra=['font12','align12','fx12','vol13','audio12','music12'].map(id=>$(id)?.closest('label')).filter(Boolean);if(extra.length)detailsBlock('Advanced styling & music',extra);let buttonCreate=$('rec12');if(buttonCreate)buttonCreate.textContent='Create birthday video';if(photo){photo.closest('label').classList.add('er22-drop');photo.closest('label').append(make('small','','Optional — you can make a text-only greeting.'))}};
const oldLetter22=letter13;letter13=function(...args){oldLetter22(...args);let p=$('paperL'),form=$('formL');if(!p||!form)return;let title=make('p','er22-counter','Choose a template, fill the details, and preview the letter.');form.prepend(title);let b=form.querySelector('button[onclick="window.print()"]');if(b)b.textContent='Print / Save PDF';};
const oldHub22=schoolHub;schoolHub=function(){oldHub22();let grid=app.querySelector('.v9grid'),title=app.querySelector('h1');if(!grid||!title)return;let strip=make('section','er22-hub'),h=make('h2','','Most used tools');strip.append(h);let list=make('div','er22-hubgrid');for(let [label,key] of [['Report cards','reportCards18'],['Notice maker','edNotice'],['Question paper','studio'],['Print Master','printMaster18'],['PDF Studio','pdf13'],['Birthday studio','birthdayStudio']])list.append(button(label,()=>jump13(by16(key))));strip.append(list);let search=app.querySelector('.v9search');if(search)search.after(strip);else title.after(strip)};
if($('desk16'))dashboard();else if($('edText')){let saved=['edSchool','edTitle','edText','edCopies','edSize'].map(id=>$(id).value);edNotice();['edSchool','edTitle','edText','edCopies','edSize'].forEach((id,i)=>$(id).value=saved[i]);$('edText').dispatchEvent(new Event('input',{bubbles:true}));edNoticePreview()}else if($('studioQs'))studio();else if($('wish12'))birthdayStudio();
})();

/* V23 — integrated Paper & Booklet workspace. Existing classic editor retained. */
(()=>{
 const prior=studio,link=()=>{let root=app.querySelector('h1')||app.querySelector('h2');if(!root||app.querySelector('.pb23-entry'))return;let bar=document.createElement('div');bar.className='pb23-entry';let text=document.createElement('div'),t=document.createElement('strong'),p=document.createElement('p'),a=document.createElement('a');t.textContent='Question Paper & Booklet Maker';p.textContent='Exact source questions, Set A/B, A4 PDF and folded A5 booklet.';text.append(t,p);a.href='paper-booklet.html';a.textContent='Open new paper maker →';bar.append(text,a);root.insertAdjacentElement('afterend',bar)};
 studio=function(...args){prior(...args);link()};
 const old=dashboard;dashboard=function(...args){old(...args);let quick=document.querySelectorAll('.quick19 button');for(let b of quick){if(b.querySelector('strong')?.textContent==='Question paper'){b.querySelector('small').textContent='Set A/B · PDF · Booklet';b.onclick=()=>{location.href='paper-booklet.html'}}}};
 if(document.getElementById('desk16'))dashboard();else if(document.getElementById('studioQs'))link();
})();

/* EduRaya • Easy workspace. Leave all classic routes and editors available. */
;(()=>{
 const classic=dashboard, $=id=>document.getElementById(id);
 let en=read15('easyLang','hi')==='en', advanced=read15('advanced',false)===true;
 const L=(h,e)=>en?e:h;
 const jobs=[
 ['megaphone','नोटिस बनाएं','Notice','PTM · WhatsApp',/ptm|meeting|बैठक|मीटिंग|notice|सूचना|नोटिस|msg|message|whatsapp|संदेश|holiday|छुट्ट|अवकाश|ch+h?ut+i/],
 ['book-open-check','रिज़ल्ट बनाएं','Report cards','Excel · PDF',/marks|result|report|रिज[़]?ल्ट|रिपोर्ट|अंक|परिणाम/],
 ['notebook-pen','पेपर बनाएं','Question paper','Set A/B · Booklet',/paper|ppr|पेपर|प्रश्न|question/],
 ['files','प्रिंट निकालें','Print','A4 · 2, 4, 6, 15',/print|प्रिंट|duplex|booklet|एक पेज|ek page/],
 ['cake','बर्थडे वीडियो','Birthday video','Photo · Video',/birth|bday|जन्मदिन|बर्थडे/],
 ['image','PDF का काम','PDF tools','JPG · PDF',/pdf|पीडीएफ|पी डी एफ|jod|जोड़/],
 ['book-open-check','टेस्ट दें','Practice tests','Class 6–10',/mock|test|practice|टेस्ट|अभ्यास|class ?[6-9]/],
 ['blocks','सभी टूल देखें','All tools','EduRaya',/all tools|सभी टूल/],
 ['mail-open','आवेदन लिखें','Teacher letters','Hindi · English',/letter|application|आवेदन|पत्र लिख|अर्जी/],
 ['blocks','कक्षा गतिविधियाँ','Activities','LKG–8',/activit|गतिविधि/],
 ['spell-check','लिखावट जाँचें','Writing checker','Grammar',/grammar|writing|spelling|व्याकरण/],
 ['image','बैकग्राउंड हटाएं','Remove background','Photo',/background|बैकग्राउंड/]
 ];
 const name=i=>L(jobs[i][1],jobs[i][2]);
 const button=(s,fn,c='')=>{let b=document.createElement('button');b.type='button';b.textContent=s;b.className=c;b.onclick=fn;return b};
 const mode=()=>{advanced=!advanced;store15('advanced',advanced);dashboard()};
 function showAll(){classic();addSwitch();$('desk16').querySelector('.filter19')?.scrollIntoView({block:'center'})}
 function addSwitch(){
 const row=document.createElement('div');row.className='ezToolbar';
 row.append(button('← '+L('आसान मोड','Easy mode'),()=>{advanced=false;store15('advanced',false);dashboard()}));
 $('desk16').prepend(row)
 }
 const previousClear=clearPrefs15;
 clearPrefs15=function(){advanced=false;en=false;for(const k of ['advanced','easyLang','easyRecent'])try{localStorage.removeItem('ed15:'+k)}catch{} clearSession();previousClear()};
 const sessionKey='edu-easy-notice';
 function clearSession(){try{sessionStorage.removeItem(sessionKey)}catch{}}
 function saved(){try{return JSON.parse(sessionStorage.getItem(sessionKey))}catch{return null}}
 const privacy=edPrivacy;
 edPrivacy=function(){
 privacy();
 const note=app.querySelector('ul li:nth-child(2)');
 if(note)note.textContent='Easy Mode keeps the latest parent notice in this tab across reloads. Use Clear draft or Clear this session to remove it. School settings and explicitly saved notices remain in this browser until cleared in My school.';
 const reset=Array.from(app.querySelectorAll('button')).find(b=>b.textContent.trim()==='Clear this session');
 if(reset)reset.onclick=()=>{if(confirm('Discard this tab’s notice, forms, chat and uploads?')){clearSession();location.reload()}}
 };
 const recent=()=>read15('easyRecent',[]);
 function track(i){if(i!==7)store15('easyRecent',[i,...(Array.isArray(recent())?recent():[]).filter(x=>x!==i)].slice(0,3))}
 function match(q){
 if(/application|आवेदन|अर्जी/.test(q))return 8;
 if(/background|बैकग्राउंड/.test(q))return 11;
 if(/ppr|question paper|पेपर|प्रश्न पत्र|\bpaper\b/.test(q)&&!/print|प्रिंट/.test(q))return 2;
 if(/mock|मॉक/.test(q))return 6;
 return jobs.findIndex(x=>x[4].test(q))
 }
 const digits=s=>s.toLowerCase().replace(/[०-९]/g,x=>x.charCodeAt(0)-2406);
 async function go(i,q=''){
 track(i);
 if(i===0)return notice(q);
 if(i===2){
 const c=q.match(/(?:^|class *|कक्षा *|\s)(1[0-2]|[1-9])(?:th|st|nd|rd|वीं)?(?=\s|$)/);
 const subject=[[/math|गणित/,'Mathematics'],[/sst|social science|सामाजिक/,'Social Science'],[/science|विज्ञान/,'Science'],[/english|अंग्रेजी/,'English'],[/hindi|हिंदी/,'Hindi']].find(x=>x[0].test(q));
 const marks=q.match(/(\d{1,3})\s*(?:marks?|अंक)/);
 const params=new URLSearchParams();
 if(c)params.set('class',c[1]);if(subject)params.set('subject',subject[1]);if(marks)params.set('marks',marks[1]);
 location.href='paper-booklet.html'+(params.size?'?'+params:'');return
 }
 if(i===3){
 await printMaster18();
 const n=q.match(/(?:^|\s)(15|[2468])(?=\s|$)/)?.[1];
 if(n&&$('pmCount')){
 $('pmRoot').querySelector(/repeat|copies|कॉपी/.test(q)?'[data-mode=repeat]':'[data-mode=nup]').click();
 $('pmCount').value=n;$('pmCount').dispatchEvent(new Event('change'))
 }
 return
 }
 if(i===5){
 if(/photo|image|फोटो|तस्वीर|jpg/.test(q))return pdf13(/pdf (to|se|से)/.test(q)?13:12);
 if(/jod|merge|जोड़|combine/.test(q))return pdf13(0);
 const box=$('ezOptions');box.replaceChildren();
 for(const [j,h,e] of [[12,'फोटो से PDF','Photos to PDF'],[0,'PDF जोड़ें','Merge PDFs'],[1,'PDF अलग करें','Split PDF'],[13,'PDF से फोटो','PDF to images']])box.append(button(L(h,e),()=>pdf13(j)));
 box.append(button(L('सभी PDF विकल्प','All PDF options'),()=>pdf13(0)));
 box.firstChild.focus();box.scrollIntoView({block:'nearest'});return
 }
 ;[null,reportCards18,null,null,birthdayStudio,null,home,showAll,letter13,v10Activity,edWriting,bg13][i]()
 }
 dashboard=function(){
 if(advanced){classic();addSwitch();return}
 nav16++;clearInterval(clock);clearInterval(debateClock);v9Active(0);
 app.innerHTML=`<section class="ez" lang="${en?'en':'hi'}">
 <div class="ezToolbar"><button id="ezLang">${L('English','हिन्दी')}</button><button id="ezMode">Advanced</button></div>
 <div class="ezHero"><div class="ezHello"><img width="54" height="54" alt="" src="${rayaPortrait}"><div><b>${L('नमस्ते, मैं हूँ RAYA','Hello, I’m RAYA')}</b><h1>${L('आज क्या करना है?','What would you like to do?')}</h1></div></div>
 <form id="ezSearch"><input id="ezQ" type="search" autocomplete="off" aria-label="${L('काम खोजें','Find a task')}" placeholder="${L('जैसे, kal 10 baje PTM','Try “PTM tomorrow at 10 am”')}"><button type="button" id="ezMic" aria-label="${L('बोलकर खोजें','Voice search')}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg></button><button class="ezPrimary">${L('खोजें','Go')} →</button></form>
 <div id="ezExamples" class="ezRow"></div><div id="ezStatus" role="status"></div></div>
 <div id="ezOptions" class="ezRow"></div><div id="ezGrid"></div><div id="ezRecent" class="ezRow"></div></section>`;
 $('ezMode').onclick=mode;$('ezLang').onclick=()=>{en=!en;store15('easyLang',en?'en':'hi');dashboard()};
 const input=$('ezQ'),status=$('ezStatus'),opts=$('ezOptions');
 function search(){
 const q=digits(input.value.trim()),i=match(q);
 opts.replaceChildren();status.textContent='';
 if(!q){input.focus();return}
 if(i>=0)return go(i,q);
 lookup13(input.value)
 }
 $('ezSearch').onsubmit=e=>{e.preventDefault();search()};
 input.oninput=()=>{opts.replaceChildren();status.textContent='';const q=digits(input.value),i=match(q);if(i>=0)opts.append(button(name(i)+' →',()=>go(i,q)))};
 for(const s of [L('कल 10 बजे PTM','PTM tomorrow at 10 am'),L('छुट्टी का संदेश','Holiday notice'),L('फोटो से PDF','Photos to PDF')])$('ezExamples').append(button(s,()=>{input.value=s;search()}));
 for(let i=0;i<8;i++){
 const b=button('',()=>go(i));b.innerHTML=`<span>${g16(jobs[i][0])}</span><strong>${name(i)}</strong><small>${jobs[i][3]}</small>`;$('ezGrid').append(b)
 }
 const row=$('ezRecent');
 if(saved()){
 const resume=button(L('अधूरा नोटिस खोलें','Resume this tab’s notice'),()=>notice('',saved()));
 const clear=button(L('ड्राफ्ट हटाएं','Clear draft'),()=>{clearSession();resume.remove();clear.remove()});
 row.append(resume,clear)
 }
 if(draft16())row.append(button(L('सहेजा नोटिस खोलें','Resume saved notice'),resume16));
 if(Array.isArray(recent()))for(const i of recent().slice(0,3))if(Number.isInteger(i)&&jobs[i])row.append(button('↻ '+name(i),()=>go(i)));
 const Voice=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Voice)$('ezMic').hidden=true;
 else $('ezMic').onclick=()=>{
 const r=new Voice();r.lang=en?'en-IN':'hi-IN';
 status.textContent=L('बोलिए…','Listening…');$('ezMic').disabled=true;
 r.onresult=e=>{if(input.isConnected){input.value=e.results[0][0].transcript;input.oninput();status.textContent=L('शब्द जाँचें और खोजें दबाएं।','Check the words and press Go.')}};
 r.onerror=()=>status.textContent=L('आवाज़ नहीं मिली। ऊपर लिखकर खोजें।','Voice unavailable. Type your request above.');
 r.onend=()=>{if(input.isConnected)$('ezMic').disabled=false};r.start()
 }
 };
 function notice(q,draft=null){
 const holiday=/holiday|छुट्ट|अवकाश|ch+h?ut+i/.test(q);
 const tomorrow=/\b(kal|tomorrow)\b|कल/.test(q),today=/\b(today|aaj)\b|आज/.test(q);
 const date=new Date();if(tomorrow)date.setDate(date.getDate()+1);
 const pad=n=>String(n).padStart(2,'0');
 const when=[date.getFullYear(),pad(date.getMonth()+1),pad(date.getDate())].join('-');
 const m=q.match(/(?:^|\s)([01]?\d|2[0-3])(?:[:.]([0-5]\d))?\s*(?:baj[ae]|बजे|am|pm|a\.m\.|p\.m\.)/);
 let hour=m?+m[1]:0;
 const pm=/शाम|दोपहर|shaam|sham|evening|pm|p\.m\./.test(q),am=/सुबह|subah|morning|am\b|a\.m\./.test(q);
 if(hour<12&&pm)hour+=12;else if(hour===12&&am)hour=0;
 const hint=m&&+m[1]<=12&&!pm&&!am;
 app.innerHTML=`<section class="ez ezNotice"><div class="ezToolbar"><button id="ezBack">← ${L('होम','Home')}</button><button id="ezClassic">${L('खुद लिखें','Write my own')}</button></div>
 <form id="ezForm"><h1>${L('अभिभावकों को सूचना','Parent notice')}</h1>
 <p>${L('1 विषय चुनें　 2 जानकारी भरें　 3 जाँचें','1 Choose　 2 Fill in　 3 Review')}</p>
 <div class="ezFields">
 <label>${L('विषय','Topic')}<select id="ezType"><option>PTM</option><option>${L('अवकाश','Holiday')}</option></select></label>
 <label>${L('संदेश की भाषा','Message language')}<select id="ezOut"><option>हिन्दी</option><option>English</option></select></label>
 <label class="ezWide">${L('स्कूल का नाम (वैकल्पिक)','School (optional)')}<input id="ezSchool" maxlength="100"></label>
 <label>${L('तारीख','Date')}<input type="date" id="ezDate" required></label>
 <label id="ezTimeBox">${L('समय','Time')}<input type="time" id="ezTime"></label>
 <label class="ezWide"><span id="ezWhere"></span><input id="ezPlace" maxlength="75"></label>
 </div><p id="ezHint" role="status"></p>
 <button class="ezPrimary">${L('संदेश देखें','Review message')} →</button></form>
 <section id="ezReview" hidden><h2>${L('भेजने से पहले जाँचें','Check before sharing')}</h2><p id="ezSummary"></p>
 <textarea rows="6" id="ezBody" aria-label="${L('संदेश बदलें','Edit message')}"></textarea>
 <div class="ezRow" id="ezActions"></div><p role="status" id="ezFeedback"></p></section></section>`;
 window.scrollTo(0,0);
 $('ezBack').onclick=()=>dashboard();$('ezClassic').onclick=()=>edNotice();
 $('ezType').selectedIndex=holiday?1:0;$('ezOut').selectedIndex=/english|अंग्रेजी/.test(q)?1:/hindi|हिंदी/.test(q)?0:+en;
 $('ezSchool').value=school16();if(today||tomorrow)$('ezDate').value=when;
 if(m)$('ezTime').value=pad(hour)+':'+(m[2]||'00');
 const info=document.createElement('p');
 info.textContent=L('इस टैब में आखिरी ड्राफ्ट रहता है। होम से हटा सकते हैं।','The latest draft stays in this tab. Clear it from Home.');
 $('ezForm').append(info);
 const update=()=>{
 const h=$('ezType').selectedIndex;
 $('ezTimeBox').hidden=!!h;$('ezTime').required=!h;
 $('ezWhere').textContent=h?L('कारण (वैकल्पिक)','Reason (optional)'):L('स्थान (वैकल्पिक)','Venue (optional)');
 $('ezHint').textContent=hint&&!h?L('सुबह या शाम का समय जाँच लें।','Check AM or PM before continuing.'):L('तारीख और समय जाँच लें।','Please verify the date and time.')
 };
 update();$('ezType').onchange=()=>{$('ezPlace').value='';update()};
 const form=$('ezForm'),review=$('ezReview'),body=$('ezBody'),actions=$('ezActions'),feedback=$('ezFeedback');
 form.onsubmit=e=>{
 e.preventDefault();
 const h=$('ezType').selectedIndex,eng=$('ezOut').selectedIndex,where=$('ezPlace').value.trim(),school=$('ezSchool').value.trim();
 const d=new Date($('ezDate').value+'T12:00:00'),locale=eng?'en-IN':'hi-IN';
 const day=d.toLocaleDateString(locale,{weekday:'long',year:'numeric',month:'long',day:'numeric'});
 let time=h?'':new Date('2000-01-01T'+$('ezTime').value).toLocaleTimeString(locale,{hour:'numeric',minute:'2-digit',hour12:true});
 if(!eng&&!h){
 const hr=Number($('ezTime').value.slice(0,2));
 time=(hr<5?'रात ':hr<12?'सुबह ':hr<16?'दोपहर ':hr<19?'शाम ':'रात ')+(hr%12||12)+':'+$('ezTime').value.slice(3)+' बजे'
 }
 const title=h?(eng?'Holiday notice':'अवकाश सूचना'):(eng?'Parent–Teacher Meeting':'अभिभावक–शिक्षक बैठक');
 const msg=eng?'Dear parents,\n'+(h?'The school will remain closed on '+day+(where?' ('+where+')':'')+'.':'Please join us for a parent–teacher meeting on '+day+' at '+time+(where?' at '+where:'')+' to discuss your child’s progress.')+'\nThank you.':
 'प्रिय अभिभावकों,\n'+(h?day+' को '+(where?where+' के कारण ':'')+'विद्यालय बंद रहेगा।':day+' को '+time+' '+(where?where+' में ':'')+'अभिभावक–शिक्षक बैठक होगी। कृपया अपने बच्चे की प्रगति पर चर्चा के लिए समय पर आएँ।')+'\nधन्यवाद।';
 form.hidden=true;review.hidden=false;body.value=msg;feedback.textContent='';
 $('ezSummary').textContent=[school,title].filter(Boolean).join(' · ');
 const full=()=>[school,title,body.value.trim()].filter(Boolean).join('\n\n');
 const valid=()=>{if(body.value.trim())return true;feedback.textContent=L('पहले संदेश लिखें।','Enter a message first.');body.focus();return false};
 const move=print=>{
 if(!valid())return;
 edNotice();$('edSchool').value=school;$('edTitle').value=title;$('edText').value=body.value.trim();$('edCopies').value='15';
 $('edText').dispatchEvent(new Event('input',{bubbles:true}));
 if(edNoticePreview(true)&&print)edPrint();else if(print)$('edWarn').scrollIntoView({block:'center'})
 };
 actions.replaceChildren(button('WhatsApp',()=>{if(valid())edShare(full())},'ezPrimary'),
 button(L('कॉपी करें','Copy'),async()=>{if(!valid())return;try{await navigator.clipboard.writeText(full());feedback.textContent=L('कॉपी हो गया।','Copied.')}catch{prompt(L('कॉपी करें','Copy'),full())}}),
 button(L('15 पर्चियाँ · प्रिंट / PDF','15 slips · Print / PDF'),()=>move(true)),
 button(L('और विकल्प','More options'),()=>move(false)),
 button(L('बदलाव हटाएं','Undo edits'),()=>{body.value=msg}),
 button(L('← विवरण बदलें','← Edit details'),()=>{if(body.value!==msg&&!confirm(L('बदला हुआ संदेश फिर से बनेगा। आगे बढ़ें?','Rebuild the message and discard edits?')))return;form.hidden=false;review.hidden=true;save()}));
 body.focus();save()
 }
 function save(){
 const data={values:fields.map(k=>$(k).value),message:review.hidden?null:body.value};
 try{sessionStorage.setItem(sessionKey,JSON.stringify(data))}catch{}
 }
 const fields=['ezType','ezOut','ezSchool','ezDate','ezTime','ezPlace'];
 form.addEventListener('input',save);form.addEventListener('change',save);body.oninput=save;
 if(draft?.values?.length===fields.length){
 fields.forEach((k,i)=>$(k).value=draft.values[i]);update();
 if(draft.message!=null&&form.checkValidity()){form.requestSubmit();body.value=draft.message;save()}
 }
 }
 // Keep the editor controls intact and show short, contextual instructions once per view.
 const help=[
 ['rcRoot','मार्कशीट के लिए Upload marksheet चुनें। नाम और अंक जाँचने के बाद ही PDF निकालें।','Select Upload marksheet, check names and marks, then export.'],
 ['pmRoot','PDF चुनें। अलग पन्नों के लिए Pages on one sheet और एक जैसी कॉपी के लिए Repeat a page चुनें।','Choose a PDF. Use Pages on one sheet for different pages or Repeat a page for copies.'],
 ['jobP','Task में काम चुनें, फिर फ़ाइल चुनें। फोटो से PDF के लिए Images to PDF चुनें।','Choose a task, then select files. For photos, choose Images to PDF.'],
 ['pic12','डिज़ाइन चुनें, फोटो और नाम डालें, फिर वीडियो जाँचें।','Choose a design, add a photo and name, then preview.'],
 ['schoolL','पत्र चुनें और कोष्ठक वाली जानकारी बदलें। छापने से पहले जाँच लें।','Choose a letter and replace the bracketed details before printing.']
 ];
 new MutationObserver(()=>{
 if(advanced||$('ezGuide')||$('desk16')||app.querySelector('.ez'))return;
 const item=help.find(([id])=>$(id));if(!item)return;
 const guide=document.createElement('aside');guide.id='ezGuide';guide.className='noPrint';
 guide.textContent=L(item[1],item[2]);app.prepend(guide)
 }).observe(app,{childList:true});
 if($('desk16'))dashboard()
})();
