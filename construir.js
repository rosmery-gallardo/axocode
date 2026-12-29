// Junta todo y genera la app. Uso: node construir.js  (docs/, para GitHub Pages) · node construir.js claude <carpeta>
const fs=require('fs'),path=require('path'),crypto=require('crypto'),{PARADAS:P,LINEAS:L}=require('./contenido/niveles.js');
process.chdir(__dirname);
const claude=process.argv[2]=='claude',D=path.resolve(claude?process.argv[3]:'docs'),lee=f=>fs.readFileSync(f,'utf8'),pon=(f,t)=>{fs.mkdirSync(path.dirname(path.join(D,f)),{recursive:true});fs.writeFileSync(path.join(D,f),t)};
fs.rmSync(D,{recursive:true,force:true});
const tema=lee('fuente/estilo/tema.css'),color=n=>tema.match(new RegExp('--'+n+':(#\\w+)'))[1];
// Contenido: un índice ligero y un archivo por línea, que se pide cuando hace falta
const B=Object.fromEntries(P.map(p=>[p.id,p])),TABLAS=require('./contenido/tablas.js'),tablas=n=>n&&n.map(x=>({n:x,...TABLAS[x]}));
for(const l of L)pon(`l/${l.id}.json`,'[\n'+l.p.map(i=>{const{id,idea,tr,ex,ca,cu,pr,logro,tru,or,corto,tb}=B[i];return JSON.stringify({id,idea,cu,pr,logro,tru,or,corto,tb:tablas(tb),tr,ex:ex.map(({q,t,c,o,a,f,w,pre,nv,tr,pi,alt,tb})=>({t,nv,q,c,o,a,f,w,pre,alt,tr,pi,tb:tablas(tb)})),ca})}).join(',\n')+'\n]');
pon('indice.js','const LINEAS='+JSON.stringify(L.map(l=>({...l,p:l.p.map(i=>({id:i,n:B[i].n,sub:B[i].sub}))})),null,1)+';\n');
// Estilo: tema.css + estilos.css en un solo archivo, sin comentarios
pon('estilo.css',((claude?'':lee('fuente/fuentes/fuentes.css').replace(/url\(["']?(?:\.\/)?/g,m=>m+'fuentes/'))+tema+lee('fuente/estilo/estilos.css')).replace(/\/\*[\s\S]*?\*\//g,'').replace(/\n\s*\n/g,'\n'));
for(const f of['app.js','reportes.js',...(claude?[]:['pwa.js'])])pon(f,lee('fuente/'+f));
const cab=claude?lee('fuente/cabecera-claude.html'):lee('fuente/cabecera-github.html').replace('{{color}}',color('principal-fuerte'));
pon('index.html',lee('fuente/plantilla.html').replace('{{cabecera}}',()=>cab.trim()).replace('{{pie}}',claude?"<script>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800&family=JetBrains+Mono:wght@500&display=swap';document.head.append(l)}</script>":'<script src="pwa.js"></script>').replace(/\{\{imagen:(\w+)\}\}/g,(_,n)=>lee(`imagenes/${n}.svg`).trim()));
if(!claude){
 for(const d of['fuentes','iconos'])fs.cpSync(d=='iconos'?'imagenes/iconos':'fuente/fuentes',path.join(D,d),{recursive:true,filter:f=>!f.endsWith('.css')});
 fs.copyFileSync('imagenes/vista-previa.png',path.join(D,'vista-previa.png')); // imagen al compartir el enlace
 pon('.nojekyll','');pon('manifest.webmanifest',lee('fuente/manifest.json').replaceAll('{{color}}',color('principal-fuerte')));
 const F=['index.html','estilo.css','app.js','reportes.js','indice.js','pwa.js','manifest.webmanifest',...['l','fuentes','iconos'].flatMap(d=>fs.readdirSync(path.join(D,d)).map(f=>d+'/'+f))];
 const h=crypto.createHash('sha256');F.forEach(f=>h.update(fs.readFileSync(path.join(D,f))));const v=h.digest('hex').slice(0,10);
 pon('sw.js',`// Generado por construir.js. Guarda la app entera y responde sin red.
const V='linea-${v}',F=${JSON.stringify(['./',...F])};
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('linea-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?c.match('./'):Response.error()))))});
`);console.log('versión',v,F.length,'archivos')}
