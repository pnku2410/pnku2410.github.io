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
