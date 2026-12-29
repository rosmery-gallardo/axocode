const {PARADAS:P,LINEAS:L}=require('../contenido/niveles.js'),{spawnSync:x}=require('child_process'),fs=require('fs');let ok=0,bad=0,man=0;
const js=c=>{const r=x('node',['-e',c],{timeout:3000});return r.status?'Error':r.stdout.toString().trim().split('\n').join(' ')};
const ts=c=>{fs.writeFileSync('/tmp/a.ts',c);const r=x('node',['--experimental-strip-types','--no-warnings','/tmp/a.ts'],{timeout:4000});return r.status?'Error':r.stdout.toString().trim()};
const rx=c=>js('const {of,BehaviorSubject,map,filter}=require("rxjs");'+c);
const php=c=>{const r=x('php',['-r',c]);return r.status?'Error':r.stdout.toString().trim()};
// SQL: crea en memoria las tablas de ejemplo, ejecuta todo y lee el resultado de la última consulta.
const {DatabaseSync}=require('node:sqlite'),T=require('../contenido/tablas.js');
const sql=c=>{const d=new DatabaseSync(':memory:');try{for(const n in T){d.exec(`CREATE TABLE ${n}(${T[n].col.join(',')})`);for(const f of T[n].filas)d.prepare(`INSERT INTO ${n} VALUES(${f.map(()=>'?')})`).run(...f)}
 const s=c.split(';').map(x=>x.trim()).filter(Boolean),u=s.pop();s.forEach(x=>d.exec(x));return d.prepare(u).all().map(r=>Object.values(r).map(v=>v??'NULL').join(' ')).join(' · ')||'Nada'}catch(e){return 'Error'}};
const ids=new Set(),ln=L.flatMap(l=>l.p);P.forEach(p=>{if(ids.has(p.id))console.log('REPE',p.id);ids.add(p.id);if(!ln.includes(p.id))console.log('sin linea',p.id);
 const N=p.tr.c.length;p.tr.st.forEach(s=>{if(s[0]>=N)console.log('linea fuera',p.id)});
 const R0=p.sql?sql:p.php?php:p.ts?ts:p.rx?rx:js,R=c=>R0((p.previo||'')+c),eq=(n,a,b)=>{if(a===b)ok++;else{bad++;console.log('MAL',n,'esperado',b,'sale',a)}};
 const out=p.tr.st.at(-1)[3];if(out&&!p.z)eq(p.id+' traza',R(p.tr.c.join('\n')),out);
 p.ex.forEach((e,i)=>{const n=p.id+i+e.t;if(!e.w)console.log('sin w',n);if(e.t=='bug'&&!(e.a<e.c.length&&e.f))console.log('bug mal',n);if(e.o&&new Set(e.o).size!=e.o.length)console.log('ops repe',n);if(e.t=='gap'&&!e.c.includes('___'))console.log('sin hueco',n);if(e.t=='ord'&&new Set(e.c.map(s=>s.trim())).size!=e.c.length)console.log('repetidas (ok si })',n);
 if(p.cu&&e.nv==null)console.log('sin nivel',n);if(e.tr!=null&&!p.tru?.[e.tr])console.log('truco mal',n);
 if(e.t=='bug'&&e.r!=null){const l=e.c.slice(),antes=R(l.join('\n'));l[e.a]=e.f;eq(n+' arreglado',R(l.join('\n')),e.r);if(antes===e.r){bad++;console.log('MAL',n,'el fallo no falla:',antes)}}
 else if(e.t=='out')eq(n,R(e.c),e.o[0]);else if(e.t=='gap'&&e.r){eq(n,(e.z?ts:R)(e.c.replace('___',e.o[0])),e.r);for(const x of e.o.slice(1))if((e.z?ts:R)(e.c.replace('___',x))===e.r)console.log('OJO otra opción da lo mismo',n,x)}else if(e.t=='ord'&&e.r)eq(n,R([e.pre||'',...e.c,e.post||''].join('\n')),e.r);
 else if(e.t=='bug'&&['texto','clases','phpclases','closures'].includes(p.id)){const l=e.c.slice();const a=R(l.join('\n'));l[e.a]=e.f;console.log(n,a,'->',R(l.join('\n')));man++}else man++})});
console.log('paradas',P.length,ln.length,'ejercicios',P.flatMap(p=>p.ex).length,'tarjetas',P.flatMap(p=>p.ca).length,'ok',ok,'mal',bad,'revisados a mano',man);
if(bad)process.exit(1);
