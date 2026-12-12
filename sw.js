// 离线缓存：网页文件在安装时缓存；7.6 MB 的解析引擎由页面下载完后自己存入 step-engine 缓存，避免重复下载
const V='step-viewer-v5';
const FILES=['./','index.html','vendor.js','occt-import-js.js','cad2d.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=V&&!k.startsWith('step-engine')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok&&!r.url.endsWith('.wasm')){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})))});
