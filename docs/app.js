{
const $=i=>document.getElementById(i),KEY='linea-codigo-1',esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const BY={},EX={},LOAD={};LINEAS.forEach(l=>{l.p=l.p.map(p=>BY[p.id]=Object.assign(p,{l}))});
// done: parada -> fecha · ans: ejercicio -> {w: aciertos que faltan, t: fecha} · cur: viaje a medias · t: último cambio de cur/line
const S={done:{},ans:{},cur:null,line:'php',t:0};
// Las líneas antiguas se juntaron por lenguajes: el progreso va por parada y no cambia.
const OLD={logica:'js',jsav:'js',back:'php',front:'angular'};
const merge=d=>{for(const k in d.done||{})S.done[k]=Math.max(S.done[k]||0,d.done[k]);
 for(const k in d.ans||{})if(!S.ans[k]||d.ans[k].t>S.ans[k].t)S.ans[k]={...d.ans[k]};
 if((d.t||0)>S.t){S.t=d.t;S.cur=d.cur?JSON.parse(JSON.stringify(d.cur)):null;S.line=OLD[d.line]||d.line||S.line}};
try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');merge({...o,t:o.t||1})}catch(e){}

// Guardado: primero en el dispositivo (al instante) y luego en la cuenta, de una escritura en una.
let ref=null,dirty=false,busy=false,wait=2000;const errs=[];
const say=(t,k='')=>{$('sync').textContent=t;$('sync').className=k};
const push=async()=>{if(!ref||busy||!dirty)return;busy=true;dirty=false;say('Guardando…');
 try{await ref.set(JSON.parse(JSON.stringify({...S,errs})));wait=2000;say('Guardado en tu cuenta','ok')}
 catch(e){dirty=true;say('Sin conexión: guardado en este dispositivo','no');setTimeout(push,wait);wait=Math.min(wait*2,60000)}
 busy=false;if(dirty&&wait===2000)push()};
const save=(mv)=>{if(mv)S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}dirty=true;push()};
const note=m=>{errs.push({t:Date.now(),m:String(m).slice(0,200)});errs.splice(0,errs.length-10)};
addEventListener('error',e=>note(e.message));addEventListener('unhandledrejection',e=>note(e.reason?.message||e.reason));
addEventListener('online',push);document.addEventListener('visibilitychange',push);
const connect=async(n=0)=>{if(!self.claude?.use)return say('Guardado en este dispositivo');try{
 const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]),id=user&&await user.id();
 if(!db||!id)return say('Guardado solo en este dispositivo','no');
 const r=db.doc('data/users/'+id+'/progreso'),s=await r.get();
 if(s.metadata?.fromCache&&!s.exists)throw Error('sin respuesta');
 if(s.exists)merge(s.data());ref=r;dirty=true;push();if(!$('home').hidden)home();
}catch(e){say('Guardado solo en este dispositivo','no');if(n<5)setTimeout(connect,4000*(n+1),n+1)}};

// Contenido: cada línea se descarga una vez, cuando hace falta.
const load=l=>LOAD[l.id]??=(async()=>{const r=await fetch('l/'+l.id+'.json');if(!r.ok)throw Error('no carga '+l.id);
 (await r.json()).forEach(d=>{const p=Object.assign(BY[d.id],d);p.ex.forEach((e,i)=>{e.id=p.id+'-'+i;e.p=p;EX[e.id]=e})})})().catch(e=>{delete LOAD[l.id];throw e});
const SK='<div class="sk corto"></div><div class="sk alto"></div><div class="sk bloque"></div><div class="sk medio"></div>';
const withLines=async(ls,f)=>{const need=ls.filter(l=>!l.ready);if(need.length){
  show(false);$('stage').onclick=null;$('foot').innerHTML='';$('stage').innerHTML=SK;
  try{await Promise.all(need.map(async l=>{await load(l);l.ready=1}))}catch(e){if($('ride').hidden)return;$('stage').innerHTML='<h2>No hay conexión</h2><p>Esta línea aún no se ha descargado. Tu progreso sigue guardado.</p>';foot('Reintentar',()=>withLines(ls,f),'<button class="skip" id="bk">Volver al inicio</button>');$('bk').onclick=home;title('No hay conexión');return}
  if($('ride').hidden)return}f()};
