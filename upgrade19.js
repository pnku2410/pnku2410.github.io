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
 let en=read15('easyLang','hi')==='en', advanced=false;
 const L=(h,e)=>en?e:h;
 const jobs=[
 ['megaphone','नोटिस बनाएं','Notice','PTM · Holiday · Homework',/ptm|meeting|बैठक|मीटिंग|notice|सूचना|नोटिस|msg|message|whatsapp|संदेश|holiday|छुट्ट|अवकाश|ch+h?ut+i/],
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
 row.append(chatButton(),button('← '+L('आसान मोड','Easy mode'),()=>{changeChat(false)}));
 $('desk16').prepend(row)
 }
 const previousClear=clearPrefs15;
 clearPrefs15=function(){advanced=false;chat=false;en=false;log.clear();pending.clear();pins=[];recents=[];for(const k of ['advanced','easyLang','easyRecent','chatMode','chatRecent','chatStars'])try{localStorage.removeItem('ed15:'+k)}catch{} clearSession();previousClear()};
 const sessionKey='edu-easy-notice';
 function clearSession(){Object.assign(brand,{custom:null,mood:-1,head:true,water:true,opacity:7});log.clear();pending.clear();try{sessionStorage.removeItem(sessionKey);sessionStorage.removeItem('eduVacationWork1');sessionStorage.removeItem('eduVacationTransfer')}catch{}}
 function saved(){try{return JSON.parse(sessionStorage.getItem(sessionKey))}catch{return null}}
 const privacy=edPrivacy;
 edPrivacy=function(){
 privacy();
 const note=app.querySelector('ul li:nth-child(2)');
 if(note)note.textContent='Easy Mode keeps the latest notice and vacation homework draft in this tab across reloads. Use Clear draft or Clear this session to remove it. School settings and explicitly saved notices remain in this browser until cleared in My school.';
 const reset=Array.from(app.querySelectorAll('button')).find(b=>b.textContent.trim()==='Clear this session');
 if(reset)reset.onclick=()=>{if(confirm('Discard this tab’s notice, forms, chat and uploads?')){clearSession();location.reload()}}
 };
 const recent=()=>read15('easyRecent',[]);
 function track(i){if(i!==7)store15('easyRecent',[i,...(Array.isArray(recent())?recent():[]).filter(x=>x!==i)].slice(0,3))}
 const winter=/winter|सर्दी|सर्दियों|शीत|विंटर|sardi/,summer=/summer|गर्मी|गर्मियों|ग्रीष्म|समर|garmi/,hw=/home\s*work|गृहकार्य|गृह कार्य|होमवर्क|होम वर्क|\bhw\b/;
 const season=q=>winter.test(q)?'winter':summer.test(q)?'summer':'';
 function homework(kind='',details=null){
 const target=new URL('vacation-homework.html',location.href);
 if(kind)target.searchParams.set('season',kind);
 if(details)try{sessionStorage.setItem('eduVacationTransfer',JSON.stringify(details));target.searchParams.set('from','notice')}catch{}
 location.href=target.href
 }
 // Dated Haryana HR Department Schedule I entries, not a live school closure feed.
 const occasions={
 '2026-12-21':['गीता जयंती महोत्सव','Gita Jayanti Mahotsav'],
 '2026-12-25':['क्रिसमस','Christmas'],
 '2027-01-15':['श्री गुरु गोबिंद सिंह जयंती','Guru Gobind Singh Jayanti'],
 '2027-01-26':['गणतंत्र दिवस','Republic Day'],
 '2027-02-11':['बसंत पंचमी एवं सर छोटूराम जयंती','Basant Panchami and Sir Chhotu Ram Jayanti'],
 '2027-03-10':['ईद-उल-फ़ित्र','Eid al-Fitr'],
 '2027-03-23':['होली एवं शहीदी दिवस','Holi and Martyrs’ Day'],
 '2027-04-14':['डॉ. आंबेडकर जयंती एवं बैसाखी','Ambedkar Jayanti and Vaisakhi'],
 '2027-04-15':['राम नवमी','Ram Navami'],
 '2027-04-19':['महावीर जयंती','Mahavir Jayanti'],
 '2027-05-17':['ईद-उल-अज़हा','Eid al-Adha'],
 '2027-06-07':['महाराणा प्रताप जयंती','Maharana Pratap Jayanti'],
 '2027-06-18':['संत कबीर जयंती','Sant Kabir Jayanti'],
 '2027-08-17':['रक्षाबंधन','Raksha Bandhan'],
 '2027-08-25':['जन्माष्टमी','Janmashtami'],
 '2027-09-23':['हरियाणा वीर एवं शहीदी दिवस','Haryana Heroes and Martyrs’ Day'],
 '2027-09-30':['महाराजा अग्रसेन जयंती','Maharaja Agrasen Jayanti'],
 '2027-10-15':['महर्षि वाल्मीकि जयंती','Maharishi Valmiki Jayanti'],
 '2027-10-29':['दीपावली','Diwali'],
 '2027-11-01':['हरियाणा दिवस','Haryana Day']
 };
 const winterSource='https://www.amarujala.com/haryana/chandigarh-haryana/winter-break-announced-in-haryana-schools-from-january-1-to-15-chandigarh-haryana-news-c-16-1-pkl1095-1202920-2026-12-21';
 const hrSource='https://csharyana.gov.in/wp-content/uploads/2026/12/Declaration-of-Holidays.pdf';
 const schoolSource='https://cdnbbsr.s3waas.gov.in/s3cf2226ddd41b1a2d0ae51dab54d32c36/uploads/2026/12/202612201832498014.pdf';
 const isWinter=d=>d>='2027-01-01'&&d<='2027-01-15';
 const holidayWords=/ch+h?u+t+[iey]|छुट|अवकाश|holiday|govt leave|सरकारी छुट्टी/i;
 function indiaDate(offset=0){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
 return new Date(Date.UTC(+parts.year,+parts.month-1,+parts.day+offset)).toISOString().slice(0,10)
 }
 function match(q){
 if(holidayWords.test(q))return 0;
 if(hw.test(q)||season(q)||/vacation|छुटि|chh?ut+iy/.test(q))return 0;
 if(/application|आवेदन|अर्जी/.test(q))return 8;
 if(/background|बैकग्राउंड/.test(q))return 11;
 if(/ppr|question paper|पेपर|प्रश्न पत्र|\bpaper\b/.test(q)&&!/print|प्रिंट/.test(q))return 2;
 if(/mock|मॉक/.test(q))return 6;
 return jobs.findIndex(x=>x[4].test(q))
 }
 const digits=s=>s.toLowerCase().replace(/[०-९]/g,x=>x.charCodeAt(0)-2406);
 async function go(i,q=''){
 track(i);
 if(i===0)return hw.test(q)?homework(season(q)):notice(q);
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
 if(chat)return chatHome();
 if(!advanced&&!easyOnly&&window.renderHub){
 nav16++;clearInterval(clock);clearInterval(debateClock);v9Active(0);
 return window.renderHub({notice,hindi:hindiExtra,ask:smartStart,chat:()=>changeChat(true),classic:()=>{advanced=true;dashboard()},easy:()=>{easyOnly=true;dashboard()}})
 }
 if(advanced){classic();addSwitch();return}
 nav16++;clearInterval(clock);clearInterval(debateClock);v9Active(0);
 app.innerHTML=`<section class="ez" lang="${en?'en':'hi'}">
 <div class="ezToolbar"><button id="ezLang">${L('English','हिन्दी')}</button><button id="ezMode">Advanced</button></div>
 <div class="ezHero"><div class="ezHello"><img width="54" height="54" alt="" src="${rayaPortrait}"><div><b>${L('नमस्ते, मैं हूँ RAYA','Hello, I’m RAYA')}</b><h1>${L('आज क्या करना है?','What would you like to do?')}</h1></div></div>
 <form id="ezSearch"><input id="ezQ" type="search" autocomplete="off" aria-label="${L('काम खोजें','Find a task')}" placeholder="${L('जैसे, kal 10 baje PTM','Try “PTM tomorrow at 10 am”')}"><button type="button" id="ezMic" aria-label="${L('बोलकर खोजें','Voice search')}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg></button><button class="ezPrimary">${L('खोजें','Go')} →</button></form>
 <div id="ezExamples" class="ezRow"></div><div id="ezStatus" role="status"></div></div>
 <div id="ezOptions" class="ezRow"></div><div id="ezGrid"></div><div id="ezRecent" class="ezRow"></div></section>`;
 $('ezMode').parentNode.prepend(button('← Dashboard',()=>{easyOnly=false;dashboard()}),chatButton());$('ezMode').onclick=mode;$('ezLang').onclick=()=>{en=!en;store15('easyLang',en?'en':'hi');dashboard()};
 const input=$('ezQ'),status=$('ezStatus'),opts=$('ezOptions');
 function search(){
 const q=digits(input.value.trim()),i=match(q);
 opts.replaceChildren();status.textContent='';
 if(!q){input.focus();return}
 if(/raya|smart tools|chatbot|चैटबॉट/i.test(q))return smartStart();
 if(/\bqr\b|\d+\s*kb|compress|summary|सारांश|zip|screenshot|whiteboard|tts|ocr|video trim/i.test(q))return smartStart(q);
 if(/news|press release|समाचार|खबर|अखबार|प्रेस विज्ञप्ति|kruti/i.test(q)){location.href='news.html';return}
 if(/\b(slc|cea|tc|letterhead|bonafide)\b|fee structure|लेटरहेड|भत्ता|प्रमाणपत्र/i.test(q)){location.href='letterhead.html';return}
 if(i>=0)return go(i,q);
 lookup13(input.value)
 }
 $('ezSearch').onsubmit=e=>{e.preventDefault();search()};
 input.oninput=()=>{opts.replaceChildren();status.textContent='';const q=digits(input.value),i=match(q);if(i>=0)opts.append(button(name(i)+' →',()=>go(i,q)))};
 $('ezExamples').append(button('✦ RAYA Chat + Smart Tools',()=>smartStart(),'ezPrimary'));
 $('ezExamples').append(button(L('समाचार बनाएँ','Newspaper maker'),()=>location.href='news.html'));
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
 function notice(q,draft=null,host=app){
 const holiday=holidayWords.test(q)||/vacation/.test(q);
 const tomorrow=/\b(kal|tomorrow)\b|कल/.test(q),today=/\b(today|aaj|aj)\b|आज/.test(q);
 // School dates follow IST, including during the UTC date rollover.
 const india=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 const parts=Object.fromEntries(india.map(p=>[p.type,p.value]));
 const date=new Date(+parts.year,+parts.month-1,+parts.day+(tomorrow?1:0),12);
 const pad=n=>String(n).padStart(2,'0');
 const when=[date.getFullYear(),pad(date.getMonth()+1),pad(date.getDate())].join('-');
 const m=q.match(/(?:^|\s)([01]?\d|2[0-3])(?:[:.]([0-5]\d))?\s*(?:baj[ae]|बजे|am|pm|a\.m\.|p\.m\.)/);
 let hour=m?+m[1]:0;
 const pm=/शाम|दोपहर|shaam|sham|evening|pm|p\.m\./.test(q),am=/सुबह|subah|morning|am\b|a\.m\./.test(q);
 if(hour<12&&pm)hour+=12;else if(hour===12&&am)hour=0;
 const hint=m&&+m[1]<=12&&!pm&&!am;
 host.innerHTML=`<section class="ez ezNotice"><div class="ezToolbar"><button id="ezBack">← ${L('होम','Home')}</button><button id="ezClassic">${L('खुद लिखें','Write my own')}</button></div>
 <form id="ezForm"><h1>${L('अभिभावकों को सूचना','Parent notice')}</h1>
 <p>${L('विषय चुनें, जानकारी भरें और संदेश जाँचें।','Choose a topic, fill in details and review.')}</p>
 <div class="ezRow" style="margin-bottom:16px"><button type="button" id="ezHomework">${L('छुट्टियों का होमवर्क · PDF','Vacation homework · PDF')}</button></div>
 <div class="ezFields">
 <label>${L('विषय','Topic')}<select id="ezType"><option>PTM</option><option>${L('अवकाश','Holiday')}</option><option>${L('शीतकालीन अवकाश','Winter vacation')}</option><option>${L('ग्रीष्मकालीन अवकाश','Summer vacation')}</option></select></label>
 <label>${L('संदेश की भाषा','Message language')}<select id="ezOut"><option>हिन्दी</option><option>English</option><option>हिन्दी + English · Bilingual</option></select></label>
 <label class="ezWide">${L('स्कूल का नाम (वैकल्पिक)','School (optional)')}<input id="ezSchool" maxlength="100"></label>
 <label class="ezWide" id="ezLengthBox">${L('छुट्टी की अवधि','Duration')}<select id="ezLength"><option value="one">${L('सिर्फ एक दिन','One day')}</option><option value="range">${L('कई दिन · से / तक','Multiple days · From / To')}</option></select></label>
 <label><span id="ezFrom"></span><input type="date" id="ezDate" required></label>
 <label id="ezEndBox">${L('आखिरी छुट्टी (तक)','Last holiday (through)')}<input type="date" id="ezEnd"></label>
 <label id="ezReopenBox" class="ezWide">${L('स्कूल दोबारा खुलेगा (वैकल्पिक)','School reopens (optional)')}<input type="date" id="ezReopen"></label>
 <div class="ezWide" id="hrCalendar" hidden style="padding:12px;border:1px solid var(--edge16);border-radius:14px">
 <strong>${L('हरियाणा · छुट्टी का ड्राफ्ट','Haryana · Holiday draft')}</strong>
 <div class="ezRow" style="margin:10px 0"><button type="button" id="hrToday">${L('आज','Today')}</button><button type="button" id="hrTomorrow">${L('कल','Tomorrow')}</button></div>
 <select id="hrPick" aria-label="Haryana holiday"><option value="">${L('सूची से छुट्टी चुनें','Choose a holiday')}</option></select>
 <p role="status" id="hrStatus"></p>
 <button type="button" id="hrBreak">${L('शीतकालीन अवकाश · 1–15 जनवरी 2027','Winter break · 1–15 Jan 2027')}</button>
 </div>
 <label id="ezTimeBox">${L('समय (IST)','Time (IST)')}<input type="time" id="ezTime"></label>
 <label class="ezWide"><span id="ezWhere"></span><input id="ezPlace" maxlength="75"></label>
 <label id="ezAltBox" class="ezWide" hidden>Reason / venue in English (optional)<input id="ezAlt" maxlength="75"></label>
 </div><p id="ezHint" role="status"></p>
 <button class="ezPrimary">${L('संदेश देखें','Review message')} →</button></form>
 <section id="ezReview" hidden><h2>${L('भेजने से पहले जाँचें','Check before sharing')}</h2><p id="ezSummary"></p><p id="hrReview" hidden></p>
 <textarea rows="6" id="ezBody" aria-label="${L('संदेश बदलें','Edit message')}"></textarea>
 <div class="ezRow" id="ezActions"></div><p role="status" id="ezFeedback"></p></section></section>`;
 window.scrollTo(0,0);
 $('ezBack').onclick=()=>host===app?dashboard():host.remove();if(host!==app)$('ezBack').textContent=L('बंद करें','Close');$('ezClassic').onclick=()=>edNotice();
 $('ezType').selectedIndex=season(q)==='winter'?2:season(q)==='summer'?3:holiday?1:0;
 $('ezLength').value=season(q)?'range':'one';$('ezOut').selectedIndex=/bilingual|दोनों|द्विभाषी/i.test(q)?2:/english|अंग्रेजी/.test(q)?1:/hindi|हिंदी/.test(q)?0:+en;
 $('ezSchool').value=school16();if(today||tomorrow||holiday&&!season(q))$('ezDate').value=when;
 if(m)$('ezTime').value=pad(hour)+':'+(m[2]||'00');
 const info=document.createElement('p');
 info.textContent=L('इस टैब में आखिरी ड्राफ्ट रहता है। होम से हटा सकते हैं।','The latest draft stays in this tab. Clear it from Home.');
 $('ezForm').append(info);
 const kind=()=>['','','winter','summer'][$('ezType').selectedIndex];
 const ranged=()=>$('ezType').selectedIndex>0&&$('ezLength').value==='range';
 function validateDates(){
 const first=$('ezDate').value,last=ranged()?$('ezEnd').value:first,reopen=$('ezReopen').value;
 const errors=ranged()&&first&&last&&last<first?L('आखिरी तारीख शुरू होने से पहले नहीं हो सकती।','End date cannot precede the start.'):ranged()&&first&&last===first?L('एक तारीख के लिए सिर्फ एक दिन चुनें।','Choose One day for the same date.'):'';
 $('ezEnd').setCustomValidity(errors);
 const invalid=$('ezType').selectedIndex&&last&&reopen&&reopen<=last?L('स्कूल खुलने की तारीख छुट्टी के बाद होनी चाहिए।','Reopening must follow the last holiday.'):'';
 $('ezReopen').setCustomValidity(invalid);
 $('ezHint').textContent=errors||invalid||($('ezType').selectedIndex?(first&&last?L('कुल दिन','Total days')+' · '+(1+(Date.parse(last)-Date.parse(first))/86400000):L('आखिरी तारीख भी छुट्टी में शामिल है।','The last date is included.')):hint?L('सुबह या शाम का समय जाँच लें।','Check AM or PM before continuing.'):L('तारीख और समय जाँच लें।','Please verify the date and time.'));
 }
 let autoReason='';
 const calendar=$('hrCalendar'),message=$('hrStatus'),reason=$('ezPlace');
 const occasionName=()=>occasions[$('ezDate').value]?.[+$('ezOut').selectedIndex===1?1:0]||'';
 function syncReason(){
 $('ezAltBox').hidden=$('ezOut').selectedIndex!==2;
 if(reason.value===autoReason)reason.value='';
 autoReason='';
 const day=$('ezDate').value;
 calendar.hidden=$('ezType').selectedIndex!==1||ranged();
 if(calendar.hidden)return;
 const title=occasionName(),school=day==='2026-12-21',available=day>='2026-12-21'&&day<='2027-12-31';
 if(title&&!reason.value){autoReason=title;reason.value=title}
 const summary=title?title+' · '+(school?L('स्कूल शिक्षा विभाग का आदेश','School Education order'):L('सरकारी कार्यालयों की सूची। अपने स्कूल का आदेश जाँचें।','Public office calendar. Check your school circular.')):
 !day?L('तारीख चुनें।','Pick a date.'):isWinter(day)?L('शीतकालीन अवकाश का विकल्प नीचे है।','See the winter break option below.'):
 available?L('इस तारीख पर सूची में कोई नामित छुट्टी नहीं मिली। स्थानीय आदेश जाँचें।','No named holiday listed for this date. Check local orders.'):L('इस तारीख के लिए कैलेंडर उपलब्ध नहीं है।','Calendar unavailable for this date.');
 message.textContent=summary;
 if(day&&available){
 const a=document.createElement('a');a.href=school?schoolSource:day.startsWith('2026')?'https://csharyana.gov.in/WriteReadData/Instructions/Human-Resources-I/15689.pdf':hrSource;
 a.target='_blank';a.rel='noopener';a.textContent=L(' सूची देखें',' View source');a.style.color='inherit';message.append(a)
 }
 $('hrPick').value=title?day:'';
 }
 function choose(d,preview){
 $('ezType').selectedIndex=1;$('ezLength').value='one';$('ezDate').value=d;
 reason.value='';$('ezAlt').value='';$('ezReopen').value='';update();save();
 if(preview&&occasionName())form.requestSubmit()
 }
 $('hrToday').onclick=()=>choose(indiaDate(),true);
 $('hrTomorrow').onclick=()=>choose(indiaDate(1),true);
 for(const [d,n] of Object.entries(occasions).sort()){
 const dateText=new Date(d+'T12:00:00').toLocaleDateString(en?'en-IN':'hi-IN',{day:'numeric',month:'short',year:'numeric'});
 $('hrPick').add(new Option(dateText+' · '+n[+en],d))
 }
 $('hrPick').onchange=e=>{if(e.target.value)choose(e.target.value,true)};
 $('hrBreak').hidden=indiaDate()>'2027-01-15';
 $('hrBreak').onclick=()=>{
 $('ezType').selectedIndex=2;$('ezLength').value='range';$('ezDate').value='2027-01-01';$('ezEnd').value='2027-01-15';$('ezReopen').value='2027-01-16';reason.value='';update();form.requestSubmit()
 };
 $('ezOut').onchange=syncReason;
 $('ezDate').addEventListener('input',syncReason);
 const update=()=>{
 const h=$('ezType').selectedIndex;
 $('ezLengthBox').hidden=$('ezReopenBox').hidden=!h;
 $('ezEndBox').hidden=!ranged();$('ezEnd').required=ranged();
 $('ezEnd').disabled=!ranged();$('ezReopen').disabled=!h;
 $('ezFrom').textContent=ranged()?L('पहली छुट्टी (से)','First holiday (from)'):L('तारीख (IST)','Date (IST)');
 syncReason();validateDates();
 $('ezTimeBox').hidden=!!h;$('ezTime').required=!h;
 $('ezWhere').textContent=h?L('कारण (वैकल्पिक)','Reason (optional)'):L('स्थान (वैकल्पिक)','Venue (optional)');
 };
 update();
 $('ezType').onchange=()=>{$('ezAlt').value='';$('ezPlace').value='';$('ezLength').value=kind()?'range':'one';update();save()};
 $('ezLength').onchange=update;
 for(const id of ['ezDate','ezEnd','ezReopen'])$(id).oninput=validateDates;
 $('ezHomework').onclick=()=>{
 if($('ezType').selectedIndex&&($('ezEnd').validity.customError||$('ezReopen').validity.customError||(ranged()&&($('ezDate').value||$('ezEnd').value)&&!$('ezForm').checkValidity()))){$('ezForm').reportValidity();return}
 save();homework(kind(),{school:$('ezSchool').value,lang:Number($('ezOut').selectedIndex===1),from:$('ezType').selectedIndex?$('ezDate').value:'',to:ranged()?$('ezEnd').value:'',one:!!$('ezType').selectedIndex&&!ranged()})
 };
 const form=$('ezForm'),review=$('ezReview'),body=$('ezBody'),actions=$('ezActions'),feedback=$('ezFeedback');
 const count=document.createElement('label');count.className='nlCount';
 count.textContent=L('A4 पर कितने नोटिस? · ब्लैक एंड व्हाइट','Notices per A4 · Black and white');
 const choice=document.createElement('select');choice.id='nlCopies';
 for(const n of [1,2,4,6,8,12,15])choice.add(new Option(n===1?L('1 · पूरा पेज','1 · Full page'):String(n),String(n)));
 choice.value='15';count.append(choice);actions.before(count);
 const logo=logoPanel(false);
 const logoSlot=form.querySelector('.ezPrimary');
 logoSlot.before(logo);
 for(const id of ['ezSchool','ezType','ezBody'])$(id).addEventListener('input',logo.refreshLogo);
 form.onsubmit=e=>{
 e.preventDefault();
 const h=$('ezType').selectedIndex,lang=$('ezOut').selectedIndex,school=$('ezSchool').value.trim();
 function makeNotice(eng){
 const reasonText=$('ezPlace').value.trim();
 const where=lang===2&&eng&&$('ezAlt').value.trim()?$('ezAlt').value.trim():h===1&&!ranged()&&reasonText&&reasonText===occasionName()?occasions[$('ezDate').value][+eng]:reasonText;
 const d=new Date($('ezDate').value+'T12:00:00'),locale=eng?'en-IN':'hi-IN';
 const day=d.toLocaleDateString(locale,{weekday:'long',year:'numeric',month:'long',day:'numeric'});
 let time=h?'':new Date('2000-01-01T'+$('ezTime').value).toLocaleTimeString(locale,{hour:'numeric',minute:'2-digit',hour12:true});
 if(!eng&&!h){
 const hr=Number($('ezTime').value.slice(0,2));
 time=(hr<5?'रात ':hr<12?'सुबह ':hr<16?'दोपहर ':hr<19?'शाम ':'रात ')+(hr%12||12)+':'+$('ezTime').value.slice(3)+' बजे'
 }
 const format=id=>new Date($(id).value+'T12:00:00').toLocaleDateString(locale,{weekday:'long',year:'numeric',month:'long',day:'numeric'});
 const title=(eng?['Parent–Teacher Meeting','Holiday notice','Winter vacation','Summer vacation']:['अभिभावक–शिक्षक बैठक','अवकाश सूचना','शीतकालीन अवकाश','ग्रीष्मकालीन अवकाश'])[h];
 const duration=ranged()?(eng?'from '+day+' through '+format('ezEnd'):day+' से '+format('ezEnd')+' तक'):(eng?'on '+day:day+' को');
 const reopen=h&&$('ezReopen').value?(eng?' School will reopen on '+format('ezReopen')+'.':' विद्यालय '+format('ezReopen')+' को पुनः खुलेगा।'):'';
 const why=[h>1?(eng?title.toLowerCase():title):'',where].filter(Boolean).join(' – ');
 const msg=eng?'Dear parents,\n'+(h?'The school will remain closed '+duration+(why?' ('+why+')':'')+'.'+reopen:'Please join us for a parent–teacher meeting on '+day+' at '+time+(where?' at '+where:'')+' to discuss your child’s progress.')+'\nThank you.':
 'प्रिय अभिभावकों,\n'+(h?duration+' '+(why?why+(h===1&&where===occasionName()&&!/शहीदी|शहीद/.test(where)?' के उपलक्ष्य में ':' के कारण '):'')+'विद्यालय बंद रहेगा।'+reopen:day+' को '+time+' '+(where?where+' में ':'')+'अभिभावक–शिक्षक बैठक होगी। कृपया अपने बच्चे की प्रगति पर चर्चा के लिए समय पर आएँ।')+'\nधन्यवाद।';
 return {title,msg}
 }
 const parts=(lang===2?[false,true]:[lang===1]).map(makeNotice);
 const title=parts.map(p=>p.title).join(' / '),msg=parts.map(p=>p.msg).join('\n\n');
 if(lang===2&&+choice.value>6)choice.value='6';
 body.rows=lang===2?12:6;
 form.hidden=true;review.hidden=false;body.value=msg;feedback.textContent='';body.after(logo);logo.refreshLogo();
 $('ezSummary').textContent=[school,title].filter(Boolean).join(' · ');
 const schoolBreak=h===2&&$('ezDate').value==='2027-01-01'&&ranged()&&$('ezEnd').value==='2027-01-15';
 const warning=$('hrReview');warning.hidden=!h;
 if(h){
 warning.textContent=L('प्रिंट या शेयर करने से पहले स्कूल का आदेश जाँचें।','Confirm the school circular before printing or sharing.');
 if(schoolBreak||h===1&&!ranged()&&occasionName()){
 const a=document.createElement('a');a.textContent=schoolBreak?L(' अवकाश की रिपोर्ट',' Winter break report'):L(' स्रोत',' Source');
 a.href=schoolBreak?winterSource:message.querySelector('a')?.href||hrSource;a.rel='noopener';a.target='_blank';a.style.color='inherit';warning.append(a)
 }
 }
 const full=()=>withMood([school,title,body.value.trim()].filter(Boolean).join('\n\n'));
 const valid=()=>{if(body.value.trim())return true;feedback.textContent=L('पहले संदेश लिखें।','Enter a message first.');body.focus();return false};
 const move=print=>{
 if(!valid())return;
 edNotice();$('edSchool').value=school;$('edTitle').value=title;$('edText').value=body.value.trim();$('edCopies').value=choice.value;$('edSize').value=noticeSize(choice.value);
 $('edText').dispatchEvent(new Event('input',{bubbles:true}));
 let fits=edNoticePreview(true);
 if(!fits){
 while(!fits&&+$('edSize').value>8){$('edSize').value=+$('edSize').value-0.5;fits=edNoticePreview(true)}
 }
 if(fits&&print)edPrint();else if(print)$('edWarn').scrollIntoView({block:'center'})
 };
 actions.replaceChildren(button('WhatsApp',()=>{if(valid())edShare(full())},'ezPrimary'),
 button(L('कॉपी करें','Copy'),async()=>{if(!valid())return;try{await navigator.clipboard.writeText(full());feedback.textContent=L('कॉपी हो गया।','Copied.')}catch{prompt(L('कॉपी करें','Copy'),full())}}),
 button(L('A4 प्रिंट / PDF','A4 Print / PDF'),()=>move(true)),
 button(L('और विकल्प','More options'),()=>move(false)),
 button(L('बदलाव हटाएं','Undo edits'),()=>{body.value=msg;logo.refreshLogo();save()}),
 button(L('← विवरण बदलें','← Edit details'),()=>{if(body.value!==msg&&!confirm(L('बदला हुआ संदेश फिर से बनेगा। आगे बढ़ें?','Rebuild the message and discard edits?')))return;form.hidden=false;review.hidden=true;logoSlot.before(logo);logo.refreshLogo();save()}));
 if(h)actions.append(button(L('होमवर्क PDF बनाएं','Create homework PDF'),()=>$('ezHomework').click()));
 if(host===app)body.focus();else host.scrollIntoView({block:'nearest'});save()
 }
 function save(){
 const data={values:fields.map(k=>$(k).tagName==='SELECT'?$(k).selectedIndex:$(k).value),message:review.hidden?null:body.value};
 try{sessionStorage.setItem(sessionKey,JSON.stringify(data))}catch{}
 }
 const fields=['ezType','ezOut','ezSchool','ezDate','ezTime','ezPlace','ezLength','ezEnd','ezReopen','ezAlt'];
 form.addEventListener('input',save);form.addEventListener('change',save);body.oninput=save;
 if([6,9,fields.length].includes(draft?.values?.length)){
 draft.values.forEach((v,i)=>{const field=$(fields[i]);if(field.tagName==='SELECT'&&typeof v==='number')field.selectedIndex=v;else if(i===0)field.selectedIndex=v==='PTM'?0:1;else field.value=v});update();
 if($('ezType').selectedIndex===1&&reason.value===occasionName())autoReason=reason.value;
 if(draft.message!=null&&form.checkValidity()){form.requestSubmit();body.value=draft.message;logo.refreshLogo();save()}
 }else if(holiday&&!season(q)&&occasionName()&&host===app&&q!=='holiday hindi'&&q!=='holiday english')form.requestSubmit();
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
 if(advanced||$('wc')||$('ezGuide')||$('desk16')||app.querySelector('.ez'))return;
 const item=help.find(([id])=>$(id));if(!item)return;
 const guide=document.createElement('aside');guide.id='ezGuide';guide.className='noPrint';
 guide.textContent=L(item[1],item[2]);app.prepend(guide)
 }).observe(app,{childList:true});
 // Contact list uses the existing local editors. Only tool keys are persisted.
 const chatKey='chatMode';
 const backToChat=button('← EduRaya Chat',()=>dashboard(),'noPrint');backToChat.id='wcReturn';
 new MutationObserver(()=>{
 if(chat&&!$('wc')&&!$('desk16')&&!app.querySelector('.ezNotice')&&app.firstElementChild) {
 if(!backToChat.isConnected)app.before(backToChat)
 }else backToChat.remove()
 }).observe(app,{childList:true});
 let easyOnly=false,chat=false,selected='raya',filter='all',term='',mobileOpen=false;
 const log=new Map(),pending=new Map();
 const compact=matchMedia('(max-width:760px)');
 function changeChat(on,pro=false){
 easyOnly=false;chat=on;advanced=pro;store15(chatKey,on);store15('advanced',pro);mobileOpen=false;dashboard()
 }
 function chatButton(){const b=button('WhatsApp Chat',()=>changeChat(true),'wcSwitch');b.id='wcSwitch';b.insertAdjacentHTML('afterbegin','<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 11a9 9 0 0 1-13 8l-5 2 1-5a9 9 0 1 1 17-5Z"/><path d="M8 11h8"/></svg>');return b}
 const readList=k=>{const a=read15(k,[]);return Array.isArray(a)?a.filter(x=>typeof x==='string'):[]};
 let pins=readList('chatStars'),recents=readList('chatRecent');
