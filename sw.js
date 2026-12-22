const VERSION="54ca3fa6646e",files=["icon-192.png","t6.webp", "manifest.webmanifest", "t2.webp", "t8.webp", "t3.webp", "readerData.mjs", "icon.png", "pdf-tools.js", "upgrade18.css", "t12.webp", "t20.webp", "t15.webp", "premium-birthday.js", "notice-maker.html", "t18.webp", "t24.webp", "t14.webp", "print-master.js", "t17.webp", "class-8.html", "t22.webp", "report-cards.js", "t9.webp", "t7.webp", "t5.webp", "t19.webp", "t1.webp", "t4.webp", "t16.webp", "t23.webp", "workerData.mjs", "index.html", "t13.webp", "t21.webp", "birthday.html", "questions.js", "question-paper.html", "t11.webp", "t10.webp", "t0.webp", "mascot/notice.webp", "mascot/birthday.webp", "mascot/paper.webp", "mascot/report.webp", "mascot/pdf.webp", "mascot/print.webp"];
const root=self.registration.scope,prefix='er16:'+root+':',key=prefix+VERSION
const urls=files.map(f=>new URL(f,root).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['index.html','manifest.webmanifest','upgrade18.css']))))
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
e.respondWith((async()=>{let c=await caches.open(key),hit=await c.match(page);if(page===root+'index.html'){try{let fresh=await fetch(page,{cache:'no-cache'});if(fresh.ok){await c.put(page,fresh.clone());return fresh}}catch{}if(hit)return hit}if(hit)return hit
let reply=await fetch(page);if(reply.ok&&reply.type==='basic')try{await c.put(page,reply.clone())}catch{}return reply})())
})
