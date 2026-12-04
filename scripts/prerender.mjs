/**
 * Static prerendering (runs after `vite build` + SSR build).
 *
 * Renders every route to static HTML so content is crawlable without
 * JavaScript, then hydrates in the browser. Also writes 404.html,
 * sitemap.xml and robots.txt.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
const { render, getStaticRoutes, siteConfig } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

function headFrom(helmet) {
  if (!helmet) return '';
  return ['title', 'priority', 'meta', 'link', 'script'].map((k) => helmet[k]?.toString() || '').join('\n    ');
}

async function writePage(route, outFile) {
  const { html, helmet } = await render(route);
  const page = template
    .replace('<!--head-outlet-->', headFrom(helmet))
    .replace('<!--app-outlet-->', html);
  await fs.mkdir(path.dirname(outFile), { recursive: true });
  await fs.writeFile(outFile, page);
}

const routes = getStaticRoutes();
let count = 0;
for (const route of routes) {
  const out = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html');
  await writePage(route, out);
  count += 1;
}
await writePage('/__not-found__', path.join(dist, '404.html'));
// Admin panel shell (client-side auth) – not in the sitemap, disallowed in robots.txt.
await writePage('/admin', path.join(dist, 'admin', 'index.html'));

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const priority = (r) => (r === '/' ? '1.0' : r.split('/').length <= 2 ? '0.8' : '0.6');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${siteConfig.siteUrl}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod><priority>${priority(r)}</priority></url>`).join('\n')}
</urlset>
`;
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap);

// robots.txt
const robots = `# DR ALLWYN DENTAL
User-agent: *
Allow: /
Disallow: /admin

Sitemap: ${siteConfig.siteUrl}/sitemap.xml
`;
await fs.writeFile(path.join(dist, 'robots.txt'), robots);

await fs.rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${count} routes + 404.html (drafts ${siteConfig.showDrafts ? 'VISIBLE – pages are noindex' : 'hidden'}).`);
