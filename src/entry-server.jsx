/**
 * Server entry used ONLY at build time by scripts/prerender.mjs to produce
 * static, crawlable HTML for every route.
 */
import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import App, { INFO_PAGES, POLICY_PAGES } from './App.jsx';
import clinic from './config/clinic.js';
import { visibleTreatments, visibleCategories, isTreatmentVisible, treatmentBySlug } from './data/treatments/index.js';
import { visiblePosts } from './data/blog.js';

export function getStaticRoutes() {
  const routes = ['/', '/about', '/treatments', '/doctors', '/smile-gallery', '/reviews', '/blog', '/appointment', '/contact', '/faqs', ...INFO_PAGES.map((p) => `/${p}`), ...POLICY_PAGES.map((p) => `/${p}`)];
  if (isTreatmentVisible(treatmentBySlug('clear-aligners'))) routes.push('/clear-aligners');
  visibleCategories().forEach((c) => routes.push(`/treatments/${c.id}`));
  visibleTreatments().forEach((t) => routes.push(t.path));
  visiblePosts().forEach((p) => routes.push(p.path));
  return routes;
}

export const siteConfig = { siteUrl: clinic.siteUrl, showDrafts: clinic.showDrafts };

export function render(url) {
  const helmetContext = {};
  return new Promise((resolve, reject) => {
    let html = '';
    const sink = new Writable({
      write(chunk, _enc, cb) { html += chunk.toString(); cb(); },
      final(cb) { resolve({ html, helmet: helmetContext.helmet }); cb(); },
    });
    const { pipe } = renderToPipeableStream(
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>,
      {
        onAllReady() { pipe(sink); },
        onShellError: reject,
        onError(err) { console.error(`Render error on ${url}:`, err); },
      },
    );
  });
}
