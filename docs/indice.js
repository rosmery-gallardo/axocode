const LINEAS=[
 {
  "id": "php",
  "n": "PHP y back-end",
  "de": "Desarrollo back-end",
  "p": [
   {
    "id": "phpvars",
    "n": "PHP: variables",
    "sub": "Guardar datos con $"
   },
   {
    "id": "phpif",
    "n": "PHP: condiciones",
    "sub": "if, match y comparar"
   },
   {
    "id": "phpfor",
    "n": "PHP: bucles",
    "sub": "foreach, for y while"
   },
   {
    "id": "phparr",
    "n": "PHP: arrays",
    "sub": "Listas y claves"
   },
   {
    "id": "phpfun",
    "n": "PHP: funciones",
    "sub": "Entradas, salidas y tipos"
   },
   {
    "id": "php",
    "n": "PHP: repaso",
    "sub": "Todo el nivel básico junto"
   },
   {
    "id": "phpform",
    "n": "Formularios y sesiones",
    "sub": "$_POST, cookies y XSS"
   },
   {
    "id": "phpclases",
    "n": "PHP con clases",
    "sub": "La base de Laravel y Drupal"
   },
   {
    "id": "phpoop2",
    "n": "Contratos y piezas",
    "sub": "Interfaces, traits y enums"
   },
   {
    "id": "servidor",
    "n": "Servidor",
    "sub": "Peticiones, base de datos y seguridad"
   },
   {
    "id": "phppdo",
    "n": "PHP y la base de datos",
    "sub": "PDO, prepare y fetch"
   },
   {
    "id": "composer",
    "n": "Composer y namespaces",
    "sub": "Paquetes y archivos en orden"
   },
   {
    "id": "cms",
    "n": "Entornos y CMS",
    "sub": "AMP, WordPress y compañía"
   },
   {
    "id": "drupal",
    "n": "Drupal",
    "sub": "Contenido estructurado"
   },
   {
    "id": "laravel",
    "n": "Laravel: rutas",
    "sub": "De la URL a la respuesta"
   },
   {
    "id": "eloquent",
    "n": "Laravel: datos y API",
    "sub": "Migraciones, modelos y JSON"
   },
   {
    "id": "apirest",
    "n": "Diseñar una API REST",
    "sub": "Rutas, códigos y permisos"
   },
   {
    "id": "phptest",
    "n": "Tests en PHP",
    "sub": "PHPUnit y Laravel"
   },
   {
    "id": "laravel2",
    "n": "Laravel en un proyecto real",
    "sub": "Permisos, colas y tokens"
   },
   {
    "id": "solid",
    "n": "Código que se deja cambiar",
    "sub": "SOLID e inyección"
   }
  ],
  "niv": [
   {
    "n": "Básico",
    "k": 6,
    "t": "El ticket de la compra",
    "pasos": [
     "Guarda 4 productos con su precio en un array.",
     "Suma el total con foreach.",
     "Haz una función que aplique un descuento si pasa de 50.",
     "Muestra el ticket, línea a línea."
    ]
   },
   {
    "n": "Intermedio",
    "k": 8,
    "t": "Agenda con base de datos",
    "pasos": [
     "Crea una tabla contactos con nombre y correo.",
     "Haz un formulario que añada contactos.",
     "Guárdalos con prepare y execute.",
     "Muestra la lista ordenada por nombre."
    ]
   },
   {
    "n": "Pro",
    "k": 6,
    "t": "API de notas en Laravel",
    "pasos": [
     "Crea el modelo Nota con su migración.",
     "Haz las rutas para listar, crear y borrar.",
     "Valida lo que llega y responde con el código correcto.",
     "Escribe un test que cree una nota."
    ]
   }
  ]
 },
 {
  "id": "js",
  "n": "JavaScript",
  "de": "JavaScript I, II y para programadores",
  "p": [
   {
    "id": "variables",
    "n": "Variables",
    "sub": "Guardar y cambiar valores"
   },
   {
    "id": "condiciones",
    "n": "Condiciones",
    "sub": "Elegir un camino"
   },
   {
    "id": "elegir",
    "n": "Elegir: switch y ternario",
    "sub": "Otras formas de decidir"
   },
   {
    "id": "bucles",
    "n": "Bucles",
    "sub": "Repetir sin copiar"
   },
   {
    "id": "texto",
    "n": "Texto y números",
    "sub": "Limpiar, cortar y convertir"
   },
   {
    "id": "arrays",
    "n": "Arrays",
    "sub": "Listas y recorridos"
   },
   {
    "id": "ordenar",
    "n": "Ordenar y buscar en listas",
    "sub": "sort, some, slice y splice"
   },
   {
    "id": "funciones",
    "n": "Funciones",
    "sub": "Entra algo, sale algo"
   },
   {
    "id": "objetos",
    "n": "Objetos",
    "sub": "Datos reales: filtrar y sumar"
   },
   {
    "id": "copiar",
    "n": "Copiar y desmontar",
    "sub": "... y desestructuración"
   },
   {
    "id": "sets",
    "n": "Set y Map",
    "sub": "Sin repetidos y con claves"
   },
   {
    "id": "clases",
    "n": "Clases",
    "sub": "Orientación a objetos"
   },
   {
    "id": "dom",
    "n": "DOM y eventos",
    "sub": "Que la página responda"
   },
   {
    "id": "guardar",
    "n": "Guardar en el navegador",
    "sub": "JSON y localStorage"
   },
   {
    "id": "closures",
    "n": "Ámbito y this",
    "sub": "Scope, closures y this"
   },
   {
    "id": "errores",
    "n": "Cuando algo falla",
    "sub": "try, catch, throw y finally"
   },
   {
    "id": "async",
    "n": "Asincronía",
    "sub": "Esperar sin bloquear"
   },
   {
    "id": "modulos",
    "n": "Módulos",
    "sub": "import y export"
   },
   {
    "id": "regex",
    "n": "Expresiones regulares",
    "sub": "Buscar patrones en textos"
   },
   {
    "id": "algoritmos",
    "n": "Pensar en rápido",
    "sub": "Coste, búsqueda y recursión"
   },
   {
    "id": "typescript",
    "n": "TypeScript",
    "sub": "JavaScript con cinturón"
   },
   {
    "id": "tsavanzado",
    "n": "TypeScript con soltura",
    "sub": "Interfaces, uniones y utilidades"
   }
  ],
  "niv": [
   {
    "n": "Básico",
    "k": 9,
    "t": "Calculadora de notas",
    "pasos": [
     "Guarda 5 notas en un array de objetos.",
     "Calcula la media con una función.",
     "Saca la mejor nota.",
     "Muestra cuántas están aprobadas."
    ]
   },
   {
    "n": "Intermedio",
    "k": 9,
    "t": "Buscador en directo",
    "pasos": [
     "Pide una lista a una API pública con fetch.",
     "Píntala en la página.",
     "Filtra mientras escribes.",
     "Muestra un mensaje si la red falla."
    ]
   },
   {
    "n": "Pro",
    "k": 4,
    "t": "Pásalo a TypeScript",
    "pasos": [
     "Coge tu buscador y cámbialo a archivos .ts.",
     "Define una interfaz para los datos.",
     "Quita todos los any.",
     "Comprueba lo que llega de la API antes de usarlo."
    ]
   }
  ]
 },
 {
  "id": "sql",
  "n": "SQL y bases de datos",
  "de": "Consultas, tablas y diseño",
  "p": [
   {
    "id": "sqlselect",
    "n": "SELECT: pedir datos",
    "sub": "Columnas, tabla y filtro"
   },
   {
    "id": "sqlwhere",
    "n": "WHERE: filtrar bien",
    "sub": "AND, OR, LIKE y NULL"
   },
   {
    "id": "sqlorden",
    "n": "Ordenar y limitar",
    "sub": "ORDER BY, LIMIT y OFFSET"
   },
   {
    "id": "sqlgroup",
    "n": "Contar y agrupar",
    "sub": "COUNT, SUM y GROUP BY"
   },
   {
    "id": "sqljoin",
    "n": "JOIN: unir tablas",
    "sub": "INNER, LEFT y ON"
   },
   {
    "id": "sqlcambios",
    "n": "Añadir, cambiar y borrar",
    "sub": "INSERT, UPDATE y DELETE"
   },
   {
    "id": "sqltablas",
    "n": "Diseñar tablas",
    "sub": "Claves, tipos y relaciones"
   },
   {
    "id": "sqlsub",
    "n": "Consultas dentro de otras",
    "sub": "Subconsultas, WITH y OVER"
   },
   {
    "id": "sqlindices",
    "n": "Consultas rápidas",
    "sub": "Índices y EXPLAIN"
   },
   {
    "id": "sqltrans",
    "n": "Transacciones",
    "sub": "Todo o nada"
   }
  ],
  "niv": [
   {
    "n": "Básico",
    "k": 3,
    "t": "Tu lista de la compra",
    "pasos": [
     "Crea una tabla productos con nombre, precio y sección.",
     "Añade 10 productos.",
     "Saca los 3 más caros.",
     "Busca los que no tienen sección."
    ]
   },
   {
    "n": "Intermedio",
    "k": 4,
    "t": "Gastos por persona",
    "pasos": [
     "Dibuja en papel las tablas personas y gastos.",
     "Créalas con su clave foránea.",
     "Saca el total de cada persona.",
     "Encuentra a quien no ha gastado nada."
    ]
   },
   {
    "n": "Pro",
    "k": 3,
    "t": "Hazla volar",
    "pasos": [
     "Rellena la tabla con miles de filas.",
     "Mira una búsqueda con EXPLAIN.",
     "Crea un índice y vuelve a mirar.",
     "Mueve un gasto de una persona a otra dentro de una transacción."
    ]
   }
  ]
 },
 {
  "id": "angular",
  "n": "Angular",
  "de": "Frameworks y front-end avanzado",
  "p": [
   {
    "id": "componentes",
    "n": "Angular: componentes",
    "sub": "Piezas, plantillas y comunicación"
   },
   {
    "id": "servicios",
    "n": "Angular: servicios",
    "sub": "Inyección y peticiones"
   },
   {
    "id": "rutas",
    "n": "Angular: rutas",
    "sub": "Moverse sin recargar"
   },
   {
    "id": "rxjs",
    "n": "RxJS",
    "sub": "Programación reactiva"
   },
   {
    "id": "signals",
    "n": "Signals y Material",
    "sub": "Estado reactivo y componentes listos"
   },
   {
    "id": "redux",
    "n": "Redux y NgRx",
    "sub": "Un solo estado, un solo camino"
   },
   {
    "id": "tests",
    "n": "Tests y PWA",
    "sub": "Comprobar y funcionar sin red"
   }
  ],
  "niv": [
   {
    "n": "Básico",
    "k": 2,
    "t": "Lista de tareas",
    "pasos": [
     "Crea un componente para la lista y otro para la tarea.",
     "Pasa cada tarea con un input.",
     "Avisa al padre al marcarla con un output.",
     "Mueve los datos a un servicio."
    ]
   },
   {
    "n": "Intermedio",
    "k": 2,
    "t": "Lista con detalle",
    "pasos": [
     "Añade una ruta para ver una sola tarea.",
     "Carga esa página solo cuando se visite.",
     "Pon un buscador con debounceTime y switchMap."
    ]
   },
   {
    "n": "Pro",
    "k": 3,
    "t": "Pruebas y estado",
    "pasos": [
     "Cambia el estado de la lista a signals.",
     "Calcula cuántas quedan con computed.",
     "Escribe dos tests del servicio con una API falsa."
    ]
   }
  ]
 },
 {
  "id": "htmlcss",
  "n": "HTML y CSS",
  "de": "HTML y CSS, y herramientas II",
  "p": [
   {
    "id": "html",
    "n": "HTML",
    "sub": "Dar significado"
   },
   {
    "id": "css",
    "n": "CSS: caja y selectores",
    "sub": "Quién gana y cuánto ocupa"
   },
   {
    "id": "forms",
    "n": "Tablas y formularios",
    "sub": "Datos, etiquetas y fuentes web"
   },
   {
    "id": "layout",
    "n": "Flexbox y Grid",
    "sub": "Colocar cosas"
   },
   {
    "id": "responsive",
    "n": "Responsive y estilos avanzados",
    "sub": "Del móvil al escritorio"
   },
   {
    "id": "rendimiento",
    "n": "Imágenes y rendimiento",
    "sub": "Que cargue rápido"
   },
   {
    "id": "metodologias",
    "n": "BEM y guías de estilo",
    "sub": "CSS que no se enreda"
   },
   {
    "id": "atomic",
    "n": "CSS moderno y Tailwind",
    "sub": "Librerías y Atomic CSS"
   }
  ],
  "niv": [
   {
    "n": "Básico",
    "k": 3,
    "t": "Ficha de receta",
    "pasos": [
     "Escribe la receta solo con HTML, sin div.",
     "Añade una foto con su alt.",
     "Dale estilo a la tarjeta.",
     "Pon un formulario para comentar."
    ]
   },
   {
    "n": "Intermedio",
    "k": 2,
    "t": "Galería que se adapta",
    "pasos": [
     "Coloca 6 fichas con Grid.",
     "Haz el menú con Flexbox.",
     "Que se vea bien a 360px y en el ordenador."
    ]
   },
   {
    "n": "Pro",
    "k": 3,
    "t": "Rápida y ordenada",
    "pasos": [
     "Pasa las fotos a WebP con srcset.",
     "Renombra las clases con BEM.",
     "Mide la página con Lighthouse y arregla lo peor."
    ]
   }
  ]
 },
 {
  "id": "tools",
  "n": "Git y herramientas",
  "de": "Herramientas HTML y CSS I",
  "p": [
   {
    "id": "git",
    "n": "Git",
    "sub": "Guardar versiones sin miedo"
   },
   {
    "id": "workflow",
    "n": "Workflow moderno",
    "sub": "npm, bundlers y compilar"
   }
  ],
  "niv": [
   {
    "n": "Básico",
    "k": 2,
    "t": "Tu mini proyecto en GitHub",
    "pasos": [
     "Crea un repositorio con uno de tus mini proyectos.",
     "Haz una rama, un cambio y un commit.",
     "Únela a main y súbela."
    ]
   }
  ]
 },
 {
  "id": "diseno",
  "n": "Diseño",
  "de": "Diseño de interfaces interactivas",
  "p": [
   {
    "id": "usuarios",
    "n": "Pensar en quien lo usa",
    "sub": "Investigación y personas"
   },
   {
    "id": "arquitectura",
    "n": "Ordenar la información",
    "sub": "Card sorting y navegación"
   },
   {
    "id": "evaluar",
    "n": "Prototipos y evaluación",
    "sub": "Probar y hacerlo accesible"
   }
  ],
  "niv": [
   {
    "n": "Básico",
    "k": 3,
    "t": "Prueba con alguien",
    "pasos": [
     "Elige una web que uses.",
     "Pide a alguien que haga una tarea en ella.",
     "Calla y apunta dónde duda.",
     "Dibuja en papel cómo lo arreglarías."
    ]
   }
  ]
 }
];
