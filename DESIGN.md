---
name: AxoCode
description: App de estudio que enseña programación web por paradas cortas, con un ajolote de mascota
colors:
  morado: "#4a2f86"
  rosa: "#ff8fb3"
  turquesa: "#2ec4b6"
  turquesa-fuerte: "#12968a"
  noche: "#241a45"
  crema: "#fff8f6"
  lila: "#f3eafb"
  borde: "#dccbee"
  noche-suave: "#655a80"
  acierto: "#0b6b54"
  acierto-fondo: "#d3f3e6"
  fallo: "#a3283a"
  fallo-fondo: "#ffe1df"
  noche-fondo: "#1a1334"
typography:
  display:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1.08
  headline:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.08
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.75
rounded:
  sm: "12px"
  md: "16px"
  lg: "16px"
  xl: "24px"
spacing:
  sm: "10px"
  md: "16px"
  lg: "20px"
components:
  button-primary:
    backgroundColor: "{colors.rosa}"
    textColor: "{colors.noche}"
    rounded: "{rounded.lg}"
    padding: "14px 22px"
  button-secondary:
    backgroundColor: "{colors.lila}"
    textColor: "{colors.noche}"
    rounded: "{rounded.lg}"
    padding: "12px 18px"
  answer-option:
    backgroundColor: "{colors.crema}"
    textColor: "{colors.noche}"
    rounded: "{rounded.md}"
    padding: "11px 16px"
  code-block:
    backgroundColor: "{colors.noche}"
    textColor: "{colors.lila}"
    rounded: "{rounded.lg}"
---

# Design System: AxoCode

## Overview

**Creative North Star: "El ajolote programador"**

Una mascota con portátil lleva la app. La portada es morada y llamativa; las pantallas de estudio son claras y tienen una sola tarea.

## Colors

### Primary
- **Morado** (#4a2f86): portada, línea de código activa y mensajes propios.

### Secondary
- **Rosa** (#ff8fb3): el botón principal, el paso actual y lo que acaba de cambiar.

### Tertiary
- **Turquesa** (#2ec4b6): el portátil del logo. En progreso y ejemplos, **Turquesa fuerte** (#12968a).

### Neutral
- **Crema** (#fff8f6): fondo. **Noche** (#241a45): texto y código.
- **Lila** (#f3eafb) y **Borde** (#dccbee): superficies.

### Named Rules
**The Pink Means Go Rule.** El rosa marca lo que toca hacer o lo que acaba de cambiar. Nunca es decoración.

**The Colour Plus Word Rule.** Acierto y fallo llevan siempre un texto además del color.

En modo oscuro el fondo es #1a1334 y las superficies #2b2150. Todos los valores viven en `fuente/estilo/tema.css`, con `light-dark()`. `pruebas/estilo.js` falla si aparece uno fuera.

## Typography

### Hierarchy
- **Display** (800, 2.25rem, 1.08): título de la portada.
- **Headline** (800, 1.44–1.75rem, 1.08): pregunta o idea de cada pantalla.
- **Body** (400, 1.06rem, 1.5): explicaciones.
- **Label** (600, 0.875–1rem): paso, nivel y ayudas.
- **Code** (500, 0.94–1rem): solo código, valores y salida en pantalla.

## Layout

Una columna de 640 px como máximo. El botón principal queda fijo abajo, al alcance del pulgar. Desde 900 px, la portada pone la ruta a la derecha.

## Elevation & Depth

Plano, sin sombras. La profundidad sale del color de fondo.

## Shapes

Esquinas redondeadas de 8 a 16 px, y 24 px en las tarjetas de memoria.

## Components

- **Franja de pasos:** predecir, ver, practicar y cerrar. Siempre arriba en una parada.
- **Bloque de código:** fondo noche. La línea activa va en morado, con los colores de sintaxis aclarados para que se lean.
- **Opción de respuesta:** borde de 2 px. Al responder añade «Correcta» o «Tu respuesta».
- **Truco y pista:** fondo de rosa muy claro.
- **Bandera:** arriba a la derecha en cada pregunta. Abre una conversación con globos, cambio propuesto con antes y después, y dos botones: aprobar o no cambiar.
- **Foco:** contorno de 3 px en el color del texto; blanco sobre la portada.

## Do's and Don'ts

### Do:
- **Do** dejar un solo botón rosa por pantalla.
- **Do** mantener botones de 44 px de alto como mínimo.
- **Do** mover el foco al título al cambiar de pantalla.

### Don't:
- **Don't** usar rojo para reprochar: se dice «Casi» y se explica.
- **Don't** añadir rachas, puntos ni cuentas atrás.
- **Don't** usar la letra de código para textos normales.