const tips={
edNotice:'नोटिस लिखें, फिर WhatsApp पर शेयर करें या एक A4 पर 15 पर्चियाँ छापें।',
studio:'सवाल जोड़ें और पेपर तैयार करें। बुकलेट के लिए अलग विकल्प नीचे है।',
printMaster18:'PDF चुनें, फिर बुकलेट या एक पेज पर कई कॉपी का लेआउट चुनें।',
reportCards18:'मार्क्स की फ़ाइल चुनें। प्रिंट से पहले हर बच्चे के अंक जाँच लें।',
birthdayStudio:'फोटो और नाम जोड़ें, फिर अपना टेम्पलेट चुनें।',
pdf13:'PDF चुनकर पेज जोड़ें या अलग करें।',edWriting:'अपना टेक्स्ट पेस्ट करके स्पेलिंग और ग्रामर जाँचें।',
letter13:'पत्र का टेम्पलेट चुनें और अपनी जानकारी भरें।',v10Activity:'कक्षा चुनकर बच्चों के लिए गतिविधियाँ देखें।',
home:'अपनी कक्षा या परीक्षा चुनकर टेस्ट शुरू करें।',bg13:'फोटो चुनें और उसका बैकग्राउंड हटाएँ।'}


 const cardKeys=['edNotice','reportCards18','studio','printMaster18','birthdayStudio','pdf13','home',null,'letter13','v10Activity','edWriting','bg13'];
 function legacy(c){if(cardKeys[c.i])return by16(cardKeys[c.i]);return c.run?Number(c.key.slice(1)):-1}
 const labels=[
 ['नोटिस','Notices','PTM, छुट्टी या अपना संदेश','PTM, holidays or your own message'],
 ['रिज़ल्ट','Report cards','अंक भरें या मार्कशीट चुनें','Enter marks or upload a marksheet'],
 ['प्रश्न पत्र','Question paper','कक्षा, विषय और अंक लिखें','Type class, subject and marks'],
 ['प्रिंट','Print Master','एक पेज पर कई पन्ने या कॉपी','Booklets and multiple pages per sheet'],
 ['बर्थडे','Birthday video','फोटो और नाम से वीडियो','Turn a photo and name into a video'],
 ['PDF टूल','PDF tools','फोटो से PDF, जोड़ें या अलग करें','Convert photos, merge or split files'],
 ['मॉक टेस्ट','Mock tests','कक्षा और अध्याय चुनें','Pick a class and chapter'],
 ['सभी टूल','All tools','सभी श्रेणियाँ देखें','Browse every category'],
 ['शिक्षक पत्र','Teacher letters','आवेदन, अवकाश और अन्य पत्र','Applications, leave and more'],
 ['गतिविधियाँ','Activities','LKG से कक्षा 8 तक','LKG to Class 8'],
 ['लेखन जाँच','Writing checker','वर्तनी और व्याकरण','Spelling and grammar'],
 ['बैकग्राउंड हटाएं','Remove background','फोटो का बैकग्राउंड हटाएं','Remove a photo background']
 ];
 const hindiExtra=['सीटिंग प्लान','परीक्षा की तारीखें','प्रवेश पत्र','','OMR शीट','उत्तर पुस्तिका','रिज़ल्ट विश्लेषण','पाठ योजना','वर्कशीट','पाठ्यक्रम','समय सारणी','प्रमाण पत्र','पहचान पत्र','प्रवेश पोस्टर','निमंत्रण','टॉपर पोस्टर','क्विज़ स्कोर','छात्र चुनें','वाद-विवाद टाइमर','हाज़िरी','फीस रसीद','','स्कूल कैलेंडर','पुस्तकालय','सामान की सूची','छात्र रिकॉर्ड'];
 function contacts(){
 const a=[{key:'raya',title:'RAYA',hint:L('अपना काम लिखें या बोलें','Type or say what you need'),icon:'sparkles',keywords:'assistant मदद'}];
 for(const i of [0,1,2,3,4,5,6,8,9,10,11,7]){
 const [h,e,t,u]=labels[i];a.push({key:String(i),title:L(h,e),hint:L(t,u),icon:jobs[i][0],keywords:[h,e,t,u].join(' '),i})
 }
 items13.forEach(([title,action],i)=>{
 const school=action.match(/^schoolTool\((\d+)\)$/),pdf=action.match(/^pdf13\((\d+)\)$/);
 if(!(school&&school[1]!=='3'||pdf&&+pdf[1]<17||['edBulk()','edGroups()','ai13()','studio()'].includes(action)))return;
 const h=school?hindiExtra[+school[1]]:null;
 a.push({key:'t'+i,title:action==='studio()'?L('पुराना पेपर स्टूडियो','Classic paper studio'):L(h||title,title),hint:pdf?'PDF Studio':L(h?title:'टूल खोलें और विवरण भरें','Open the tool to get started'),icon:pdf?'files':'school',keywords:[h,title,action==='schoolTool(19)'?'attendance hajri hazri हाजिरी उपस्थिति':''].join(' '),run:()=>jump13(i)})
 });
 return a
 }
 const el=(tag,cls,text)=>{const n=document.createElement(tag);n.className=cls;if(text!=null)n.textContent=text;return n};
 function smartStart(q=''){
 try{sessionStorage.removeItem('rayaOnce');if(q)sessionStorage.setItem('rayaOnce',q)}catch{}
 location.href='smart.html'
 }
 function chatHome(){
 clearInterval(clock);clearInterval(debateClock);nav16++;v9Active(0);
 const all=contacts(),by=k=>all.find(x=>x.key===k)||all[0];
 const available=all.filter(c=>legacy(c)>=0);
 pins=[...pins.filter(k=>!available.some(c=>c.key===k)),...available.filter(c=>faves13.includes(legacy(c))).map(c=>c.key)];
 recents=[...new Set([...recents,...recent13.map(id=>available.find(c=>legacy(c)===id)?.key).filter(Boolean)])].slice(0,12);
 const avatar=c=>{const a=el('span','wcAvatar');a.dataset.hue=all.indexOf(c)%6;if(c.key==='raya'){let img=new Image();img.src=rayaPortrait;img.alt='';a.append(img)}else a.innerHTML=g16(c.icon);return a};
 const panel=el('section','wc');panel.id='wc';panel.lang=en?'en':'hi';
 panel.innerHTML=`<div class="wcList"><div class="wcHead"><strong>EduRaya</strong><div id="wcModes"></div></div>
 <div class="wcFind">${g16('search')}<input type="search" id="wcQuery" autocomplete="off" aria-label="${L('टूल खोजें','Search tools')}" placeholder="${L('टूल या काम खोजें','Search tools or tasks')}"></div>
 <div id="wcFilters"></div><div id="wcContacts"></div><div id="wcBottom"></div></div>
 <div class="wcChat"><div id="wcTitle"></div><div id="wcLog" role="log" aria-live="polite"></div><form id="wcCompose"><input id="wcInput" maxlength="500" autocomplete="off" aria-label="${L('अपना काम लिखें','Message')}" placeholder="${L('अपना काम लिखें…','Type a task…')}"></form></div>`;
 app.replaceChildren(panel);
 const smartLink=button('✦ RAYA Chat + Smart Tools',()=>smartStart());
 smartLink.style.cssText='margin:4px 14px 7px;border:0;border-radius:12px;background:#08695b;color:white;padding:10px;font-weight:700;flex:none';
 panel.querySelector('.wcFind').before(smartLink);
 const list=$('wcContacts'),query=$('wcQuery'),input=$('wcInput'),feed=$('wcLog'),form=$('wcCompose');
 const iconBtn=(icon,label,fn)=>{const b=button('',fn,'wcIcon');b.title=label;b.setAttribute('aria-label',label);b.innerHTML=g16(icon);return b};
 $('wcModes').append(button(en?'हिन्दी':'English',()=>{en=!en;store15('easyLang',en?'en':'hi');chatHome()}),iconBtn('moon',L('थीम बदलें','Toggle theme'),()=>toggle15()));
 $('wcBottom').append(button('Dashboard',()=>changeChat(false)),button('Advanced',()=>changeChat(false,true)),button(L('मेरा स्कूल','My school'),()=>settings16()));
 function identify(q){
 const words=digits(q.trim());if(!words)return null;
 const exact=all.find(c=>c.title.toLowerCase()===words);
 if(exact)return exact;
 if(holidayWords.test(words))return by('0');
 const special=all.find(c=>c.run&&[c.title,items13[+c.key.slice(1)][0]].some(t=>t.length>3&&words.includes(t.toLowerCase())));
 if(special)return special;
 if(/attendance|hazri|hajri|हाजिरी|उपस्थिति/.test(words))return all.find(c=>c.keywords.includes('hazri'));
 const i=match(words);return i>=0?by(String(i)):all.find(c=>c.keywords.toLowerCase().includes(words))
 }
 function renderList(){
 $('wcFilters').replaceChildren();
 for(const [value,label] of [['all',L('सभी','All')],['stars',L('पसंदीदा','Favourites')],['recent',L('हाल के','Recent')]]){
 const b=button(label,()=>{filter=value;term=query.value='';renderList()});b.setAttribute('aria-pressed',value===filter);$('wcFilters').append(b)
 }
 const q=digits(term.trim()),found=identify(q);
 const rows=filter==='recent'?recents.map(k=>all.find(x=>x.key===k)).filter(Boolean):filter==='stars'?all.filter(x=>pins.includes(x.key)):all;
 list.replaceChildren();
 for(const c of rows){
 if(q&&c!==found&&![c.title,c.hint,c.keywords].join(' ').toLowerCase().includes(q))continue;
 const b=button('',()=>open(c),'wcContact');b.dataset.key=c.key;b.setAttribute('aria-current',selected===c.key);
 const text=el('span','wcText');text.append(el('strong','',c.title),el('small','',c.hint));b.append(avatar(c),text);
 if(pins.includes(c.key))b.insertAdjacentHTML('beforeend',g16('star'));
 list.append(b)
 }
 if(!list.childElementCount)list.append(el('p','wcEmpty',q?L('दूसरे शब्दों से खोजें।','Try a different search.'):filter==='stars'?L('चैट खोलकर ऊपर तारा दबाएं।','Open a chat and tap the star.'):L('कोई हाल की चैट नहीं।','No recent chats.')))
 }
 query.value=term;query.oninput=()=>{term=query.value;filter='all';renderList()};
 query.onkeydown=e=>{if(e.key==='Enter'){const c=identify(term);if(c){const text=term;open(c);input.value=text}}};
 function open(c){
 if(compact.matches&&!mobileOpen)history.pushState({eduChat:true},'',location.href);
 mobileOpen=true;selected=c.key;
 const id=legacy(c);if(id>=0){recent13=[id,...recent13.filter(i=>i!==id)].slice(0,6);store15('recent',recent13)}
 recents=[selected,...recents.filter(k=>k!==selected)].slice(0,12);store15('chatRecent',recents);
 renderList();draw()
 }
 function back(){mobileOpen=false;panel.classList.remove('wcOpen');list.querySelector('[aria-current=true]')?.focus({preventScroll:true})}
 const pop=()=>{if(panel.isConnected)back();else if(chat&&mobileOpen){mobileOpen=false;dashboard()}};
 if(chatHome.pop)window.removeEventListener('popstate',chatHome.pop);
 chatHome.pop=pop;window.addEventListener('popstate',pop);
 function bubble(str,mine=false){
 const node=el('div',mine?'wcBubble wcMine':'wcBubble',str);feed.append(node);return node
 }
 function launch(c,q=''){
 if(c.run)return c.run();
 if(c.i===5&&!/photo|image|फोटो|तस्वीर|jpg|jod|merge|जोड़|combine/.test(q))return pdf13(0);
 if(c.i===7)return schoolHub();
 if(c.i!=null)return go(c.i,q)
 }
 function inlineNotice(q,draft=null){
 feed.querySelector('.wcNotice')?.remove();
 const card=el('div','wcNotice');feed.append(card);notice(q,draft,card);
 if(!draft&&$('ezLength').value!=='range'&&$('ezDate').value&&(($('ezType').selectedIndex===1&&$('hrPick').value)||$('ezTime').value&&/subah|सुबह|शाम|दोपहर|shaam|sham|morning|evening|am\b|pm\b/.test(q)))$('ezForm').requestSubmit();
 feed.scrollTop=feed.scrollHeight
 }
 function reply(c,q){
 const wrap=bubble(c.key==='raya'?L('नमस्ते! मैं RAYA हूँ। नीचे कोई काम चुनें या लिखें, जैसे “कल सुबह 10 बजे PTM”।','Hi, I’m RAYA. Pick a task or type “PTM tomorrow at 10 am”.'):c.title+' · '+(!en&&tips[cardKeys[c.i]]||c.hint));
 const choices=el('div','wcChoices');wrap.append(choices);
 const add=(title,fn)=>choices.append(button(title,fn));
 if(c.key==='raya'){
 add('✦ RAYA Chat + Smart Tools',()=>smartStart());
 for(const i of [0,1,2,5,7])add(by(String(i)).title,()=>open(by(String(i))));
 add(L('समाचार बनाएँ','Newspaper maker'),()=>location.href='news.html');
 return
 }
 if(c.i===0){
 if(hw.test(q)){add(L('होमवर्क PDF बनाएं','Create homework PDF'),()=>homework(season(q)));return}
 add(q?L('विवरण जाँचें','Review details'):L('PTM सूचना','PTM notice'),()=>inlineNotice(q||'ptm'));
 add(L('छुट्टी का संदेश','Holiday notice'),()=>inlineNotice('holiday'));
 add(L('शीतकालीन अवकाश','Winter vacation'),()=>inlineNotice('winter'));
 add(L('ग्रीष्मकालीन अवकाश','Summer vacation'),()=>inlineNotice('summer'));
 add(L('होमवर्क PDF','Homework PDF'),()=>homework(season(q)));
 add(L('खुद लिखें','Write my own'),()=>edNotice());
 add(L('समाचार बनाएँ','Newspaper maker'),()=>location.href='news.html');
 if(saved())add(L('ड्राफ्ट खोलें','Resume draft'),()=>inlineNotice('',saved()))
 }else if(c.i===5){
 for(const [idx,h,e] of [[12,'फोटो से PDF','Photos to PDF'],[0,'PDF जोड़ें','Merge PDFs'],[1,'PDF अलग करें','Split PDF'],[13,'PDF से फोटो','PDF to images']])add(L(h,e),()=>pdf13(idx));
 add(L('सभी PDF विकल्प','All PDF options'),()=>pdf13())
 }else{
 add(L('खोलें','Open')+' · '+c.title,()=>launch(c,q));
 if(c.i===2)add(L('पुराना पेपर स्टूडियो','Classic paper studio'),()=>studio());
 if(c.i===3)for(const n of [2,4,6,15])add(n+' / A4',()=>go(3,n+' print'));
 }
 }
 function draw(){
 const c=by(selected);panel.classList.toggle('wcOpen',mobileOpen);
 const top=$('wcTitle'),text=el('div','wcText');
 text.append(el('strong','',c.title),el('small','',L('EduRaya · टूल सहायक','EduRaya · Tool assistant')));
 const backBtn=button('←',()=>{if(history.state?.eduChat)history.back();else back()},'wcBack');backBtn.setAttribute('aria-label',L('चैट सूची','Chat list'));
 const star=iconBtn('star',L('पसंदीदा','Favourite'),()=>{if(legacy(c)>=0)star13(legacy(c));pins=pins.includes(selected)?pins.filter(k=>k!==selected):[...pins,selected];store15('chatStars',pins);star.setAttribute('aria-pressed',pins.includes(selected));renderList()});
 star.setAttribute('aria-pressed',pins.includes(selected));
 top.replaceChildren(backBtn,avatar(c),text,star,button(L('साफ़ करें','Clear'),()=>{log.delete(selected);pending.delete(selected);draw()}));
 feed.replaceChildren(el('div','wcNote',L('EduRaya का चैट मोड · WhatsApp से जुड़ा नहीं है।','EduRaya chat mode · Not connected to WhatsApp.')));
 reply(c,'');
 for(const m of log.get(selected)||[])show(m);
 input.value=pending.get(selected)||'';feed.scrollTop=feed.scrollHeight
 }
 function show(m){
 bubble(m.text,true);
 if(m.key)reply(by(m.key),digits(m.text));
 else bubble(L('यह काम समझ नहीं आया। “रिज़ल्ट”, “PDF जोड़ें” या “PTM” लिखकर देखें।','Try “report cards”, “merge PDF” or “PTM”.'))
 }
 input.oninput=()=>pending.set(selected,input.value);
 form.onsubmit=e=>{
 e.preventDefault();const text=input.value.trim();if(!text)return;
 if(selected==='raya'&&!/^(pdf|notice|notices|homework|report card|paper|ptm)$/i.test(text)){pending.delete(selected);return smartStart(text)}
 const found=identify(text)|| (selected!=='raya'?by(selected):null);
 const m={text,key:found?.key};log.set(selected,[...(log.get(selected)||[]),m].slice(-10));
 pending.delete(selected);input.value='';show(m);
 if(found?.i===0&&!hw.test(digits(text))&&(holidayWords.test(text)||/कल|आज|tomorrow|today|\b(kal|aaj)\b/i.test(text)))inlineNotice(digits(text));
 feed.scrollTop=feed.scrollHeight
 };
 const Voice=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(Voice)form.append(iconBtn('mic',L('बोलें','Speak'),()=>{
 const r=new Voice(),key=selected;r.lang=en?'en-IN':'hi-IN';r.onresult=e=>{if(input.isConnected&&key===selected){input.value=e.results[0][0].transcript;input.oninput()}};
 r.onerror=()=>{bubble(L('आवाज़ नहीं मिली। लिखकर देखें।','Voice unavailable. Try typing.'));feed.scrollTop=feed.scrollHeight};r.start()
 }));
 const send=button('',null,'wcSend');send.type='submit';send.setAttribute('aria-label',L('भेजें','Send'));send.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 3l20 9-20 9 2-8 12-1-12-1Z"/></svg>';form.append(send);
 renderList();draw()
 }

 if($('desk16')&&new URLSearchParams(location.search).get('mode')==='chat'){
 chat=true;advanced=false;store15(chatKey,true);store15('advanced',false);
 const route=new URL(location.href);route.searchParams.delete('mode');history.replaceState(history.state,'',route.href)
 }
 // Shared print branding. Notice-only uploads stay in memory, independent of My school.
 const brand={custom:null,mood:-1,head:true,water:true,opacity:7};
 const moods=[['👍','शाबाश','Well done'],['😄','खुश','Happy'],['😢','उदास','Sad'],['🤞','शुभकामनाएँ','Good luck'],['👋','स्वागत','Welcome'],['🙏','नमस्ते','Namaste']];
 const stickerSheet='data:image/webp;base64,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';
 function mascot(i){
 const frame=document.createElement('span'),pic=new Image();
 frame.className='nlFace';pic.alt='';pic.src=stickerSheet;pic.decoding='sync';
 pic.style.left=-(i%3)*100+'%';pic.style.top=-Math.floor(i/3)*100+'%';frame.append(pic);return frame
 }
 function withMood(message){return brand.mood<0?message:message.trimEnd()+' '+moods[brand.mood][0]}
 const plainNotice=edMessage;
 edMessage=function(){return $('edText')?withMood(plainNotice()):plainNotice()};
 function chooseMood(panel,redraw){
 const row=panel.querySelector('.nlMoods'),clear=panel.querySelector('.nlNone');
 function choose(i){brand.mood=i;update();redraw()}
 function update(){Array.from(row.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===brand.mood)));clear.disabled=brand.mood<0}
 moods.forEach(([symbol,hi,en],i)=>{
 const b=document.createElement('button');b.type='button';b.append(mascot(i),symbol+' '+L(hi,en));
 b.onclick=()=>choose(brand.mood===i?-1:i);row.append(b)
 });
 clear.onclick=()=>choose(-1);update()
 }
 const logoSource=()=>brand.custom===null?badge16():brand.custom;
 function decorateSlip(slip,src){
 if(!src&&brand.mood<0)return;
 const name=slip.querySelector('strong');
 const image=cls=>{const img=new Image();img.className=cls;img.alt='';img.src=src;img.decoding='sync';return img};
 if(((src&&brand.head)||brand.mood>=0)&&name){
 const line=document.createElement('div');line.className='nlLine';
 name.before(line);if(src&&brand.head)line.append(image('nlBadge'));line.append(name);if(brand.mood>=0)line.append(mascot(brand.mood))
 }
 if(src&&brand.water){
 const bg=image('nlWater');bg.style.opacity=brand.opacity/100;slip.prepend(bg)
 }
 }
 const noticeSize=n=>({1:17,2:14,4:13,6:12,8:11,12:10,15:10})[n]||10;
 const renderNotice=edNoticePreview;
 edNoticePreview=function(printing=false){
 const target=$('edOutput');target.classList.add("nlPrint");target.dataset.count=edVal("edCopies");
 const ok=renderNotice(printing),out=$('edOutput'),src=logoSource();
 if(brand.mood<0&&(!src||(!brand.head&&!brand.water)))return ok;
 const sheet=out.querySelector('.v9sheet');if(!sheet)return ok;
 // Measure at the printed A4 scale rather than the phone preview's zoom.
 sheet.style.zoom='1';
 sheet.style.setProperty('--nlSize',(+edVal('edCopies')===1?16:+edVal('edCopies')<=6?10:7)+'mm');
 out.querySelectorAll('.v9slip').forEach(s=>decorateSlip(s,src));
 const overflow=v9Overflow(out);zoomSheet12();
 if(overflow){
 $('edWarn').textContent=L('इस लेआउट में पूरा संदेश नहीं आ रहा। पर्चियाँ या फ़ॉन्ट साइज़ कम करें।','The notice does not fit. Reduce copies or font size.');
 $('edWarn').className='v9warn';return false
 }
 return ok
 };
 function logoPanel(advanced){
 const panel=document.createElement('div');panel.className='nlBox noPrint span2';
 panel.innerHTML=`<div class="nlTop"><b>${L('स्कूल लोगो','School logo')}</b>
 <label class="nlFile">${L('लोगो चुनें','Choose logo')}<input type="file" accept="image/png,image/jpeg,image/webp" aria-label="School logo"></label></div>
 <div class="nlSettings"><label><input type="checkbox" class="nlHeader"> ${L('हेडर में छोटा लोगो','Small header logo')}</label>
 <label><input type="checkbox" class="nlBackground"> ${L('बैकग्राउंड लोगो','Background watermark')}</label></div>
 <label class="nlSlider">${L('लोगो की गहराई','Watermark opacity')} <input type="range" min="2" max="18" step="1" aria-label="Watermark opacity"><output></output></label>
 <div class="nlTop"><b>${L('इमोजी और स्टिकर','Emoji & sticker')}</b><button class="nlNone" type="button">${L('स्टिकर हटाएँ','Remove sticker')}</button></div>
 <div class="nlMoods"></div><small>${L('प्रिंट में स्टिकर और WhatsApp पर उसका इमोजी जाएगा।','Print shows the character. WhatsApp uses its emoji.')}</small>
 <div class="nlSample" hidden></div>
 <div class="nlTop"><button type="button" class="nlRestore">${L('स्कूल का सेव लोगो','Use saved school logo')}</button>
 <button type="button" class="nlRemove">${L('लोगो हटाएं','Remove logo')}</button></div>
 <small role="status"></small>`;
 const get=q=>panel.querySelector(q),file=get('input[type=file]'),header=get('.nlHeader'),water=get('.nlBackground'),slider=get('input[type=range]'),sample=get('.nlSample'),status=get('small[role=status]');chooseMood(panel,redraw);
 function redraw(){
 const src=logoSource();header.checked=brand.head;water.checked=brand.water;slider.value=brand.opacity;
 get('output').textContent=brand.opacity+'%';get('.nlSlider').hidden=!brand.water;
 get('.nlRestore').hidden=!badge16()||brand.custom===null;
 get('.nlRemove').hidden=!src;
 status.textContent=src?L('लोगो प्रिंट और PDF में दिखेगा। WhatsApp पर केवल टेक्स्ट जाएगा।','Logo settings apply to print and PDF. WhatsApp shares text only.'):L('PNG, JPG या WebP · अधिकतम 5 MB','PNG, JPG or WebP · up to 5 MB');
 if(advanced){edNoticePreview();return}
 sample.hidden=brand.mood<0&&(!src||(!brand.head&&!brand.water));
 if(!sample.hidden){
 const school=document.createElement('strong'),title=document.createElement('b'),text=document.createElement('div');
 school.textContent=$('ezSchool').value.trim()||L('विद्यालय','School');
 title.textContent=$('ezType').selectedOptions[0].textContent;
 text.textContent=$('ezReview').hidden?L('यहाँ आपका संदेश दिखेगा।','Your message will appear here.'):$('ezBody').value;
 sample.replaceChildren(school,title,text);decorateSlip(sample,src)
 }
 }
 header.onchange=()=>{brand.head=header.checked;redraw()};
 water.onchange=()=>{brand.water=water.checked;redraw()};
 slider.oninput=()=>{brand.opacity=+slider.value;get('output').textContent=brand.opacity+'%';app.querySelectorAll('.nlWater').forEach(img=>img.style.opacity=brand.opacity/100)};
 get('.nlRemove').onclick=()=>{brand.custom='';redraw()};
 get('.nlRestore').onclick=()=>{brand.custom=null;redraw()};
 file.onchange=async()=>{
 const f=file.files[0];if(!f)return;file.value='';
 if(f.size>5000000||!['image/png','image/jpeg','image/webp'].includes(f.type)){
 status.textContent=L('5 MB तक का PNG, JPG या WebP चुनें।','Choose a PNG, JPG or WebP up to 5 MB.');return
 }
 file.disabled=true;status.textContent=L('लोगो लोड हो रहा है…','Loading logo…');
 try{
 const bitmap=await createImageBitmap(f),ratio=Math.min(1,640/Math.max(bitmap.width,bitmap.height)),c=document.createElement('canvas');
 c.width=Math.max(1,Math.round(bitmap.width*ratio));c.height=Math.max(1,Math.round(bitmap.height*ratio));
 c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);bitmap.close();
 const ready=new Image();ready.src=c.toDataURL('image/png');await ready.decode();
 if(!panel.isConnected)return;brand.custom=ready.src;
 if(!brand.head&&!brand.water)brand.head=brand.water=true;
 redraw()
 }catch{status.textContent=L('यह फोटो नहीं खुली। दूसरी चुनें।','Unable to open this image. Choose another.')}
 finally{file.disabled=false}
 };
 panel.refreshLogo=redraw;redraw();return panel
 }
 const schoolDialog=$('my16');
 if(schoolDialog)schoolDialog.addEventListener('close',()=>{app.querySelector('.nlBox')?.refreshLogo()});

 const originalEditor=edNotice,originalTemplate=v9NoticeTemplate;
 edNotice=function(){
 originalEditor();addVacationOptions()
 };
 function addVacationOptions(){
 const select=app.querySelector('select[onchange*="v9NoticeTemplate"]');
 if(!select)return;
 for(const [value,label] of [['winter','Winter vacation / शीतकालीन अवकाश'],['summer','Summer vacation / ग्रीष्मकालीन अवकाश'],['homework','Vacation homework / गृहकार्य PDF']])select.add(new Option(label,value));
 const tools=el('div','ezRow');tools.className='row12 span2 noPrint';
 tools.append(button('हिन्दी + English',()=>{
 if($('edText').value.trim()&&!confirm(L('नई द्विभाषी सूचना खोलें? मौजूदा संदेश हट जाएगा।','Start a bilingual notice and replace this message?')))return;
 const school=$('edSchool').value,topic=select.value;
 notice((/holiday/.test(topic)?'holiday':'ptm')+' bilingual');$('ezSchool').value=school
 }),button('Holiday dates / छुट्टी',()=>v9NoticeTemplate('holiday-hi')),button('Homework PDF',()=>v9NoticeTemplate('homework')));
 select.closest('label').after(tools,logoPanel(true));
 $('edSize').step='0.5';
 $('edCopies').addEventListener('change',()=>{$('edSize').value=noticeSize(edVal('edCopies'));edNoticePreview()})
 };
 v9NoticeTemplate=function(type){
 if(!['winter','summer','holiday','holiday-hi','homework'].includes(type))return originalTemplate(type);
 if($('edText')?.value.trim()&&!confirm(L('वर्तमान संदेश छोड़कर आगे बढ़ें?','Leave the current message?')))return;
 const school=$('edSchool')?.value||school16();
 if(type==='homework')return homework('',{school,lang:+en});
 notice(type+(type==='holiday'?' english':type==='holiday-hi'?' hindi':''));
 $('ezSchool').value=school
 };
 if($('edText'))addVacationOptions();
 const officeLink=document.createElement('a');officeLink.href='letterhead.html';officeLink.className='noPrint officeLink';officeLink.textContent='SLC · '+L('लेटरहेड','Letterhead');
 const officeStyle=document.createElement('style');officeStyle.textContent='.officeLink{display:inline-block;background:#09665b;color:white!important;text-decoration:none;border-radius:10px;padding:8px 10px;font:600 13px system-ui;white-space:nowrap}@media(max-width:650px){.v9headerRight .officeLink{font-size:11px;padding:6px}}@media(max-width:445px){header .v9brand{font-size:0!important}.v9headerRight{gap:3px!important}header #install15{font-size:11px!important;padding:5px!important}}.wcHead strong{font-size:18px}.wcHead .officeLink{font-size:11px;padding:6px}@media print{.officeLink{display:none!important}}';document.head.append(officeStyle);
 const shortcut=officeLink.cloneNode();shortcut.href='smart.html';shortcut.textContent='✦ RAYA';shortcut.classList.add('rayaQuick');document.querySelector('.v9headerRight')?.prepend(shortcut);
 officeStyle.textContent+='@media(max-width:780px){header .rayaQuick{display:none!important}}';
 document.querySelector(".v9brand")?.setAttribute("aria-label","EduRaya");document.querySelector(".v9headerRight")?.prepend(officeLink);
 function addLinks(){for(const id of ['formL','ezForm','edText','wcModes']){
 const host=$(id);if(!host||host.dataset.office)continue;
 host.dataset.office='1';const a=officeLink.cloneNode(true);if(id!=='wcModes'){const news=a.cloneNode();news.href='news.html';news.style.margin='4px';news.textContent=L('समाचार','News maker');if(id==='edText')host.closest('label').before(news);else host.prepend(news)}if(id==='edText')host.closest('label').before(a);else host.prepend(a)
 }}
 new MutationObserver(addLinks).observe(app,{subtree:true,childList:true});addLinks();
 const paramsR=new URLSearchParams(location.search),direct=paramsR.get('tool');
 const quickR={mergepdf:()=>pdf13(0),splitpdf:()=>pdf13(1),smallpdf:()=>pdf13(14),cutout:()=>bg13(),scan:()=>studio()};
 if(Object.hasOwn(quickR,direct)){quickR[direct]();return}
 if(direct==='raya-notice'){
 const pt=paramsR.get('kind')==='ptm';
 notice(pt?'ptm':'holiday hindi');
 $('ezOut').selectedIndex=({both:2,hi:0,en:1}[paramsR.get('lang')]||0);
 $('ezDate').value=paramsR.get('day')||'';$('ezDate').dispatchEvent(new Event('input',{bubbles:true}));
 if(pt)$('ezTime').value=paramsR.get('time')||'';
 if($('ezForm').checkValidity()){
 $('ezForm').requestSubmit();
 try{const content=sessionStorage.getItem('rayaPrint');sessionStorage.removeItem('rayaPrint');if(content){$('ezBody').value=content;$('ezBody').dispatchEvent(new Event('input',{bubbles:true}))}}catch{}
 }
 return
 }

 if(['holiday','winter','summer'].includes(direct)){notice(direct);const u=new URL(location.href);u.searchParams.delete('tool');history.replaceState(history.state,'',u.href)}
 else if($('desk16'))dashboard()
})();
