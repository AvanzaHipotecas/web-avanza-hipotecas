// Prerenderizado: genera un .html completo por cada ruta pública a partir
// del bundle de servidor (dist-ssr) y la plantilla dist/index.html.
// Salida sin barra final: /hipoteca-100 -> dist/hipoteca-100.html
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const ssrFile = path.join(root, 'dist-ssr', 'entry-server.js');
const EXCLUDED = new Set(['/calculadora-privada']); // privada, noindex

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html no contiene <div id="root"></div>');
}

// Rutas: se leen de App.jsx para no mantener otra lista.
const appSrc = fs.readFileSync(path.join(root, 'src', 'App.jsx'), 'utf8');
const routes = [...appSrc.matchAll(/<Route\s+path="([^"]+)"/g)]
  .map((m) => m[1])
  .filter((p) => !EXCLUDED.has(p) && p !== '*'); // '*' = página 404, se genera aparte

const { render } = await import(pathToFileURL(ssrFile).href);

function outFileFor(route) {
  if (route === '/') return path.join(distDir, 'index.html');
  return path.join(distDir, route.replace(/^\//, '') + '.html');
}

// Plantilla vacía para rutas no prerenderizadas (p. ej. /calculadora-privada):
// se monta en el navegador sin intentar hidratar el HTML de otra página.
fs.writeFileSync(path.join(distDir, 'spa.html'), template, 'utf8');

let failed = 0;

// Página 404: se renderiza con una URL que no existe y se guarda como dist/404.html.
// Apache la sirve con código 404 (ErrorDocument en .htaccess).
try {
  const { html, helmet } = await render('/pagina-no-encontrada');
  const headExtra = [helmet.meta.toString(), helmet.link.toString(), helmet.script.toString()].filter(Boolean).join('\n    ');
  const page = template
    .replace(/<title>[\s\S]*?<\/title>/, helmet.title.toString())
    .replace('</head>', `    ${headExtra}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  if (!page.includes('noindex')) throw new Error('404.html sin noindex');
  fs.writeFileSync(path.join(distDir, '404.html'), page, 'utf8');
  console.log('prerender OK  404.html');
} catch (err) {
  failed++;
  console.error('prerender FAIL 404:', err);
}

for (const route of routes) {
  try {
    const { html, helmet } = await render(route);
    const headExtra = [
      helmet.meta.toString(),
      helmet.link.toString(),
      helmet.script.toString(),
    ].filter(Boolean).join('\n    ');

    let page = template
      .replace(/<title>[\s\S]*?<\/title>/, helmet.title.toString())
      .replace('</head>', `    ${headExtra}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    if (!/<title[ >]/.test(helmet.title.toString())) throw new Error('sin <title>');
    const out = outFileFor(route);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, page, 'utf8');
    console.log(`prerender OK  ${route}`);
  } catch (err) {
    failed++;
    console.error(`prerender FAIL ${route}:`, err);
  }
}

if (failed) {
  console.error(`${failed} ruta(s) fallaron`);
  process.exit(1);
}
console.log(`Prerenderizadas ${routes.length} páginas`);
