// GitHub Pages no reescribe rutas de una SPA: sin esto, /portfolio/home responde 404.
// Copia index.html a cada ruta para que los enlaces directos respondan 200.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(import.meta.dirname, '..', 'dist', 'app-portfolio', 'browser');
const routes = ['portfolio', 'portfolio/home', 'portfolio/skills', 'portfolio/experience', 'portfolio/projects', 'portfolio/contactme'];
const index = join(dist, 'index.html');

if (!existsSync(index)) {
  console.error(`No existe ${index}. Ejecuta primero el build.`);
  process.exit(1);
}

for (const route of routes) {
  mkdirSync(join(dist, route), { recursive: true });
  copyFileSync(index, join(dist, route, 'index.html'));
}
console.log(`index.html copiado a ${routes.length} rutas.`);
