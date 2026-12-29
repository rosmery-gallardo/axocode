// Cada parada: idea, traza (línea, variables, nota, salida) y 6 ejercicios.
// Tipos: out = qué muestra · gap = hueco · bug = toca la línea · ord = ordena · quiz = pregunta
// En out/gap/quiz la respuesta correcta es SIEMPRE la primera de o; la app las baraja.
const PARADAS=[
{id:'variables',n:'Variables',sub:'Guardar y cambiar valores',
cu:{q:'¿Cuánto tardaron en crear la primera versión de JavaScript?',o:['10 días','6 meses','3 años'],w:'10 días. Lo hizo Brendan Eich en mayo de 1995, y hoy está en casi todas las webs.'},
pr:{q:'Antes de ejecutarlo: ¿qué número saldrá?',o:['8','18','5']},
logro:'Ya sabes guardar un valor, cambiarlo y copiarlo sin perder nada.',
tru:['const es un tatuaje: piénsalo bien, que no se cambia. let es un pósit.','El + es pegamento: si ve un texto, lo pega todo. "5" + 3 = 53.','El = es una mudanza: lo de la derecha se muda a la caja de la izquierda.'],
or:[0,4,1,5,3,2],corto:[0,1,3],idea:'Una variable es una caja con nombre. Al copiarla te llevas el valor de ese momento.',
tr:{c:['let puntos = 5;','let extra = 3;','puntos = puntos + extra;','extra = 10;','console.log(puntos);'],
st:[[0,{puntos:5},'Se crea la caja puntos con un 5.'],[1,{puntos:5,extra:3},'Se crea la caja extra con un 3.'],[2,{puntos:8,extra:3},'Primero calcula la derecha: 5 + 3. Luego guarda el 8.'],[3,{puntos:8,extra:10},'Cambia extra. La caja puntos ni se entera.'],[4,{puntos:8,extra:10},'Muestra lo que hay en puntos.','8']]},
ex:[
{nv:1,tr:2,pi:'b = a copia el valor que hay en ese momento.',t:'out',c:'let a = 2;\nlet b = a;\na = 7;\nconsole.log(b);',o:['2','7','9'],w:'b copió el 2. Cambiar a después no toca a b.'},
{nv:2,tr:1,pi:'Mira las comillas: ¿"5" es un número o un texto?',t:'out',c:'console.log("5" + 3);',o:['53','8','Error'],w:'"5" es texto. Con + y un texto, JavaScript junta en vez de sumar.'},
{nv:3,tr:2,pi:'Si empiezas con a = b, ¿dónde queda el té?',t:'ord',q:'Intercambia las dos bebidas **sin perder ninguna**.',pre:'let a = "té";\nlet b = "café";',c:['let copia = a;','a = b;','b = copia;'],w:'Antes de pisar a, guardas su valor en otra caja.',post:'console.log(a, b);',r:'café té'},
{nv:3,tr:0,pi:'Una línea intenta cambiar algo que es un tatuaje.',t:'bug',q:'¿En qué línea **salta el error**?',c:['const total = 10;','total = total + 5;','console.log(total);'],a:1,f:'let total = 10;',w:'El error salta al intentar cambiar una const. Se arregla en la primera línea, creándola con let.'},
{nv:1,pi:'Entre comillas invertidas, las variables van con un dólar y llaves.',t:'gap',q:'Debe saludar **por el nombre**.',c:'let nombre = "Ana";\nconsole.log(`Hola, ___`);',o:['${nombre}','(nombre)','"nombre"'],w:'Dentro de comillas invertidas, ${ } mete el valor de la variable.',r:'Hola, Ana'},
{nv:2,tr:1,pi:'El * no sabe pegar textos.',t:'out',c:'console.log("5" * 2);',o:['10','55','Error'],w:'El * solo sabe de números, así que convierte "5" en 5. El + es el que engaña.'}],
ca:[['¿A qué se parecen const y let?','const es un tatuaje. let es un pósit.'],['¿let o const?','const si no la vas a reasignar. let si va a cambiar.'],['"5" + 3','"53": con texto, + junta.'],['¿Cómo pasas "5" a número?','Number("5")']]},

{id:'condiciones',n:'Condiciones',sub:'Elegir un camino',idea:'Un if hace una pregunta de sí o no. Entra por el primer camino que da sí y se salta el resto.',
tr:{c:['let edad = 16;','if (edad >= 18) {','  console.log("Entra");','} else {','  console.log("Espera");','}'],
st:[[0,{edad:16},'edad vale 16.'],[1,{edad:16,'edad >= 18':false},'Pregunta: ¿16 es mayor o igual que 18? No.'],[4,{edad:16,'edad >= 18':false},'Se salta el primer bloque y entra en else.','Espera']]},
ex:[
{t:'out',c:'let n = 10;\nif (n > 5) {\n  console.log("A");\n} else if (n > 8) {\n  console.log("B");\n} else {\n  console.log("C");\n}',o:['A','B','A B','C'],w:'10 también es mayor que 8, pero ya entró en el primer camino y salió.'},
{t:'gap',q:'Descuento solo si es socia y además gasta más de 50.',c:'let socia = true;\nlet gasto = 60;\nif (socia ___ gasto > 50) {\n  console.log("Descuento");\n}',o:['&&','||','!'],w:'&& pide que se cumplan las dos cosas. || se conforma con una.',r:'Descuento'},
{t:'out',c:'console.log(5 === "5");',o:['false','true','Error'],w:'=== compara valor y tipo. Un número y un texto nunca son iguales para él.'},
{t:'bug',q:'Deja entrar a todo el mundo como admin. ¿Qué línea?',c:['let rol = "editora";','if (rol = "admin") {','  console.log("Panel");','}'],a:1,f:'if (rol === "admin") {',w:'Un solo = guarda. Para comparar se usa ===.'},
{t:'ord',q:'Con nota 9 debe decir Excelente; con 6, Aprobado; y con 3, Suspenso.',pre:'let nota = 9;',c:['if (nota >= 9) {','  console.log("Excelente");','} else if (nota >= 5) {','  console.log("Aprobado");','} else {','  console.log("Suspenso");','}'],w:'Empieza por lo más exigente. Si preguntas antes por >= 5, el 9 se quedaría en Aprobado.',r:'Excelente'},
{t:'out',c:'const nombre = "";\nconsole.log(nombre || "Invitada");',o:['Invitada','(texto vacío)','true'],w:'Un texto vacío cuenta como falso, así que || usa el valor de la derecha.'}],
ca:[['¿Qué valores cuentan como falso?','false, 0, "", null, undefined y NaN.'],['&& y ||','&& pide las dos. || pide al menos una.'],['= y ===','= guarda. === compara.']]},

{id:'bucles',n:'Bucles',sub:'Repetir sin copiar',idea:'Un bucle repite mientras la condición sea cierta. Tres piezas: dónde empieza, hasta cuándo y cómo avanza.',
tr:{c:['let suma = 0;','for (let i = 1; i <= 3; i++) {','  suma = suma + i;','}','console.log(suma);'],
st:[[0,{suma:0},'suma empieza en 0.'],[1,{suma:0,i:1},'i empieza en 1. ¿1 <= 3? Sí, entra.'],[2,{suma:1,i:1},'0 + 1 = 1'],[1,{suma:1,i:2},'i sube a 2. ¿2 <= 3? Sí.'],[2,{suma:3,i:2},'1 + 2 = 3'],[1,{suma:3,i:3},'i sube a 3. ¿3 <= 3? Sí, por los pelos.'],[2,{suma:6,i:3},'3 + 3 = 6'],[1,{suma:6,i:4},'i sube a 4. ¿4 <= 3? No: se acabó.'],[4,{suma:6},'Muestra el total.','6']]},
ex:[
{t:'out',c:'for (let i = 0; i < 3; i++) {\n  console.log(i);\n}',o:['0 1 2','1 2 3','0 1 2 3'],w:'Empieza en 0 y para antes de llegar a 3. Son 3 vueltas.'},
{t:'gap',q:'Debe mostrar solo los pares: 2 y 4.',c:'for (let i = 1; i <= 4; i++) {\n  if (i % 2 ___ 0) {\n    console.log(i);\n  }\n}',o:['===','!==','>'],w:'% da el resto de dividir. Un par dividido entre 2 deja resto 0.',r:'2 4'},
{t:'bug',q:'Debería contar 5, 4, 3, 2, 1, pero no termina nunca.',c:['for (let i = 5; i > 0; i++) {','  console.log(i);','}'],a:0,f:'for (let i = 5; i > 0; i--) {',w:'i sube en vez de bajar, así que siempre es mayor que 0. Hace falta i--.'},
{t:'out',c:'let n = 20;\nlet veces = 0;\nwhile (n > 5) {\n  n = n / 2;\n  veces++;\n}\nconsole.log(veces);',o:['2','3','4'],w:'20 pasa a 10 y luego a 5. Como 5 no es mayor que 5, para: 2 veces.'},
{t:'ord',q:'Cuenta cuántas vocales hay.',pre:'const texto = "hola mundo";',c:['let total = 0;','for (const letra of texto) {','  if ("aeiou".includes(letra)) {','    total++;','  }','}','console.log(total);'],w:'El patrón contador: empieza en 0 fuera, suma dentro y muestra al final.',r:'4'},
{t:'out',c:'let cuenta = 0;\nfor (let i = 1; i <= 2; i++) {\n  for (let j = 1; j <= 3; j++) {\n    cuenta++;\n  }\n}\nconsole.log(cuenta);',o:['6','5','3'],w:'Por cada una de las 2 vueltas de fuera, el de dentro da 3: 2 × 3 = 6.'}],
ca:[['¿for o while?','for si sabes cuántas vueltas. while si depende de que pase algo.'],['Patrón contador','let total = 0 fuera del bucle; total++ dentro.'],['n % 2 === 0','Es cierto cuando n es par.']]},

{id:'arrays',n:'Arrays',sub:'Listas y recorridos',idea:'Un array es una fila de cajas numeradas desde 0. Casi todo consiste en recorrerlo y recordar algo por el camino.',
tr:{c:['const notas = [7, 4, 9];','let mayor = notas[0];','for (const n of notas) {','  if (n > mayor) {','    mayor = n;','  }','}','console.log(mayor);'],
st:[[0,{notas:[7,4,9]},'Tres cajas: posiciones 0, 1 y 2.'],[1,{notas:[7,4,9],mayor:7},'De momento, la mayor es la primera.',null,0],[3,{notas:[7,4,9],mayor:7,n:7},'¿7 > 7? No.',null,0],[3,{notas:[7,4,9],mayor:7,n:4},'¿4 > 7? No.',null,1],[3,{notas:[7,4,9],mayor:7,n:9},'¿9 > 7? Sí, entra.',null,2],[4,{notas:[7,4,9],mayor:9,n:9},'Ahora la mayor es 9.',null,2],[7,{notas:[7,4,9],mayor:9},'Muestra la ganadora.','9']]},
ex:[
{t:'out',c:'const letras = ["x", "y", "z"];\nconsole.log(letras[1]);',o:['y','x','z'],w:'Se cuenta desde 0: x es la 0, y es la 1.'},
{t:'gap',q:'Debe mostrar el último elemento.',c:'const lista = [4, 6, 8];\nconsole.log(lista[lista.length ___]);',o:['- 1','+ 1','- 0'],w:'Hay 3 elementos, pero la última posición es la 2: length - 1.',r:'8'},
{t:'bug',q:'Muestra un undefined de más al final.',c:['const lista = [4, 6];','for (let i = 0; i <= lista.length; i++) {','  console.log(lista[i]);','}'],a:1,f:'for (let i = 0; i < lista.length; i++) {',w:'Con <= intenta leer la posición 2, que no existe. Usa <.'},
{t:'out',c:'const a = [1, 2];\nconst b = a;\nb.push(3);\nconsole.log(a.length);',o:['3','2','Error'],w:'Un array no se copia con =. a y b señalan la misma lista. Para copiar: [...a].'},
{t:'ord',q:'Dale la vuelta a la lista: 3, 2, 1.',pre:'const a = [1, 2, 3];\nconst r = [];',c:['for (let i = a.length - 1; i >= 0; i--) {','  r.push(a[i]);','}','console.log(r.join(" "));'],w:'Empiezas en la última posición y bajas hasta la 0.',r:'3 2 1'},
{t:'out',c:'const n = [5, 1, 8];\nlet suma = 0;\nfor (const x of n) {\n  if (x > 3) suma += x;\n}\nconsole.log(suma);',o:['13','14','8'],w:'Solo suma los mayores que 3: 5 + 8 = 13.'}],
ca:[['Última posición de un array','lista[lista.length - 1]'],['¿Cómo copias un array?','const copia = [...original];'],['push y pop','push añade al final. pop quita el último.']]},

{id:'funciones',n:'Funciones',sub:'Entra algo, sale algo',idea:'Una función recibe datos, trabaja y devuelve un resultado con return. Sin return, no devuelve nada.',
tr:{c:['function doble(n) {','  return n * 2;','}','const r = doble(4);','console.log(r + 1);'],
st:[[0,{},'Se guarda la receta. Todavía no se ejecuta.'],[3,{},'Aquí se la llama con un 4.'],[0,{n:4},'n recibe el 4.'],[1,{n:4,devuelve:8},'Calcula 8 y lo devuelve.'],[3,{r:8},'r recoge lo devuelto. n ya no existe.'],[4,{r:8},'8 + 1','9']]},
ex:[
{t:'out',c:'function suma(a, b) {\n  a + b;\n}\nconsole.log(suma(2, 3));',o:['undefined','5','Error'],w:'Calcula 5, pero no lo devuelve. Falta return.'},
{t:'gap',q:'Escríbela como función flecha.',c:'const cuadrado = n ___ n * n;\nconsole.log(cuadrado(3));',o:['=>','->','='],w:'n => n * n: a la izquierda lo que entra, a la derecha lo que devuelve.',r:'9'},
{t:'out',c:'function mira(n) {\n  if (n < 0) {\n    return "negativo";\n  }\n  return "bien";\n}\nconsole.log(mira(3));',o:['bien','negativo','negativo bien'],w:'No entra en el if, así que llega al segundo return.'},
{t:'bug',q:'m debería valer 5, pero vale undefined.',c:['function media(a, b) {','  const total = a + b;','  console.log(total / 2);','}','const m = media(4, 6);'],a:2,f:'  return total / 2;',w:'Mostrar no es devolver. console.log enseña; return entrega.'},
{t:'ord',q:'Primero define la función y después úsala.',c:['function esPar(n) {','  const resto = n % 2;','  return resto === 0;','}','console.log(esPar(4));'],w:'resto === 0 ya es true o false: puedes devolverlo directamente, sin if.',r:'true'},
{t:'out',c:'function saluda(nombre = "Ana") {\n  return "Hola " + nombre;\n}\nconsole.log(saluda());',o:['Hola Ana','Hola undefined','Error'],w:'Si no le pasas nada, usa el valor por defecto.'}],
ca:[['return y console.log','return entrega el valor a quien llama. console.log solo lo enseña.'],['Parámetro y argumento','Parámetro: el nombre en la función. Argumento: el valor que le pasas.'],['¿Qué pasa tras un return?','La función termina ahí.']]},

{id:'objetos',n:'Objetos',sub:'Datos reales: filtrar y sumar',idea:'Un objeto agrupa datos con nombre. Las listas de objetos son lo que manda y recibe casi cualquier servidor.',
tr:{c:['const precios = [10, 25, 40];','const caros = precios.filter(p => p > 20);','const dobles = caros.map(p => p * 2);','const total = dobles.reduce((t, p) => t + p, 0);','console.log(total);'],
st:[[0,{precios:[10,25,40]},'La lista original.'],[1,{precios:[10,25,40],caros:[25,40]},'filter se queda solo con los que dan sí.'],[2,{caros:[25,40],dobles:[50,80]},'map transforma cada uno. Salen tantos como entran.'],[3,{dobles:[50,80],total:130},'reduce los junta en un solo valor: 0 + 50 + 80.'],[4,{total:130},'Muestra el total.','130']]},
ex:[
{t:'out',c:'const u = { nombre: "Eva", edad: 30 };\nu.edad = 31;\nconsole.log(u.edad);',o:['31','30','Error'],w:'const impide cambiar u por otra cosa, pero sí deja cambiar lo de dentro.'},
{t:'gap',q:'Quieres UNA usuaria: la del id 7.',c:'const usuarias = [{ id: 3 }, { id: 7 }];\nconst una = usuarias.___(u => u.id === 7);\nconsole.log(una.id);',o:['find','filter','map'],w:'find devuelve el primer elemento que cumple. filter devolvería una lista.',r:'7'},
{t:'out',c:'const n = [1, 2, 3];\nconst r = n.map(x => x * 10);\nconsole.log(r.join("-"));',o:['10-20-30','60','1-2-3'],w:'map cambia cada elemento y devuelve una lista nueva. n sigue igual.'},
{t:'bug',q:'dobles sale lleno de undefined.',c:['const nums = [1, 2, 3];','const dobles = nums.map(n => {','  n * 2;','});','console.log(dobles);'],a:2,f:'  return n * 2;',w:'Si la flecha lleva llaves, necesita return.'},
{t:'ord',q:'Suma solo los pedidos pagados.',pre:'const pedidos = [\n  { total: 30, pagado: true },\n  { total: 50, pagado: false },\n  { total: 20, pagado: true }\n];',c:['const suma = pedidos','  .filter(p => p.pagado)','  .map(p => p.total)','  .reduce((t, n) => t + n, 0);','console.log(suma);'],w:'Filtrar, sacar el dato y sumar. Si haces map antes, pierdes el campo pagado.',r:'50'},
{t:'out',c:'const u = { ciudad: null };\nconsole.log(u.ciudad?.nombre ?? "Sin ciudad");',o:['Sin ciudad','null','Error'],w:'?. evita el error si no hay ciudad, y ?? pone un valor cuando sale null o undefined.'}],
ca:[['filter, map y reduce','filter elige. map transforma. reduce junta en un valor.'],['find y filter','find da un elemento. filter da una lista.'],['JSON.stringify y JSON.parse','stringify: de objeto a texto. parse: de texto a objeto.']]},

{id:'php',n:'PHP',sub:'Lo mismo, en el servidor',idea:'La lógica que ya sabes sirve igual en PHP. Cambian los detalles: $ delante, punto para juntar textos y echo para mostrar.',php:1,
tr:{c:['$precio = 100;','$iva = 0.21;','$total = $precio * (1 + $iva);','echo "Total: " . $total;'],
st:[[0,{'$precio':100},'Las variables llevan $ y no necesitan let.'],[1,{'$precio':100,'$iva':.21},'Los decimales van con punto.'],[2,{'$precio':100,'$iva':.21,'$total':121},'Primero el paréntesis: 1.21. Luego por 100.'],[3,{'$total':121},'El punto junta textos. Es el + de JavaScript.','Total: 121']]},
ex:[
{t:'gap',q:'Junta el saludo y el nombre.',c:'$nombre = "Eva";\necho "Hola " ___ $nombre;',o:['.','+','&'],w:'En PHP los textos se juntan con un punto. El + es solo para sumar.',r:'Hola Eva'},
{t:'out',c:'$lista = [10, 20];\n$lista[] = 30;\necho count($lista);',o:['3','2','30'],w:'$lista[] = añade al final, como push. count() es el length de PHP.'},
{t:'out',c:"$n = \"Eva\";\necho 'Hola $n';",o:['Hola $n','Hola Eva','Error'],w:'Las comillas simples muestran el texto tal cual. Con dobles saldría Hola Eva.'},
{t:'bug',q:'Debe mostrar cada nota.',c:['$notas = [5, 9];','foreach ($n as $notas) {','  echo $n;','}'],a:1,f:'foreach ($notas as $n) {',w:'Primero la lista, luego el nombre de cada elemento: lista as elemento.'},
{t:'ord',q:'Primero la función con tipos y después su uso.',c:['function area(int $a, int $b): int {','  return $a * $b;','}','echo area(3, 4);'],w:'int delante dice qué entra; : int al final dice qué sale. Así PHP detecta errores antes.',r:'12'},
{t:'out',c:'$u = ["rol" => "admin"];\necho $u["nombre"] ?? "sin nombre";',o:['sin nombre','admin','(nada)'],w:'["clave" => valor] es un array asociativo. ?? da un valor si la clave no existe.'}],
ca:[['El objeto de JS, en PHP sencillo','Un array asociativo: ["rol" => "admin"]'],['Comillas en PHP','Dobles: sustituyen variables. Simples: texto tal cual.'],['length y push en PHP','count($a) y $a[] = valor']]},

{id:'servidor',n:'Servidor',sub:'Peticiones, base de datos y seguridad',idea:'El navegador pide, el servidor comprueba, consulta la base de datos y responde. Nunca te fíes de lo que llega.',php:1,
tr:{c:['$email = $_POST["email"] ?? "";','if ($email === "") exit("Falta");','$sql = "SELECT * FROM usuarias WHERE email = ?";','$st = $db->prepare($sql);','$st->execute([$email]);','$fila = $st->fetch();'],
st:[[0,{'$email':'eva@mail.com'},'Llega del formulario. Si no viene, queda vacío.'],[1,{'$email':'eva@mail.com'},'Validar primero: no está vacío, seguimos.'],[2,{'$email':'eva@mail.com','$sql':'… email = ?'},'El ? guarda el sitio. El dato todavía no entra.'],[3,{'$st':'consulta lista'},'La base de datos recibe la orden sin datos.'],[4,{'$st':'ejecutada'},'Ahora viaja el dato, aparte. No puede cambiar la orden.'],[5,{'$fila':'Eva, id 7'},'Recoge la fila encontrada, o false si no hay.']]},
ex:[
{t:'quiz',q:'Pides una factura que no existe. ¿Qué código responde el servidor?',o:['404','200','500'],w:'404: no encontrado. 200 es todo bien y 500 es que falló el servidor.'},
{t:'bug',q:'Una de estas líneas permite una inyección SQL.',c:['$id = $_GET["id"];','$sql = "SELECT * FROM notas WHERE id = $id";','$db->query($sql);'],a:1,f:'$sql = "SELECT * FROM notas WHERE id = ?";',w:'Mete el dato dentro de la orden: quien escriba SQL en la URL la cambia. Usa ? con prepare y execute.'},
{t:'gap',q:'Guarda la contraseña de forma segura.',c:'$hash = ___($clave, PASSWORD_DEFAULT);',o:['password_hash','md5','password_verify'],w:'password_hash la protege. password_verify la comprueba después. md5 ya no es seguro.'},
{t:'quiz',q:'En una API REST, ¿qué método crea un recurso nuevo?',o:['POST','GET','DELETE'],w:'POST crea, GET lee, PUT o PATCH cambian y DELETE borra.'},
{t:'gap',q:'Las notas, de más alta a más baja.',c:'SELECT nombre, nota\nFROM notas\nORDER BY nota ___;',o:['DESC','ASC','TOP'],w:'DESC es descendente. Si no pones nada, SQL ordena de menor a mayor.'},
{t:'ord',q:'Ordena un inicio de sesión seguro.',c:['$st = $db->prepare($sql);','$st->execute([$email]);','$u = $st->fetch();','if ($u && password_verify($clave, $u["hash"])) {','  $_SESSION["id"] = $u["id"];','}'],w:'Preparar, ejecutar, recoger, comprobar y solo entonces abrir la sesión.'}],
ca:[['¿Cómo evitas la inyección SQL?','Consultas preparadas: prepare con ? y execute con los datos.'],['401 y 403','401: no te has identificado. 403: sé quién eres, pero no puedes.'],['¿Dónde se valida?','Siempre en el servidor. En el navegador es solo comodidad.']]}
];
if(typeof module!=='undefined')module.exports=PARADAS;
