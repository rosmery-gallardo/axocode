# AxoCode

App para repasar programación web en ratos cortos. Cada tema es una parada de unos 4 minutos: predices qué hará el código, lo ves ejecutarse paso a paso, practicas de fácil a reto y te llevas un truco para recordarlo.

**[Probar la app](https://rosmery-gallardo.github.io/axocode/)**

<img src="imagenes/captura.png" alt="Pantalla de inicio de AxoCode: próxima parada, botón Subir al bus y líneas de estudio" width="300">

**7 líneas, 72 paradas, 398 ejercicios y 217 tarjetas**, por niveles (básico, intermedio y pro): PHP y back-end, JavaScript, SQL, Angular, HTML y CSS, Git y herramientas, y diseño. En camino: Python, Java y C#.

## Dónde se cambia cada cosa

| Quiero cambiar | Archivo |
| --- | --- |
| Un color, una letra, un tamaño o una esquina | `fuente/estilo/tema.css` |
| El logo, la señal, la bandera o los iconos | `imagenes/` |
| Una pregunta o una respuesta | `contenido/datos.js`, `contenido/datos2.js` |
| Una parada nueva (PHP, JavaScript o SQL) | `contenido/lineas/` |
| Las tablas de ejemplo de SQL | `contenido/tablas.js` |
| Pistas, trucos, curiosidades, niveles y mini proyectos | `contenido/niveles.js` |
| La forma de una pieza (botón, tarjeta, chat) | `fuente/estilo/estilos.css` |
| Cómo funciona la app | `fuente/app.js`, `fuente/reportes.js` |

Después, desde la carpeta del proyecto:

1. `node pruebas/estilo.js` avisa si hay un color o un tamaño escrito fuera de `tema.css`.
2. `node pruebas/comprobar.js` ejecuta el código de los ejercicios (JavaScript, TypeScript, PHP y SQL) y compara las respuestas. Necesita Node 22, PHP y `npm i --no-save rxjs`.
3. `node construir.js` genera la app en `docs/`, que es lo que publica GitHub Pages. No edites `docs/` a mano.

## Cómo está hecha

- HTML, CSS y JavaScript, sin frameworks ni dependencias.
- PWA instalable que funciona sin conexión.
- Carga por partes: el contenido de cada línea se pide aparte.
- Repaso espaciado: lo acertado vuelve a los 1, 3, 7, 21 y 60 días.
- El progreso y las banderas de error se guardan en el dispositivo. No se envían a ningún servidor.
- Política de seguridad de contenido (CSP): solo carga archivos propios.

¿Te ha servido? Deja una ⭐, ayuda a que otras personas la encuentren.

## Autora

Rosmery Gallardo
