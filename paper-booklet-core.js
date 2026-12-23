/* EduRaya Paper & Booklet – deterministic source-only selection and A-series imposition. */
(function(root){
'use strict';
const normalize=s=>String(s).normalize('NFC').replace(/\s+/g,' ').trim();
const int=(v,min,max,label)=>{const n=Number(v);if(!Number.isInteger(n)||n<min||n>max)throw Error(label+' must be a whole number from '+min+' to '+max+'.');return n};
const difficulty=['Easy','Easy to Moderate','Moderate'];
const defaults=()=>[{name:'Section A',type:'MCQ / Fill in the blanks',marks:1,count:20,ors:0},{name:'Section B',type:'Short answer',marks:2,count:6,ors:0},{name:'Section C',type:'Answer the following',marks:3,count:6,ors:2},{name:'Section D',type:'Long answer',marks:5,count:6,ors:2}];
function sectionsValid(list,target){if(!list.length||list.length>12)throw Error('Add between 1 and 12 sections.');let s=list.map((x,i)=>({name:String(x.name).trim()||'Section '+(i+1),type:String(x.type||'').trim(),marks:int(x.marks,1,100,'Marks per question'),count:int(x.count,1,100,'Question count'),ors:int(x.ors,0,+x.count,'OR choices')}));let total=s.reduce((a,x)=>a+x.marks*x.count,0);if(total!==Number(target))throw Error('Section total is '+total+' marks; expected '+target+'. Adjust the section counts or total marks.');return s}
function blocks(raw,format,exerciseOnly){
 let lines=String(raw).replace(/\r\n?/g,'\n').split('\n'),out=[],current=null,inExercise=false;
 const isExercise=l=>/^\s*(?:(?:chapter\s+\d+\s*[:–-]\s*)?(?:revision\s+exercise|exercise|अभ्यास(?:\s+प्रश्न)?|पुनरावृत्ति\s+अभ्यास))(?:\s*[:.\-–]?\s*[\d.०-९A-Z]*)?\s*$/i.test(l);
 const isBoundary=l=>/^\s*(?:chapter\b|unit\b|worked examples?\b|examples?\b|summary\b|solutions?\b|answer key\b|answers\b|activities\b|activity\b|अध्याय\b|उदाहरण\b|उत्तर\b)/i.test(l);
 const num=l=>/^\s*(?:Q(?:uestion)?\s*)?[\d०-९]{1,3}[.)]\s+/i.test(l);
 function commit(){if(current&&current.text.trim())out.push(current);current=null}
 for(let l of lines){if(isExercise(l)){commit();inExercise=true;continue}if(isBoundary(l)){commit();inExercise=false;continue}if(exerciseOnly&&!inExercise)continue;if(!l.trim()) {if(format==='lines')continue;if(format==='blocks')commit();else if(current)current.text+='\n';continue}
  if(format==='lines'){out.push({text:l,exercise:inExercise});continue}
  if(format==='numbered'&&num(l)){commit();current={text:l,exercise:inExercise};continue}
  if(format==='numbered'&&!current)continue;
  if(!current)current={text:l,exercise:inExercise};else current.text+='\n'+l;
 }commit();return out.map(q=>({...q,text:q.text.replace(/\n+$/,'')}));
}
function canonical(x){return normalize(x.text)}
function overlap(a,b){const set=new Set(a.flatMap(s=>s.slots.flat().map(canonical)));const all=b.flatMap(s=>s.slots.flat().map(canonical));return {common:all.filter(x=>set.has(x)).length,total:all.length,pct:all.length?all.filter(x=>set.has(x)).length/all.length*100:0}}
function generate(sections,bank,opts={}){
 const cfg=sectionsValid(sections,opts.total),dual=!!opts.dual,rate=int(opts.similarity??45,0,100,'Similarity'),strict=!!opts.strict,diff=opts.difficulty;
 const seen=new Set();let pools=cfg.map((s,i)=>bank.filter(q=>Number(q.section)===i&&q.text.trim()&&(!strict||q.verified===true)&&q.difficulty===diff).filter(q=>{let k=canonical(q);if(seen.has(k))return false;seen.add(k);return true}));
 const info=cfg.map((s,i)=>{let n=s.count+s.ors,m=pools[i].length;if(m<n)throw Error(s.name+' needs '+n+' eligible distinct questions (including '+s.ors+' OR choices); only '+m+' available. Review section, difficulty and exercise verification.');return {n,min:Math.max(0,2*n-m),max:n}});
 const total=info.reduce((a,x)=>a+x.n,0),desired=Math.round(total*rate/100),min=info.reduce((a,x)=>a+x.min,0);
 if(dual&&desired<min)throw Error('Insufficient distinct questions for '+rate+'% similarity. Minimum possible is '+Math.ceil(min/total*100)+'%. Add '+(min-desired)+' more eligible questions in sections with limited alternatives, or increase similarity.');
 let shared=info.map(x=>x.min),remaining=desired-min;
 if(dual)while(remaining>0){let ix=-1,best=-Infinity;info.forEach((x,i)=>{if(shared[i]<x.max){let score=x.n*rate/100-shared[i];if(score>best){best=score;ix=i}}});if(ix<0)throw Error('Cannot distribute similarity.');shared[ix]++;remaining--}
 const copy=q=>({id:q.id,text:q.text,difficulty:q.difficulty,verified:q.verified,sourceText:q.text,visual:q.visual?JSON.parse(JSON.stringify(q.visual)):null});
 const shuffle=a=>{let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor((opts.rng||Math.random)()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
 let A=[],B=[];cfg.forEach((s,i)=>{let pool=shuffle(pools[i]),n=info[i].n,similar=shared[i];let a=pool.slice(0,n),b=shuffle([...a.slice(0,similar),...pool.slice(n,n+n-similar)]);
 const build=items=>{let pos=0;return {...s,slots:Array.from({length:s.count},(_,j)=>Array.from({length:j>=s.count-s.ors?2:1},()=>copy(items[pos++])))}};
 A.push(build(a));if(dual)B.push(build(b))});return {A,B:dual?B:null,stats:dual?overlap(A,B):null}
}
function imposition(count,backOrder="requested"){int(count,1,400,'Logical page count');let n=Math.ceil(count/4)*4,sides=[];for(let i=0;i<n/4;i++){sides.push([n-2*i,1+2*i],backOrder==="standard"?[2+2*i,n-1-2*i]:[n-1-2*i,2+2*i])}return {padded:n,sides}}
function validatePaper(paper,target,strict){if(!paper)throw Error('Generate a paper first.');let total=0,seen=new Set();for(const s of paper){if(!s.slots.length)throw Error(s.name+' has no questions.');total+=s.slots.length*s.marks;for(const slot of s.slots){if(slot.length<1||slot.length>2)throw Error('Each question must have one or two choices.');for(const q of slot){if(!q.text.trim())throw Error('A question is empty.');if(strict&&(!q.verified||q.text!==q.sourceText))throw Error('Exact mode: a question was changed or is not verified.');let key=canonical(q);if(seen.has(key))throw Error('A duplicate question appears within this set.');seen.add(key)}}}if(total!==Number(target))throw Error('This set now totals '+total+' marks, not '+target+'. Restore or adjust questions.');return total}
const api={normalize,difficulty,defaults,sectionsValid,blocks,generate,overlap,imposition,validatePaper};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PaperCore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
