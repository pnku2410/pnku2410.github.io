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
 function clearSession(){Object.assign(brand,{custom:null,head:true,water:true,opacity:7});log.clear();pending.clear();try{sessionStorage.removeItem(sessionKey);sessionStorage.removeItem('eduVacationWork1');sessionStorage.removeItem('eduVacationTransfer')}catch{}}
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
 if(advanced){classic();addSwitch();return}
 nav16++;clearInterval(clock);clearInterval(debateClock);v9Active(0);
 app.innerHTML=`<section class="ez" lang="${en?'en':'hi'}">
 <div class="ezToolbar"><button id="ezLang">${L('English','हिन्दी')}</button><button id="ezMode">Advanced</button></div>
 <div class="ezHero"><div class="ezHello"><img width="54" height="54" alt="" src="${rayaPortrait}"><div><b>${L('नमस्ते, मैं हूँ RAYA','Hello, I’m RAYA')}</b><h1>${L('आज क्या करना है?','What would you like to do?')}</h1></div></div>
 <form id="ezSearch"><input id="ezQ" type="search" autocomplete="off" aria-label="${L('काम खोजें','Find a task')}" placeholder="${L('जैसे, kal 10 baje PTM','Try “PTM tomorrow at 10 am”')}"><button type="button" id="ezMic" aria-label="${L('बोलकर खोजें','Voice search')}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg></button><button class="ezPrimary">${L('खोजें','Go')} →</button></form>
 <div id="ezExamples" class="ezRow"></div><div id="ezStatus" role="status"></div></div>
 <div id="ezOptions" class="ezRow"></div><div id="ezGrid"></div><div id="ezRecent" class="ezRow"></div></section>`;
 $('ezMode').parentNode.prepend(chatButton());$('ezMode').onclick=mode;$('ezLang').onclick=()=>{en=!en;store15('easyLang',en?'en':'hi');dashboard()};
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
 <label>${L('संदेश की भाषा','Message language')}<select id="ezOut"><option>हिन्दी</option><option>English</option></select></label>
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
 </div><p id="ezHint" role="status"></p>
 <button class="ezPrimary">${L('संदेश देखें','Review message')} →</button></form>
 <section id="ezReview" hidden><h2>${L('भेजने से पहले जाँचें','Check before sharing')}</h2><p id="ezSummary"></p><p id="hrReview" hidden></p>
 <textarea rows="6" id="ezBody" aria-label="${L('संदेश बदलें','Edit message')}"></textarea>
 <div class="ezRow" id="ezActions"></div><p role="status" id="ezFeedback"></p></section></section>`;
 window.scrollTo(0,0);
 $('ezBack').onclick=()=>host===app?dashboard():host.remove();if(host!==app)$('ezBack').textContent=L('बंद करें','Close');$('ezClassic').onclick=()=>edNotice();
 $('ezType').selectedIndex=season(q)==='winter'?2:season(q)==='summer'?3:holiday?1:0;
 $('ezLength').value=season(q)?'range':'one';$('ezOut').selectedIndex=/english|अंग्रेजी/.test(q)?1:/hindi|हिंदी/.test(q)?0:+en;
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
 const occasionName=()=>occasions[$('ezDate').value]?.[$('ezOut').selectedIndex]||'';
 function syncReason(){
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
 reason.value='';$('ezReopen').value='';update();save();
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
 $('ezType').onchange=()=>{$('ezPlace').value='';$('ezLength').value=kind()?'range':'one';update();save()};
 $('ezLength').onchange=update;
 for(const id of ['ezDate','ezEnd','ezReopen'])$(id).oninput=validateDates;
 $('ezHomework').onclick=()=>{
 if($('ezType').selectedIndex&&($('ezEnd').validity.customError||$('ezReopen').validity.customError||(ranged()&&($('ezDate').value||$('ezEnd').value)&&!$('ezForm').checkValidity()))){$('ezForm').reportValidity();return}
 save();homework(kind(),{school:$('ezSchool').value,lang:$('ezOut').selectedIndex,from:$('ezType').selectedIndex?$('ezDate').value:'',to:ranged()?$('ezEnd').value:'',one:!!$('ezType').selectedIndex&&!ranged()})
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
 const h=$('ezType').selectedIndex,eng=$('ezOut').selectedIndex,where=$('ezPlace').value.trim(),school=$('ezSchool').value.trim();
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
 const full=()=>[school,title,body.value.trim()].filter(Boolean).join('\n\n');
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
 const fields=['ezType','ezOut','ezSchool','ezDate','ezTime','ezPlace','ezLength','ezEnd','ezReopen'];
 form.addEventListener('input',save);form.addEventListener('change',save);body.oninput=save;
 if([6,fields.length].includes(draft?.values?.length)){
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
 let chat=read15(chatKey,false)===true,selected='raya',filter='all',term='',mobileOpen=false;
 const log=new Map(),pending=new Map();
 const compact=matchMedia('(max-width:760px)');
 function changeChat(on,pro=false){
 chat=on;advanced=pro;store15(chatKey,on);store15('advanced',pro);mobileOpen=false;dashboard()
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
 const list=$('wcContacts'),query=$('wcQuery'),input=$('wcInput'),feed=$('wcLog'),form=$('wcCompose');
 const iconBtn=(icon,label,fn)=>{const b=button('',fn,'wcIcon');b.title=label;b.setAttribute('aria-label',label);b.innerHTML=g16(icon);return b};
 $('wcModes').append(button(en?'हिन्दी':'English',()=>{en=!en;store15('easyLang',en?'en':'hi');chatHome()}),iconBtn('moon',L('थीम बदलें','Toggle theme'),()=>toggle15()));
 $('wcBottom').append(button(L('आसान मोड','Easy mode'),()=>changeChat(false)),button('Advanced',()=>changeChat(false,true)),button(L('मेरा स्कूल','My school'),()=>settings16()));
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
 for(const i of [0,1,2,5,7])add(by(String(i)).title,()=>open(by(String(i))));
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
 const brand={custom:null,head:true,water:true,opacity:7};
 const logoSource=()=>brand.custom===null?badge16():brand.custom;
 function decorateSlip(slip,src){
 if(!src)return;
 const name=slip.querySelector('strong');
 const image=cls=>{const img=new Image();img.className=cls;img.alt='';img.src=src;img.decoding='sync';return img};
 if(brand.head&&name){
 const line=document.createElement('div');line.className='nlLine';
 name.before(line);line.append(image('nlBadge'),name)
 }
 if(brand.water){
 const bg=image('nlWater');bg.style.opacity=brand.opacity/100;slip.prepend(bg)
 }
 }
 const noticeSize=n=>({1:17,2:14,4:13,6:12,8:11,12:10,15:10})[n]||10;
 const renderNotice=edNoticePreview;
 edNoticePreview=function(printing=false){
 const target=$('edOutput');target.classList.add("nlPrint");target.dataset.count=edVal("edCopies");
 const ok=renderNotice(printing),out=$('edOutput'),src=logoSource();
 if(!src||(!brand.head&&!brand.water))return ok;
 const sheet=out.querySelector('.v9sheet');if(!sheet)return ok;
 // Measure at the printed A4 scale rather than the phone preview's zoom.
 sheet.style.zoom='1';
 sheet.style.setProperty('--nlSize',(+edVal('edCopies')===1?16:+edVal('edCopies')<=6?10:7)+'mm');
 out.querySelectorAll('.v9slip').forEach(s=>decorateSlip(s,src));
 const overflow=v9Overflow(out);zoomSheet12();
 if(overflow){
 $('edWarn').textContent=L('लोगो के साथ पूरा संदेश नहीं आ रहा। पर्चियाँ या फ़ॉन्ट साइज़ कम करें।','The logo and message do not fit. Reduce copies or font size.');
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
 <div class="nlSample" hidden></div>
 <div class="nlTop"><button type="button" class="nlRestore">${L('स्कूल का सेव लोगो','Use saved school logo')}</button>
 <button type="button" class="nlRemove">${L('लोगो हटाएं','Remove logo')}</button></div>
 <small role="status"></small>`;
 const get=q=>panel.querySelector(q),file=get('input[type=file]'),header=get('.nlHeader'),water=get('.nlBackground'),slider=get('input[type=range]'),sample=get('.nlSample'),status=get('small');
 function redraw(){
 const src=logoSource();header.checked=brand.head;water.checked=brand.water;slider.value=brand.opacity;
 get('output').textContent=brand.opacity+'%';get('.nlSlider').hidden=!brand.water;
 get('.nlRestore').hidden=!badge16()||brand.custom===null;
 get('.nlRemove').hidden=!src;
 status.textContent=src?L('लोगो प्रिंट और PDF में दिखेगा। WhatsApp पर केवल टेक्स्ट जाएगा।','Logo settings apply to print and PDF. WhatsApp shares text only.'):L('PNG, JPG या WebP · अधिकतम 5 MB','PNG, JPG or WebP · up to 5 MB');
 if(advanced){edNoticePreview();return}
 sample.hidden=!src||(!brand.head&&!brand.water);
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
 tools.append(button('Holiday dates / छुट्टी',()=>v9NoticeTemplate('holiday-hi')),button('Homework PDF',()=>v9NoticeTemplate('homework')));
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
 const direct=new URLSearchParams(location.search).get('tool');
 if(['holiday','winter','summer'].includes(direct)){notice(direct);const u=new URL(location.href);u.searchParams.delete('tool');history.replaceState(history.state,'',u.href)}
 else if($('desk16'))dashboard()
})();