// Con la primera pantalla ya lista, baja el resto poco a poco para que un túnel no te corte.
const ahead=async()=>{const m=LINEAS.find(l=>l.id==S.line);for(const l of [m,...LINEAS.filter(l=>l!=m)])try{await load(l);l.ready=1}catch(e){return}};

const hl=s=>{const R=/(`[^`]*`|"[^"]*"|'[^']*')|(\b\d+(?:\.\d+)?\b)|(___)|(\b(?:let|const|if|else|for|while|of|function|return|echo|foreach|as|int|exit|true|false|null|switch|case|default|break|try|catch|finally|throw|new|class|import|export|from|type|interface|enum|trait|public|private|static|abstract|implements|extends|use|namespace|async|await|SELECT|DISTINCT|FROM|WHERE|AND|OR|NOT|IN|IS|NULL|LIKE|BETWEEN|ORDER|GROUP|BY|HAVING|DESC|ASC|LIMIT|OFFSET|LEFT|JOIN|ON|AS|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|PRIMARY|FOREIGN|KEY|REFERENCES|UNIQUE|WITH|EXISTS|OVER|BEGIN|COMMIT|ROLLBACK|EXPLAIN)\b)/g;let o='',l=0,m;while(m=R.exec(s)){o+=esc(s.slice(l,m.index));const g=m[1]?'s':m[2]?'n':m[3]?'gap':'k';o+=g=='s'&&m[0].includes('___')?m[0].split('___').map(x=>`<span class="s">${esc(x)}</span>`).join('<span class="gap">?</span>'):`<span class="${g}">${g=='gap'?'?':esc(m[0])}</span>`;l=R.lastIndex}return o+esc(s.slice(l))};
const code=(t,on)=>`<pre class="code">${(Array.isArray(t)?t:t.split('\n')).map((l,i)=>`<span class="${i===on?'on':''}">${hl(l)||' '}</span>`).join('')}</pre>`;
// Tablas de ejemplo de SQL, encima del código.
const tablas=x=>(x||[]).map(({n,col,filas})=>`<div class="tabla"><table><caption>${esc(n)}</caption><thead><tr>${col.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${filas.map(f=>`<tr>${f.map(v=>v===null?'<td class="nulo">NULL</td>':`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('');
const mix=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const left=l=>l.p.find(p=>!S.done[p.id]),next=()=>left(LINEAS.find(l=>l.id==S.line)||LINEAS[0])||LINEAS.map(left).find(Boolean)||null,sid=k=>k.slice(0,k.lastIndexOf('-')),DAY=864e5,GAP=[1,3,7,21,60];
// Repaso espaciado: k = nivel, d = cuándo toca. Fallar vuelve al principio; acertar aleja la siguiente fecha.
const when=a=>a.d??(a.w>0?0:a.t+3*DAY),due=()=>Object.keys(S.ans).filter(k=>BY[sid(k)]&&when(S.ans[k])<=Date.now()).sort((x,y)=>(S.ans[x].k??0)-(S.ans[y].k??0)||when(S.ans[x])-when(S.ans[y]));
const show=h=>{$('home').hidden=!h;$('ride').hidden=h;scrollTo(0,0)};
let first=true;

function home(){
 const n=next(),c=S.cur&&BY[S.cur.p],d=due(),q=Object.keys(S.done).length,t=c||n;
 $('hi').textContent=t?'Próxima parada: '+t.n:'Has completado la línea';
 $('hisub').textContent=t?t.l.n+', nivel '+LV(t).n.toLowerCase()+'. Unos 4 minutos.':'Repasa tus fallos o repite la parada que quieras.';
 $('start').textContent=c?'Seguir donde lo dejé':t?(q?'Subir a la siguiente':'Subir al bus'):'Dar otra vuelta';
 $('start').onclick=()=>c?play(c,S.cur):learn(t||LINEAS[0].p[0]);
 $('rev').textContent=d.length?`Repaso de hoy (${Math.min(6,d.length)})`:'Hoy no toca repaso';$('rev').disabled=!d.length;$('rev').style.opacity=d.length?1:.6;
 const tl=t?t.l.id:'';
 $('stops').innerHTML=LINEAS.map(l=>{const h=l.p.filter(p=>S.done[p.id]).length;return `<details name="linea" ${l.id==tl?'open':''}><summary><span><b>${l.n}</b><small>${l.de}</small></span><small>${h} de ${l.p.length}</small></summary>${l.niv.map((v,k)=>{const ps=lv(l,k),hv=ps.filter(p=>S.done[p.id]).length;return `<div class="lv"><b>${v.n}</b><small>${hv==v.k?'Superado':hv+' de '+v.k}</small></div><ol>${ps.map(p=>`<li class="${S.done[p.id]?'done':p==t?'next':''}"><button data-p="${p.id}"><span class="dot"></span><span><b>${p.n}</b><small>${p.sub}</small></span><small>${S.done[p.id]?'Hecha':''}</small></button></li>`).join('')}</ol><div class="lvx">${hv<v.k?`<button data-ex="${l.id}|${k}">Prueba de nivel</button>`:''}<button data-mini="${l.id}|${k}">Mini proyecto</button></div>`}).join('')}</details>`}).join('');
 REP.cuenta();show(true);if(!first)$('hi').focus({preventScroll:true});first=false;
}
$('stops').onclick=e=>{const b=e.target.closest('button');if(!b)return;const [li,k]=(b.dataset.ex||b.dataset.mini||'').split('|'),l=li&&LINEAS.find(x=>x.id==li);if(b.dataset.ex)return exam(l,+k);if(b.dataset.mini)return mini(l,+k);{const p=BY[b.dataset.p];S.line=p.l.id;S.cur=null;save(1);learn(p)}};
$('exit').onclick=()=>{home()};
// Cada pantalla tiene un título propio y recibe el foco, para teclado y lector de pantalla.
const reach=()=>document.querySelectorAll('#stage pre.code,#stage .tabla').forEach(e=>{if(e.scrollWidth>e.clientWidth)e.tabIndex=0}); // código ancho: se desplaza con el teclado
// La bandera avisa de un error en lo que hay en pantalla: m = [qué es, cómo volver].
const deParada=(p,volver)=>{const{id,n,sub,idea,cu,pr,logro,tru,tr,ca}=p;return[{ref:id,titulo:n,datos:{sub,idea,curiosidad:cu,prediccion:pr,logro,trucos:tru,codigo:tr.c,pasos:tr.st,tarjetas:ca}},volver]};
const deEjercicio=(e,volver)=>{const{p,id,nv,tr,...datos}=e;return[{ref:id,titulo:p.n,datos:{...datos,truco:p.tru?.[tr]}},volver]};
const title=(t,m)=>{$('flag').hidden=!m;$('flag').onclick=m?()=>REP.nuevo(...m):null;reach();$('rt').textContent=t;$('rt').focus({preventScroll:true})};
const bar=(i,n)=>{$('bar').style.width=100*i/n+'%';$('count').textContent=Math.min(i+1,n)+'/'+n};
const foot=(l,f,x='')=>{$('foot').innerHTML=(l?`<button class="go" id="nx">${l}</button>`:'')+x;if(l)$('nx').onclick=f};

// Parada v2: predecir, ver, practicar y cerrar. Se activa cuando la parada tiene predicción (pr).
// Niveles: qué paradas tiene cada uno.
const lv=(l,k)=>{const i=l.niv.slice(0,k).reduce((t,v)=>t+v.k,0);return l.p.slice(i,i+l.niv[k].k)},LV=p=>p.l.niv.find((_,k)=>lv(p.l,k).includes(p));
const G={},PASOS=['Predecir','Ver','Practicar','Cerrar'],NV=['','Fácil','Medio','Reto'];
const strip=(p,k)=>p?.pr?`<ol class="pasos">${PASOS.map((t,i)=>`<li class="${i<k?'ya':i==k?'es':''}"${i==k?' aria-current="step"':''}>${t}</li>`).join('')}</ol>`:'';
const em=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<mark>$1</mark>');
const pick=(t,h,o,f,marca)=>{const m=mix(o.map((_,i)=>i));$('stage').onclick=null;$('stage').innerHTML=h+`<div class="opts">${m.map(i=>`<button data-i="${i}">${esc(o[i])}</button>`).join('')}</div>`;document.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>f(+b.dataset.i));title(t,marca)};
function curio(p){show(false);bar(0,1);$('count').textContent='';foot('',0,'<button class="skip" id="sk">Ir directa a la parada</button>');
 pick(p.n+': ¿sabías que…?',strip(p,0)+`<p class="kind">¿Sabías que…?</p><h2>${esc(p.cu.q)}</h2><p>Elige una. La respuesta te espera al final de la parada.</p>`,p.cu.o,i=>{G[p.id]={cu:i};guess(p)},deParada(p,()=>curio(p)));$('sk').onclick=()=>guess(p)}
function guess(p){foot('',0,'<button class="skip" id="sk">Prefiero verlo directamente</button>');G[p.id]??={};
 pick(p.n+': predecir',strip(p,0)+`<h2>${esc(p.pr.q)}</h2>${tablas(p.tb)}${code(p.tr.c)}<p>Aquí fallar no cuenta.</p>`,p.pr.o,i=>{G[p.id].pr=i;learn(p,0)},deParada(p,()=>guess(p)));$('sk').onclick=()=>learn(p,0)}
function energy(p){bar(0,1);$('count').textContent='';$('stage').onclick=null;$('stage').innerHTML=strip(p,2)+'<h2>¿Cómo vas hoy?</h2><p>Las dos opciones cuentan igual.</p>';
 foot('Voy bien: '+p.ex.length+' ejercicios',()=>play(p),`<button class="alt" id="sk">Hoy voy justa: ${p.corto.length} ejercicios</button>`);$('sk').onclick=()=>play(p,null,p.corto);title(p.n+': elige cuántos ejercicios')}

// Ver el código funcionar
function learn(p,i=-1){
 if(!p.l.ready)return withLines([p.l],()=>learn(p,i));
 if(i<0&&p.pr)return curio(p);
 show(false);const {c,st}=p.tr;bar(i+1,st.length+1);
 if(i<0){$('stage').innerHTML=`<p class="kind">${p.n}</p><h2>${esc(p.idea)}</h2>${code(c)}<p>Míralo funcionar, línea a línea.</p>`;foot('Ejecutar',()=>learn(p,0),'<button class="skip" id="sk">Ir directa a los ejercicios</button>');$('sk').onclick=()=>play(p);title(p.n);return}
 const [ln,v,note,out,ptr,see]=st[i],prev=i?st[i-1][1]:{};
 const boxes=Object.entries(v).map(([k,x])=>`<div class="box ${JSON.stringify(prev[k])!==JSON.stringify(x)?'new':''}"><span>${esc(k)}</span><div>${(Array.isArray(x)?x:[x]).map((y,j)=>`<i class="${Array.isArray(x)&&j===ptr?'p':''}">${esc(y===true?'sí':y===false?'no':y)}</i>`).join('')}</div></div>`).join('');
 const last=i==st.length-1,g=G[p.id]?.pr,said=last&&g!=null?`<div class="${g?'truco':'fb y'}"><b>${g?'Dijiste '+esc(p.pr.o[g])+'. Casi':'Dijiste '+esc(p.pr.o[0])+'. ¡Eso es!'}</b><p>${g?'Bien por probar: ahora se te quedará mejor.':'Lo has visto antes de ejecutarlo.'}</p></div>`:'';
 $('stage').innerHTML=`${strip(p,1)}<p class="kind">Paso ${i+1} de ${st.length}</p>${i?'':tablas(p.tb)}${code(c,ln)}<h2 class="pregunta">${esc(note)}</h2>${see?`<div class="see">${see}</div>`:''}<div class="vars">${boxes}</div>${out?`<div class="scr">${p.l.id=='sql'?'Resultado':'En pantalla'}: <b>${esc(out)}</b></div>`:''}${said}`;
 foot(last?'Ahora tú':'Siguiente línea',()=>last?(p.pr?energy(p):play(p)):learn(p,i+1),i?'<button class="skip" id="bk">Volver un paso</button>':'');if(i)$('bk').onclick=()=>learn(p,i-1);title(`${p.n}: ver, paso ${i+1} de ${st.length}`,deParada(p,()=>learn(p,i)));
}

function play(p,cur,few){
 if(!p.l.ready)return withLines([p.l],()=>play(p,cur,few));
 const Q={p:p.id,q:cur?.q?.slice()||(few||p.or||p.ex.map((_,i)=>i)).map(i=>p.id+'-'+i),i:cur?.i||0,ok:cur?.ok||0,re:cur?.re||[]};S.cur=Q;save(1);
 run(Q,false,()=>{S.done[p.id]=Date.now();S.cur=null;save(1);navigator.storage?.persist?.().catch(()=>{});end(p,Q)});
}
// Prueba de nivel: hasta 8 ejercicios de las paradas pendientes. Con un fallo como mucho, el nivel queda superado.
function exam(l,k){withLines([l],()=>{const ps=lv(l,k).filter(p=>!S.done[p.id]),all=mix(ps.flatMap(p=>p.ex)),q=[...all.filter(e=>e.nv>1),...all.filter(e=>e.nv<2)].slice(0,8).map(e=>e.id);
 run({q,i:0,ok:0,re:[],ex:1},false,Q=>{const n=Q.re.length,ok=n<2,t=l.n+', '+l.niv[k].n.toLowerCase();if(ok){ps.forEach(p=>S.done[p.id]=Date.now());if(S.cur&&ps.some(p=>p.id==S.cur.p))S.cur=null;save(1)}
  bar(1,1);$('count').textContent='';$('stage').onclick=null;$('stage').innerHTML=`<div class="end">${ok?SIGN:''}<h2>${ok?'Nivel superado: '+t:'Aún no, y no pasa nada'}</h2><p>${Q.ok} de ${q.length} bien. ${ok?'Sus paradas quedan hechas. Puedes repetirlas cuando quieras.':'Haz las paradas de este nivel con calma. Lo que has fallado te saldrá en el repaso.'}</p></div>`;foot('Volver',home);title('Resultado de la prueba')})})}
function mini(l,k){const v=l.niv[k];show(false);bar(0,1);$('count').textContent='';$('stage').onclick=null;
 $('stage').innerHTML=`<p class="kind">Mini proyecto. ${l.n}, ${v.n.toLowerCase()}</p><h2>${esc(v.t)}</h2><p>Para hacer en el ordenador, sin prisa. Un paso cada vez.</p><ol class="mini">${v.pasos.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`;foot('Volver',home);title('Mini proyecto: '+v.t)}
function review(){const q=mix(due().slice(0,6));withLines([...new Set(q.map(k=>BY[sid(k)].l))],()=>run({q,i:0,ok:0,re:[]},true,Q=>end(null,Q)))}
$('rev').onclick=review;

const KIND={out:'¿Qué aparece en pantalla?',gap:'Completa el hueco',bug:'Encuentra el fallo',ord:'Ordena las líneas',quiz:'Elige una'};
function run(Q,rev,fin){
 show(false);if(Q.i>=Q.q.length)return fin(Q);
 const e=EX[Q.q[Q.i]];if(!e){Q.i++;return run(Q,rev,fin)}
 const again=Q.re.includes(e.id)&&Q.q.indexOf(e.id)<Q.i;bar(Q.i,Q.q.length);
 let done=false;const T=`${rev?'Repaso':Q.ex?'Prueba de nivel':e.p.n+': practicar'}, ejercicio ${Q.i+1} de ${Q.q.length}`;
 const H=(rev||Q.ex?'':strip(e.p,2))+`<p class="kind">${again?'Otra vez: ':''}${e.t=='out'&&e.p.l.id=='sql'?'¿Qué devuelve la consulta?':KIND[e.t]}${e.nv?` <span class="nv n${e.nv}">${NV[e.nv]}</span>`:''}</p>`+(e.q?`<h2 class="pregunta">${em(e.q)}</h2>`:'')+(e.t=='quiz'?'':tablas(e.tb||e.p.tb))+(e.pi?'<p class="pista" id="pi" role="status" hidden></p>':'');let hint=false;
 const skip=()=>`<button class="skip" id="sk">${e.pi&&!hint?'Dame una pista':'No lo sé, enséñamelo'}</button>`;
 const help=f=>{const go=()=>{$('sk').onclick=()=>{if(e.pi&&!hint){hint=true;$('sk').textContent='No lo sé, enséñamelo'}else return f();$('pi').textContent='Pista: '+e.pi;$('pi').hidden=false}};go();if(hint&&$('pi')){$('pi').textContent='Pista: '+e.pi;$('pi').hidden=false}};
 const grade=(ok,extra='')=>{if(done)return;done=true;
  const a=S.ans[e.id];
  if(ok){Q.ok++;const now=Date.now();if(rev&&a&&!again){const k=Math.min((a.k??0)+1,GAP.length);S.ans[e.id]={w:0,k,t:now,d:now+GAP[k-1]*DAY}}else if(!a)S.ans[e.id]={w:0,k:1,t:now,d:now+3*DAY}}
  else{S.ans[e.id]={w:1,k:0,t:Date.now(),d:Date.now()+(rev?DAY:0)};if(!Q.re.includes(e.id)){Q.re.push(e.id);if(!Q.ex)Q.q.push(e.id)}}
  Q.i++;save(1);
  const f=document.createElement('div');f.className='fb '+(ok?'y':'x');f.innerHTML=`<b>${ok?mix(['Eso es','Bien visto','Correcto'])[0]:'Casi. Mira el truco'}</b>${extra}<p>${esc(e.w)}</p>${!ok&&e.tr!=null&&e.p.tru?`<p class="truco">Para no olvidarlo: ${esc(e.p.tru[e.tr])}</p>`:''}`;document.querySelectorAll('.opts button,#stage .code button').forEach(b=>b.setAttribute('aria-disabled','true'));f.tabIndex=-1;$('stage').append(f);
  foot('Continuar',()=>run(Q,rev,fin));reach();f.focus({preventScroll:true});f.scrollIntoView({block:'nearest',behavior:'smooth'})};
 if(e.t=='bug'){
  $('stage').innerHTML=H+`<div class="code">${e.c.map((l,i)=>`<button data-i="${i}">${hl(l)}</button>`).join('')}</div>`;foot('',0,skip());
  const fix=`<p>Arreglado: <code>${esc(e.f.trim())}</code></p>`,B=[...document.querySelectorAll('.code button')];
  const end=i=>{if(done)return;B[e.a].classList.add('good');if(i>=0&&i!=e.a)B[i].classList.add('bad');grade(i==e.a,fix)};
  B.forEach((b,i)=>b.onclick=()=>end(i));help(()=>end(-1));
 }else if(e.t=='ord'){
  let pool=mix(e.c.map((_,i)=>i)),ans=[];if(pool.every((x,i)=>x==i))pool.reverse();
  const draw=()=>{$('stage').innerHTML=H+(e.pre?code(e.pre):'')+`<div class="ans">${ans.map(i=>`<button data-r="${i}">${esc(e.c[i])}</button>`).join('')||'<p>Toca abajo la línea que va primero.</p>'}</div><div class="pool">${pool.map(i=>`<button data-a="${i}">${esc(e.c[i].trim())}</button>`).join('')}</div>`;foot(pool.length?'':'Comprobar',check,skip());help(()=>sol(false))};
  // Vale el orden principal y cualquier otro de e.alt que también sea correcto.
  const txt=o=>o.map(i=>e.c[i].trim()).join('\n'),check=()=>sol([e.c.map((_,i)=>i),...(e.alt||[])].some(o=>txt(o)==txt(ans)));
  const sol=ok=>{if(done)return;$('stage').innerHTML=H+(e.pre?code(e.pre):'')+(ok?'':'<p class="kind">El orden correcto es este</p>')+code(e.c);grade(ok)};
  $('stage').onclick=v=>{const b=v.target.closest('[data-a],[data-r]');if(!b||done)return;if(b.dataset.a){const i=+b.dataset.a;pool.splice(pool.indexOf(i),1);ans.push(i)}else{const i=+b.dataset.r;ans.splice(ans.indexOf(i),1);pool.push(i)}draw();(document.querySelector('.pool button')||$('nx')).focus({preventScroll:true})};draw();title(T,deEjercicio(e,()=>run(Q,rev,fin)));return;
 }else{
  const o=mix(e.o.map((_,i)=>i));
  $('stage').innerHTML=H+(e.c?code(e.c):'')+`<div class="opts">${o.map(i=>`<button data-i="${i}">${esc(e.o[i])}</button>`).join('')}</div>`;foot('',0,skip());
  const B=[...document.querySelectorAll('.opts button')],end=i=>{if(done)return;B.forEach(b=>{if(b.dataset.i=='0')b.classList.add('good');else if(b.dataset.i==i)b.classList.add('bad')});grade(i==0)};
  B.forEach(b=>b.onclick=()=>end(+b.dataset.i));help(()=>end(-1));
 }
 $('stage').onclick=null;title(T,deEjercicio(e,()=>run(Q,rev,fin)));
}

const SIGN=$('img-parada').innerHTML;
function end(p,Q){
 bar(1,1);$('count').textContent='';const n=Q.re.length,nx=next(),hoy=Object.values(S.done).filter(t=>new Date(t).toDateString()==new Date().toDateString()).length;
 const g=p&&G[p.id]?.cu,fin=p?.pr?`<div class="fb y"><b>${esc(p.logro)}</b></div><div class="truco big"><b>Truco para llevarte</b><p>${esc(mix(p.tru)[0])}</p></div><div class="dato"><b>¿Sabías que…?</b><p>${g==null?'':g?'Dijiste '+esc(p.cu.o[g])+'. ':'¡Lo clavaste! '}${esc(p.cu.w)}</p></div>`:'';
 $('stage').innerHTML=strip(p,3)+`<div id="stage2" class="end">${SIGN}<h2>${p?'Parada completada: '+p.n:'Repaso hecho'}</h2><p>${n?`${n===1?'Un ejercicio volverá':n+' ejercicios volverán'} a salir en el repaso.`:p?'Todo a la primera.':'Volverán a salir cada vez más tarde, justo antes de que se te olviden.'}</p>${fin}<p>${hoy&&hoy%2==0?`Llevas ${hoy} paradas hoy: levántate y estira un minuto. `:''}Puedes bajarte aquí. Tu progreso está guardado.</p></div>`;
 const more=p&&n?['Repasar los fallos',review]:nx?['Siguiente parada: '+nx.n,()=>learn(nx)]:null;
 foot('Bajar',home,more?`<button class="alt" id="mr">${more[0]}</button>`:'');if(more)$('mr').onclick=more[1];title(p?'Parada completada: '+p.n:'Repaso hecho',p&&deParada(p,()=>end(p,Q)));
}

$('cards').onclick=()=>{
 const a=Object.keys(BY).filter(k=>S.done[k]).sort((x,y)=>S.done[y]-S.done[x]).slice(0,6).map(k=>BY[k]),src=a.length?a:[LINEAS[0].p[0]];
 withLines([...new Set(src.map(p=>p.l))],()=>{const L=mix(src.flatMap(p=>p.ca)).slice(0,8);let i=0,b=false;
 const d=()=>{show(false);if(i>=L.length){home();return}bar(i,L.length);$('stage').onclick=null;
  $('stage').innerHTML=`<p class="kind">Respóndela en tu cabeza y dale la vuelta</p><button class="flip ${b?'b':''}" id="fl">${esc(L[i][b?1:0])}</button>`;$('fl').onclick=()=>{b=!b;d()};
  foot(b?'Siguiente':'Ver respuesta',()=>{if(b){i++;b=false}else b=true;d()});title(`Tarjeta ${i+1} de ${L.length}, ${b?'respuesta':'pregunta'}`,[{ref:'tarjeta',titulo:'Tarjeta',datos:{q:L[i][0],respuesta:L[i][1]}},d])};d()});
};
$('copy').onclick=async()=>{const t=JSON.stringify({app:KEY,done:S.done,ans:S.ans});$('code').value=t;try{await navigator.clipboard.writeText(t);$('cmsg').textContent='Copiado. Pégalo en la otra app o guárdalo en una nota.'}catch(e){$('code').select();$('cmsg').textContent='Selecciona el texto y cópialo.'}};
$('paste').onclick=()=>{try{const o=JSON.parse($('code').value);if(o.app!==KEY)throw 0;const c={done:{},ans:{}},N=x=>Number.isFinite(x)&&x>=0;
  for(const k in o.done)if(BY[k]&&N(o.done[k]))c.done[k]=o.done[k];
  for(const k in o.ans){const a=o.ans[k];if(BY[sid(k)]&&N(a?.t))c.ans[k]={w:N(a.w)?a.w:0,t:a.t,...(N(a.k)?{k:a.k}:{}),...(N(a.d)?{d:a.d}:{})}}
  merge(c);save();home();$('code').value='';$('cmsg').textContent='Progreso recuperado: '+Object.keys(c.done).length+' paradas.'}catch(e){$('cmsg').textContent='Ese texto no es una copia de AxoCode. Cópialo entero e inténtalo otra vez.'}};
const REP=Reportes({$,esc,show,bar,foot,title,home});
$('reps').onclick=REP.lista;
home();connect();REP.conecta();(window.requestIdleCallback||setTimeout)(()=>setTimeout(ahead,600));
}
