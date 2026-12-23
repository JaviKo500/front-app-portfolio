# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dos audiencias con el mismo peso (confirmado por Javier):

- Reclutadores y empresas que evalúan contratarlo: buscan experiencia, stack y CV.
- Clientes que necesitan a alguien que construya un proyecto: buscan proyectos hechos y una forma de contacto.

## Product Purpose

Portafolio personal de Javier Gutierrez, desarrollador de aplicaciones móviles y web en Cuenca, Ecuador. Presenta quién es, qué ha construido y cómo contactarlo. Funciona cuando el visitante entiende su perfil, ve proyectos reales y puede escribirle o descargar el CV.

## Positioning

Desarrollador con más de 4 años de experiencia que cubre móvil (Flutter) y web (Node.js, TypeScript, Vue, Directus sobre PostgreSQL), y mantiene librerías de código abierto para validar cédula y RUC ecuatorianos.

## Operating Context

Sitio estático en GitHub Pages (`/front-app-portfolio/`). Se llega desde el CV, LinkedIn o GitHub, en móvil y escritorio.

## Capabilities and Constraints

- Angular 22, componentes standalone, sin backend.
- Una sola página con anclas; las rutas antiguas redirigen a su sección.
- Contenido en español (`/`) e inglés (`/en`), con un CV por idioma; se pueden añadir más idiomas.
- El contacto abre el correo con `mailto:`; no hay envío de formularios en servidor.
- Modo claro y oscuro.
- Javier actualiza el contenido a mano: los datos van en arreglos de los servicios, no en el HTML.
- "Qué obtienes" y "Cómo trabajo" tienen textos en borrador, pendientes de revisión de Javier.
- "Casos de estudio" está oculta hasta tener casos reales que se puedan contar.

## Brand Commitments

- Paleta negra con escala de grises, sin color de acento (pedido por Javier).
- Referencia visual vinculante: la composición de `elegant-pro-back.webp` (estructura y estilo, no su contenido).
- Tailwind CSS, iconos Lucide, skill-icons para tecnologías e ilustraciones de unDraw.
- Animaciones suaves y profesionales.
- Indicador de disponibilidad: "Disponible para freelance".

## Evidence on Hand

- Foto: `public/assets/img/javier-gutierrez.webp`.
- CV: `public/assets/docs/CV_Javier_Gutierrez.pdf`.
- Proyectos, experiencia, habilidades y redes: `src/app/services/`.
- Capturas de proyectos: `public/assets/img/`.
- No hay testimonios, métricas ni casos de estudio reales: no inventarlos.

## Product Principles

1. El contenido real primero; lo que falta se marca como pendiente, no se inventa.
2. Fácil de mantener a mano: componentes pequeños y datos separados del diseño.
3. Sirve igual a quien contrata y a quien encarga un proyecto.

## Accessibility & Inclusion

Contraste AA, navegación por teclado y respeto de `prefers-reduced-motion`.
