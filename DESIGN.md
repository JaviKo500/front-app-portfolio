---
name: Portafolio de Javier Gutierrez
description: Portafolio de una sola página compuesto como un cartel en blanco y negro, con modo claro y oscuro.
colors:
  paper: "#f4f4f3"
  panel: "#e8e8e6"
  panel-strong: "#d9d9d6"
  ink: "#0f0f0f"
  muted: "#595959"
  line: "#c9c9c6"
  paper-dark: "#0c0c0c"
  panel-dark: "#171717"
  panel-strong-dark: "#222222"
  ink-dark: "#f2f2f0"
  muted-dark: "#a6a6a6"
  line-dark: "#303030"
typography:
  display:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 5.6vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
rounded:
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1.25rem"
  full: "9999px"
spacing:
  gutter: "1.25rem"
  panel: "1.5rem"
  panel-wide: "2.5rem"
  section: "clamp(4rem, 9vw, 8rem)"
  container: "72rem"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.625rem 1.25rem"
    height: "2.75rem"
  button-solid-hover:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.625rem 1.25rem"
    height: "2.75rem"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 0.875rem"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.lg}"
    padding: "{spacing.panel}"
  panel-strong:
    backgroundColor: "{colors.panel-strong}"
    rounded: "{rounded.lg}"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0.25rem 0.75rem"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    size: "2.75rem"
  icon-button-hover:
    backgroundColor: "{colors.panel}"
---

# Design System: Portafolio de Javier Gutierrez

Todo el sistema vive en `src/styles.css`: las variables de `:root` (claro) y `.dark` (oscuro), y las clases `.display`, `.container-page`, `.section`, `.panel`, `.btn`, `.link` y `.field`. Para cambiar el aspecto del sitio se empieza ahí, no en cada sección.

## Overview

**Creative North Star: "El cartel en blanco y negro"**

La página se compone como un cartel impreso a una tinta: titulares enormes en mayúsculas apretadas, figuras en gris y papel neutro. No hay color de acento; la jerarquía sale del tamaño, del peso y de tres tonos de gris. Rechaza la plantilla de portafolio con tarjetas de colores y barras de progreso.

La profundidad se consigue por tono, no por sombra: papel, panel y panel destacado. Las listas se separan con una línea fina en lugar de cajas. Las ilustraciones de unDraw y los iconos de tecnologías se muestran en gris y cambian con el tema.

El movimiento es lento y con freno largo: las cosas suben y aparecen una sola vez al entrar en pantalla, y todo se apaga si la persona pidió reducir el movimiento.

**Key Characteristics:**
- Solo negro y grises neutros, en claro y en oscuro.
- Una sola familia tipográfica (Archivo) en dos voces: 800 en mayúsculas y texto normal.
- Paneles redondeados sin borde y sin sombra.
- Listas con línea fina arriba y abajo.
- Titular de sección en dos tonos: tinta y gris.
- Una sola curva de animación para todo.

## Colors

Seis grises con nombre de material, cada uno con su par oscuro; el sufijo `-dark` del encabezado corresponde a los valores de `.dark` en `src/styles.css`.

### Neutral
- **Papel** (`paper`): fondo de la página, de la barra de navegación, de los campos del formulario y de las etiquetas redondas dentro de un panel.
- **Panel** (`panel`): tarjetas y bloques (proyectos, herramientas, contacto, "Qué obtienes").
- **Panel destacado** (`panel-strong`): el banner del hero, el panel "Tecnologías" y el recuadro de la ilustración de contacto.
- **Tinta** (`ink`): texto principal, botones, punto de disponibilidad, anillo de foco y selección de texto.
- **Gris de texto** (`muted`): texto secundario, numeración de listas y la segunda mitad de los titulares.
- **Línea** (`line`): divisores de listas y borde de los campos.

Las ilustraciones usan su propia escala (`--ill-ink`, `--ill-ink-soft`, `--ill-accent`, `--ill-skin`, `--ill-soft`, `--ill-soft-2`, `--ill-paper`), también con valores para claro y oscuro.

### Named Rules
**The Una Tinta Rule.** Ningún color fuera de la escala de grises entra en la interfaz. La única excepción es el icono de una tecnología, que recupera su color mientras el cursor o el foco está sobre su tarjeta.

**The Par de Tema Rule.** Todo color nuevo se declara dos veces, en `:root` y en `.dark`, y se usa por su nombre (`bg-panel`, `text-muted`, `border-line`). Nunca un valor hexadecimal suelto en una plantilla.

