// Solo para la versión instalable: guarda la app en el móvil y ofrece instalarla.
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
let aviso;const boton=document.getElementById('inst');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();aviso=e;boton.hidden=false});
boton.onclick=async()=>{if(!aviso)return;aviso.prompt();await aviso.userChoice;aviso=null;boton.hidden=true};
addEventListener('appinstalled',()=>boton.hidden=true);
