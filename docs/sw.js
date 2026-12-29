// Generado por construir.js. Guarda la app entera y responde sin red.
const V='linea-d40fb4cb4b',F=["./","index.html","estilo.css","app.js","reportes.js","indice.js","pwa.js","manifest.webmanifest","l/angular.json","l/diseno.json","l/htmlcss.json","l/js.json","l/php.json","l/sql.json","l/tools.json","fuentes/figtree-400.woff2","fuentes/figtree-600.woff2","fuentes/figtree-800.woff2","fuentes/mono-500.woff2","iconos/192.png","iconos/512.png","iconos/maskable.png"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('linea-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?c.match('./'):Response.error()))))});
