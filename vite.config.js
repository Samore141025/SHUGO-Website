import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function resolveSiteOrigin() {
  const explicit = process.env.VITE_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, '');

  const cfUrl = process.env.CF_PAGES_URL?.trim();
  if (cfUrl) return cfUrl.replace(/\/+$/, '');

  const netlifyUrl = process.env.URL?.trim();
  if (netlifyUrl) return netlifyUrl.replace(/\/+$/, '');

  // Primary live Vercel alias (override anytime via VITE_SITE_URL for a custom domain)
  return 'https://shugo-website.vercel.app';
}

const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/platform', priority: '0.9', changefreq: 'weekly' },
  { path: '/agents', priority: '0.9', changefreq: 'weekly' },
  { path: '/downloads', priority: '0.9', changefreq: 'weekly' },
  { path: '/lab', priority: '0.8', changefreq: 'monthly' },
  { path: '/research', priority: '0.8', changefreq: 'monthly' },
  { path: '/team', priority: '0.7', changefreq: 'monthly' },
  { path: '/contact', priority: '0.7', changefreq: 'monthly' },
];

/**
 * Generates domain-accurate robots.txt and sitemap.xml during every build
 * and injects optional Google Search Console verification tag from VITE_GOOGLE_SITE_VERIFICATION.
 */
function shugoSeoPlugin() {
  const origin = resolveSiteOrigin();
  const googleVerify = process.env.VITE_GOOGLE_SITE_VERIFICATION?.trim();
  const today = new Date().toISOString().split('T')[0];

  return {
    name: 'shugo-seo-generator',
    transformIndexHtml(html) {
      const verifyTag = googleVerify
        ? `<meta name="google-site-verification" content="${googleVerify}" />`
        : '';
      return html
        .replace(/__SITE_ORIGIN__/g, origin)
        .replace('<!-- __GOOGLE_SITE_VERIFICATION__ -->', verifyTag);
    },
    generateBundle() {
      const robots = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
      const urls = ROUTES.map(
        (r) =>
          `  <url>\n    <loc>${origin}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
      ).join('\n');

      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
    },
  };
}

export default defineConfig({
  plugins: [react(), shugoSeoPlugin()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    allowedHosts: ['.trycloudflare.com'],
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    allowedHosts: ['.trycloudflare.com'],
  },
  build: {
    target: 'es2020',
    sourcemap: false,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/__tests__/setup.js',
  },
});