## Typography

**Display Font:** Archivo Variable (con `ui-sans-serif, system-ui, sans-serif` de respaldo), peso 800, en mayúsculas.
**Body Font:** la misma Archivo Variable en pesos 400 a 700.

Una familia hace todo el trabajo. La clase `.display` es la voz del cartel: mayúsculas, peso 800, interletra -0.02em e interlineado 0.95. El resto es Archivo normal.

### Hierarchy
- **Display** (800, `clamp(2.75rem, 5.6vw, 4.75rem)`, 0.95, -0.02em, mayúsculas): el nombre en el hero. Uno por página.
- **Headline** (800, 2.25rem / 3rem / 3.75rem según ancho, 0.95, -0.02em, mayúsculas): titulares de sección. La misma voz baja a 1.25rem a 2.25rem para subtítulos de columna, numeración (`01`, `02`) y cifras.
- **Title** (700, 1.125rem a 1.5rem): nombre de proyecto, cargo, paso del proceso, título de tarjeta.
- **Body** (400, 1rem; 1.125rem con interlineado relajado en "Mi historia"): párrafos, con ancho máximo de 55 a 65 caracteres.
- **Label** (500 a 600, 0.875rem): navegación, botones, tecnologías de un proyecto, fechas, etiquetas. Las etiquetas de cifras usan 0.75rem, 600, en mayúsculas.

### Named Rules
**The Dos Tonos Rule.** Un titular de sección puede partirse en dos: la primera parte en tinta y la segunda en gris de texto (`<app-section-title text="Cómo" muted="trabajo" />`). El gris nunca va primero.

**The Mayúsculas Cortas Rule.** Las mayúsculas en peso 800 son para titulares, cifras y números de lista. Nunca para párrafos.

## Layout

- **Contenedor:** `.container-page`, ancho máximo 72rem, centrado, con 1.25rem de margen lateral.
- **Ritmo vertical:** `.section` separa cada bloque con `clamp(4rem, 9vw, 8rem)` arriba y abajo. Dentro de una sección, el contenido empieza a 2.5rem del titular.
- **Rejillas:** asimétricas y distintas en cada sección (2fr/3fr, 3fr/2fr, 2fr/1fr, tres columnas en el hero). "Herramientas" usa columnas tipo mosaico (2 en tableta, 3 en escritorio) con 1rem de separación.
- **Relleno de paneles:** 1.5rem; 2.5rem desde 640px en los paneles grandes.
- **Cortes:** los de Tailwind por defecto (640px, 768px, 1024px). Todo se apila en una columna en móvil.
- **Navegación fija:** 4rem de alto; los saltos a sección dejan 5rem libres arriba (`scroll-padding-top`).
- **Áreas táctiles:** botones y enlaces sueltos miden al menos 2.75rem de alto.

## Elevation & Depth

Sistema plano. La profundidad se da por capas de tono: papel, panel y panel destacado. Los paneles no llevan borde ni sombra.

**Shadow Vocabulary:**
- `0 18px 40px -18px rgb(0 0 0 / 0.45)`: única sombra del sitio. Solo bajo la captura de un proyecto en la vista previa de escritorio, porque es una imagen que flota sobre el panel.

### Named Rules
**The Tono, No Sombra Rule.** Para destacar un bloque se sube un tono (de papel a panel, de panel a panel destacado). No se añaden sombras ni bordes a los paneles.

## Shapes

- **Paneles y banner del hero:** 1.25rem de radio.
- **Bloques dentro de un panel** (capturas, bloque de código, recuadro de ilustración): 0.75rem.
- **Botones, campos y botones de icono:** 0.5rem.
- **Etiquetas y punto de disponibilidad:** redondos del todo.
- **Líneas:** 1px en color línea, solo arriba y abajo de cada fila de una lista. Los botones llevan borde de 1px en tinta.
- **Foco:** contorno de 2px en tinta, separado 3px.
- **Fotografía:** en blanco y negro (`grayscale`, contraste 110%), apoyada en el borde inferior del banner.

## Components

### Buttons
Rectos y sobrios, con inversión completa al pasar el cursor.
- **Forma:** 0.5rem de radio, alto mínimo 2.75rem, relleno 0.625rem por 1.25rem, borde de 1px en tinta, texto de 0.875rem en peso 600, icono Lucide de 16px a la derecha.
- **Principal** (`.btn .btn-solid`): fondo tinta y texto papel. Al pasar el cursor se vacía: fondo transparente y texto tinta.
- **Secundario** (`.btn .btn-outline`): transparente con texto tinta. Al pasar el cursor se llena de tinta.
- **Pulsado:** escala 0.97. **Transición:** 200ms.

