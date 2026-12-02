import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Makes `vite preview` behave like Netlify/Vercel for the prerendered build:
 * /about → dist/about/index.html, unknown URLs → dist/404.html with status 404.
 */
function staticPreview() {
  return {
    name: 'static-preview',
    configurePreviewServer(server) {
      const dist = path.resolve(server.config.root, server.config.build.outDir);
      server.middlewares.use((req, res, next) => {
        const url = decodeURIComponent((req.url || '/').split('?')[0]);
        if (path.extname(url)) return next();
        const candidate = path.join(dist, url, 'index.html');
        if (fs.existsSync(candidate)) {
          req.url = `${url.replace(/\/$/, '')}/index.html`;
          return next();
        }
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.end(fs.readFileSync(path.join(dist, '404.html')));
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), staticPreview()],
  build: {
    target: 'es2019',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('framer-motion')) return 'motion';
          if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/') || id.includes('scheduler')) return 'react';
          return undefined;
        },
      },
    },
  },
  ssr: {
    noExternal: ['react-helmet-async', 'swiper', 'framer-motion'],
  },
});
