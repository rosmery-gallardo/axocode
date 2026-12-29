// Falla si algún color o tamaño de letra se escribe fuera de tema.css.
const fs=require('fs');process.chdir(__dirname+'/..');let mal=0;
const tema=fs.readFileSync('fuente/estilo/tema.css','utf8'),hay=new Set([...tema.matchAll(/(--[\w-]+):/g)].map(m=>m[1]));
for(const f of['fuente/estilo/estilos.css','fuente/app.js','fuente/reportes.js','fuente/plantilla.html','imagenes/logo.svg','imagenes/icono.svg','imagenes/parada.svg'])fs.readFileSync(f,'utf8').split('\n').forEach((l,i)=>{
 const no=m=>{mal++;console.log(f+':'+(i+1),m)};
 for(const m of l.matchAll(/(?<![&\w])#[0-9a-f]{3,8}\b(?!['"`]?\))|rgba?\(/gi))if(!/^#[a-z]*$/i.test(m[0])||/\.css$|svg$/.test(f))no('color suelto '+m[0]);
 if(/font(-size)?:[^;}]*\d(px|rem|em)/.test(l))no('tamaño de letra suelto');
 for(const m of l.matchAll(/var\((--[\w-]+)/g))if(!hay.has(m[1]))no('no existe '+m[1])});
for(const f of['contenido/datos.js','contenido/datos2.js','contenido/niveles.js'])for(const m of fs.readFileSync(f,'utf8').matchAll(/style="([^"]*)"/g))if(/#[0-9a-f]{3,6}|font-size:\d/i.test(m[1])){mal++;console.log(f,'estilo suelto en un ejemplo:',m[1])}
const usa=['fuente/estilo/estilos.css','imagenes/logo.svg','imagenes/icono.svg','imagenes/parada.svg'].map(f=>fs.readFileSync(f,'utf8')).join('');for(const v of hay)if(!usa.includes('var('+v+')'))console.log('sin usar',v);
console.log(mal?mal+' fallos':'estilo ok: todo sale de tema.css');process.exit(mal?1:0);