### Links
Texto sin subrayado en reposo; con `.link`, una línea de 1px crece de izquierda a derecha en 450ms al pasar el cursor o recibir foco. Los enlaces externos llevan una flecha diagonal de 14px que se desplaza 2px arriba y a la derecha.

### Cards / Panels
Superficies de tono, sin borde.
- **Panel** (`.panel`): fondo panel, radio 1.25rem, relleno 1.5rem o 2.5rem.
- **Panel destacado:** el mismo con fondo panel destacado; uno por sección como máximo.

### Chips
Etiquetas redondas con fondo papel dentro de un panel, texto de 0.875rem en peso 500, relleno 0.25rem por 0.75rem. Con icono de tecnología de 24px a la izquierda, el relleno izquierdo baja a 0.25rem.

### Inputs
`.field`: fondo papel, borde de 1px en línea, radio 0.5rem, relleno 0.75rem por 0.875rem. Al pasar el cursor o enfocar, el borde pasa a tinta. La etiqueta va encima, 0.875rem en peso 600. El texto de ejemplo usa gris de texto.

### Navigation
Barra fija de 4rem con fondo papel, sin borde ni sombra. A la izquierda, la ubicación con icono de pin; a la derecha, los enlaces (0.875rem, peso 500, con `.link`) y el botón de tema. Los botones de icono miden 2.75rem, radio 0.5rem y fondo panel al pasar el cursor. En móvil, el menú se abre debajo como lista de titulares en mayúsculas (1.5rem) separados por líneas.

### Filas con línea (signature)
El patrón de lista del sitio: cada fila lleva línea abajo y la primera también arriba, con 1rem a 1.5rem de relleno vertical. Se usa en proyectos, proceso, experiencia, casos de estudio y menú móvil. Las filas numeradas muestran `01`, `02`... en la voz display y en gris.

### Titular de sección (signature)
`<app-section-title>`: titular en dos tonos que entra subiendo desde detrás de una línea invisible.

### Ilustraciones e iconos
- `<app-illustration>`: SVG de unDraw teñido con las variables `--ill-*`; decorativo y oculto a lectores de pantalla.
- `<app-tech-icon>`: icono de skill-icons en gris (40px en tarjetas, 24px en etiquetas), con variante por tema.
- Iconos de interfaz: Lucide, de 14 a 20px, en el color del texto.

### Motion
- **Curva:** `--ease-smooth` (`cubic-bezier(0.16, 1, 0.3, 1)`) para todo.
- **Duraciones:** 200ms (cursor), 450ms (subrayados, vista previa), 900ms (entradas).
- **Entrada al hacer scroll** (`appReveal`): sube 1.5rem y aparece, una sola vez; en listas, cada fila se retrasa 100 a 120ms.
- **Hero:** el banner se abre de arriba abajo y su contenido sube en cadena (150 a 750ms).
- **Cifras:** cuentan desde 0 al entrar en pantalla (`appCountUp`).
- **Tema:** fundido de página de 350ms.

## Do's and Don'ts

### Do:
- **Do** usar los colores por su nombre (`bg-paper`, `bg-panel`, `bg-panel-strong`, `text-ink`, `text-muted`, `border-line`).
- **Do** declarar cada color nuevo en `:root` y en `.dark`.
- **Do** reutilizar `.display`, `.panel`, `.btn`, `.link`, `.field`, `.section` y `.container-page` antes de escribir clases nuevas.
- **Do** separar las filas de una lista con `border-b border-line` y `first:border-t`.
- **Do** animar entradas con `appReveal` y las variables `--duration-*` y `--ease-smooth`.
- **Do** mantener cualquier animación nueva dentro de `@media (prefers-reduced-motion: no-preference)`.
- **Do** limitar los párrafos a 55 a 65 caracteres de ancho.

### Don't:
- **Don't** añadir un color de acento ni degradados de color; el sitio es de una sola tinta.
- **Don't** poner borde o sombra a un panel; para destacar, sube un tono.
- **Don't** usar barras de progreso ni porcentajes para las habilidades.
- **Don't** añadir una segunda familia tipográfica.
- **Don't** escribir párrafos en mayúsculas ni en peso 800.
- **Don't** usar otra curva de animación ni rebotes.
- **Don't** escribir valores hexadecimales en las plantillas.
