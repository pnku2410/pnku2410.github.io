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

/* Optional WhatsApp-style launcher. Reuse dashboard actions and preferences. */
;(()=>{
const tips={
edNotice:'नोटिस लिखें, फिर WhatsApp पर शेयर करें या एक A4 पर 15 पर्चियाँ छापें।',
studio:'सवाल जोड़ें और पेपर तैयार करें। बुकलेट के लिए अलग विकल्प नीचे है।',
printMaster18:'PDF चुनें, फिर बुकलेट या एक पेज पर कई कॉपी का लेआउट चुनें।',
reportCards18:'मार्क्स की फ़ाइल चुनें। प्रिंट से पहले हर बच्चे के अंक जाँच लें।',
birthdayStudio:'फोटो और नाम जोड़ें, फिर अपना टेम्पलेट चुनें।',
pdf13:'PDF चुनकर पेज जोड़ें या अलग करें।',edWriting:'अपना टेक्स्ट पेस्ट करके स्पेलिंग और ग्रामर जाँचें।',
letter13:'पत्र का टेम्पलेट चुनें और अपनी जानकारी भरें।',v10Activity:'कक्षा चुनकर बच्चों के लिए गतिविधियाँ देखें।',
home:'अपनी कक्षा या परीक्षा चुनकर टेस्ट शुरू करें।',bg13:'फोटो चुनें और उसका बैकग्राउंड हटाएँ।'}
const previous=dashboard
function mount(){
 const hero=document.querySelector('#desk16 .hero16')
 if(!hero||document.getElementById('waMode'))return
 const btn=document.createElement('button')
 btn.id='waMode';btn.type='button'
 btn.style.cssText='display:inline-flex;align-items:center;gap:8px;background:#00775b;color:white;padding:10px 17px;font:600 15px system-ui;border:0;border-radius:24px;margin:10px 0;cursor:pointer;min-height:44px'
 btn.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 17a9.7 9.7 0 1 1 4 4l-6 1zM7 10h10M7 14h6"/></svg>WhatsApp Mode'
 hero.after(btn);btn.onclick=show
}
function show(){
 const dialog=document.createElement('dialog')
 dialog.style.cssText='width:100vw;max-width:none;height:100dvh;max-height:none;padding:0;margin:0;border:0;border-radius:0;overflow:hidden'
 dialog.setAttribute('aria-label','EduRaya WhatsApp Mode')
 document.body.append(dialog)
 const holder=document.createElement('div');dialog.append(holder)
 const root=holder.attachShadow({mode:'open'})
 root.innerHTML=`<style>
 *{box-sizing:border-box}main{display:grid;grid-template-columns:clamp(340px,34vw,440px) 1fr;height:100dvh;background:white;color:#16322e;font:15px system-ui,sans-serif}
 aside,section{display:flex;flex-direction:column;min-height:0;min-width:0}aside{border-right:1px solid #deeae6}
 header,nav,article,button,footer{display:flex;align-items:center;gap:9px}header{padding:14px;background:#006952;color:white;min-height:74px}strong{font-size:18px;flex:1}small{display:block;font:13px system-ui;color:#627772;margin-top:3px}header small{color:#d2f8eb}
 button,input{font:inherit;border:none;background:none;color:inherit}button{cursor:pointer;text-align:left;border-radius:22px;padding:10px 13px}header button{background:#ffffff21;font-size:14px}button:hover{filter:brightness(.9);text-decoration:underline}
 input,nav button{background:#eff5f3;border-radius:26px;padding:11px 15px}input{margin:14px 14px 0}nav{padding:12px;gap:4px}nav button{font-size:14px;padding:9px 13px}nav .active{background:#d6f7e6;color:#006247}
 #rows{overflow:auto;flex:1}article{padding-right:10px}article.active{background:#e7f7f0}article button:first-child{flex:1;padding:13px 15px;gap:13px}i{width:46px;height:46px;flex:none;display:grid;place-items:center;border-radius:50%}svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
 article button+button{font-size:23px;color:#60756c}article [aria-pressed=true]{color:#bf7900}
 section{background-color:#f2efe6;background-image:radial-gradient(#dcd9cf 1px,transparent 1px);background-size:18px 18px;overflow:auto}
 #thread{padding:24px 6%;display:flex;flex-direction:column;align-items:flex-start;gap:14px}
 p,footer{background:white;padding:14px 17px;border-radius:3px 16px 16px;line-height:1.6;box-shadow:0 1px 3px #0001;margin:0;max-width:95%}p.mine{align-self:flex-end;background:#d6fbd1;border-radius:16px 3px 16px 16px}
 footer{flex-wrap:wrap;padding:10px}footer button{background:#00775b;color:white;font-weight:600}#back{display:none}
 @media(max-width:720px){main{display:block}section,.chat aside{display:none}.chat section,#back{display:flex}aside,section{height:100%}article.active{background:white}header{gap:6px;padding:10px}strong{font-size:16px}header button{padding:10px}}
 </style><main><aside><header><strong>EduRaya<small>WhatsApp Mode</small></strong><button>Normal Mode</button></header><input type="search" aria-label="Search tools" placeholder="Search tools • टूल खोजें"><nav></nav><div id="rows"></div></aside><section><header><button id="back" aria-label="Back to list">←</button><strong></strong><button>Normal Mode</button></header><div id="thread"></div></section></main>`
 const el=s=>root.querySelector(s),main=el('main'),rows=el('#rows'),q=el('input'),thread=el('#thread')
 let tab=0,current=cards16.find(c=>c[0]==='studio')||cards16[0]
 const close=()=>dialog.close()
 dialog.onclose=()=>dialog.remove()
 root.querySelectorAll('header button').forEach(b=>b.onclick=close)
 el('#back').onclick=()=>main.classList.remove('chat')
 function add(parent,tag,label,action){let node=document.createElement(tag);node.textContent=label;if(action)node.onclick=action;parent.append(node);return node}
 function render(){
 el('nav').replaceChildren()
 ;['All','Favourites','Recent'].forEach((label,i)=>add(el('nav'),'button',label,()=>{tab=i;render()}).className=i===tab?'active':'')
 rows.replaceChildren()
 const term=q.value.trim().toLowerCase(),hits=term?matches13(term):[]
 const cards=tab===2?recent13.map(i=>cards16.find(c=>by16(c[0])===i)).filter(Boolean):cards16
 for(const card of cards){
 const [key,title,desc,icon,color,bg]=card,id=by16(key),fav=faves13.includes(id)
 if((tab===1&&!fav)||(term&&!hits.includes(id)&&!(title+' '+desc+' '+tips[key]).toLowerCase().includes(term)))continue
 const row=add(rows,'article','');if(card===current)row.className='active'
 const b=add(row,'button','',()=>{current=card;main.classList.add('chat');render();threadView()})
 const dp=add(b,'i','');dp.style.background=bg;dp.style.color=color;dp.innerHTML=g16(icon)||''
 const text=add(b,'span','');add(text,'b',title);add(text,'small',desc)
 const star=add(row,'button',fav?'★':'☆',()=>{star13(id);refresh16();render()})
 star.setAttribute('aria-label','Favourite '+title);star.setAttribute('aria-pressed',fav)
 }
 if(!rows.children.length)add(rows,'p',term?'कोई टूल नहीं मिला।':tab===1?'☆ दबाकर टूल यहाँ जोड़ें।':'हाल में खोले गए टूल यहाँ दिखेंगे।')
 }
 function threadView(){
 const [key,title,desc]=current,h=el('section strong')
 h.textContent=title;add(h,'small','EduRaya • Tool guide')
 thread.replaceChildren()
 add(thread,'p',title).className='mine'
 const reply=add(thread,'p','');add(reply,'b','RAYA');add(reply,'div',tips[key]||desc)
 const actions=add(thread,'footer','')
 add(actions,'button','Open '+title+' →',()=>{close();jump13(by16(key))})
 if(key==='studio')add(actions,'button','Paper & Booklet →',()=>location.href='paper-booklet.html')
 }
 q.oninput=render;render();threadView();dialog.showModal()
}
dashboard=function(...args){const value=previous(...args);mount();return value};mount()
})();
