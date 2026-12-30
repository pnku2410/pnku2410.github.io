const VERSION="duty-auto-2",files=["timetable.html","dashboard-v2.js","school-page.html","daily-prompts.json","ai-prompt-studio.html","ai-trends.js","smart.html","raya-worker.js","news.html","letterhead.html","vacation-homework.html","paper-booklet.html","paper-booklet.css","paper-booklet-core.js","paper-booklet-render.js","paper-booklet.js","fonts/latin-regular.woff","fonts/latin-bold.woff","fonts/hindi-regular.woff","fonts/hindi-bold.woff","fonts/odia-regular.woff","fonts/odia-bold.woff","upgrade19.js","upgrade19.css","report-card-maker.html","print-master.html","icon-192.png","t6.webp", "manifest.webmanifest", "t2.webp", "t8.webp", "t3.webp", "readerData.mjs", "icon.png", "pdf-tools.js", "upgrade18.css", "t12.webp", "t20.webp", "t15.webp", "premium-birthday.js", "notice-maker.html", "t18.webp", "t24.webp", "t14.webp", "print-master.js", "t17.webp", "class-8.html", "t22.webp", "report-cards.js", "t9.webp", "t7.webp", "t5.webp", "t19.webp", "t1.webp", "t4.webp", "t16.webp", "t23.webp", "workerData.mjs", "index.html", "t13.webp", "t21.webp", "birthday.html", "questions.js", "question-paper.html", "t11.webp", "t10.webp", "t0.webp", "mascot/notice.webp", "mascot/birthday.webp", "mascot/paper.webp", "mascot/report.webp", "mascot/pdf.webp", "mascot/print.webp"];
const root=self.registration.scope,prefix='er16:'+root+':',key=prefix+VERSION
const urls=files.map(f=>new URL(f,root).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['timetable.html','dashboard-v2.js','ai-trends.js','daily-prompts.json','school-page.html','vacation-homework.html','index.html','manifest.webmanifest','upgrade18.css','upgrade19.css','upgrade19.js','report-cards.js'].map(f=>new Request(new URL(f,root),{cache:'reload'}))).then(()=>self.skipWaiting()))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
for(let k of await caches.keys())if(k.startsWith(prefix)&&k!==key)await caches.delete(k)
await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
let r=e.request,u=new URL(r.url)
if(r.method!=='GET'||!u.href.startsWith(root))return
let page=u.origin+u.pathname
if(page===root||page===root+'index.html')page=root+'index.html'
if(!urls.includes(page))return
e.respondWith((async()=>{let c=await caches.open(key),hit=await c.match(page),fresh=r.mode==='navigate'||['dashboard-v2.js','ai-trends.js','daily-prompts.json','report-cards.js','upgrade19.js','upgrade19.css','print-master.js','paper-booklet.css','paper-booklet-core.js','paper-booklet-render.js','paper-booklet.js'].some(f=>page===root+f);if(hit&&!fresh)return hit
let reply;try{reply=await fetch(new Request(page,{cache:fresh?'no-cache':'default'}))}catch(err){if(hit)return hit;throw err}if(!reply.ok&&hit)return hit;if(reply.ok&&reply.type==='basic')try{await c.put(page,reply.clone())}catch{}return reply})())
})
