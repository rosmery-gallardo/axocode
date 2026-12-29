// Piezas para escribir paradas nuevas sin repetir nombres de campos.
// nv: 1 fácil, 2 medio, 3 reto · tr: truco que sale si falla (null = ninguno) · pi: pista
// En out, gap y quiz la respuesta correcta es SIEMPRE la primera de o. r: lo que sale al ejecutarlo (lo usa pruebas/comprobar.js).
const out=(nv,tr,pi,c,o,w,x)=>({t:'out',nv,tr,pi,c,o,w,...x});
const gap=(nv,tr,pi,q,c,o,r,w,x)=>({t:'gap',nv,tr,pi,q,c,o,r,w,...x});
const bug=(nv,tr,pi,q,c,a,f,r,w,x)=>({t:'bug',nv,tr,pi,q,c,a,f,r,w,...x});
const ord=(nv,tr,pi,q,c,r,w,x)=>({t:'ord',nv,tr,pi,q,c,r,w,...x});
const quiz=(nv,tr,pi,q,o,w)=>({t:'quiz',nv,tr,pi,q,o,w});
// Completa una parada: orden de fácil a reto y versión corta (primero, uno del medio y último).
const lista=p=>{const e=p.ex,N=e.length;e.forEach(x=>{if(x.tr==null)delete x.tr});p.or=e.map((_,i)=>i).sort((a,b)=>e[a].nv-e[b].nv||a-b);p.corto=[p.or[0],p.or[N>>1],p.or[N-1]];
 p.cu={q:p.cu[0],o:p.cu[1],w:p.cu[2]};p.pr={q:p.pr[0],o:p.pr[1]};p.tr={c:p.tr[0],st:p.tr[1]};return p};
module.exports={out,gap,bug,ord,quiz,lista};
