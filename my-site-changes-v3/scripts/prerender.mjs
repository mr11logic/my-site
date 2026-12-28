// Writes one static HTML file per page, plus sitemap.xml and robots.txt
import fs from 'node:fs';
import path from 'node:path';
import { pages, render } from '../dist-ssr/entry-server.js';

const SITE = 'https://alirafi.ir/';
const template = fs.readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const page of pages) {
  const url = SITE + page.path;
  const title = esc(page.title);
  const description = esc(page.description);
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
  ].join('\n    ');

  const html = template
    .replace(/<title>.*?<\/title>/s, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${render(page.path)}</div>`);

  fs.mkdirSync(path.join('dist', page.path), { recursive: true });
  fs.writeFileSync(path.join('dist', page.path, 'index.html'), html);
}

const urls = pages.map((p) => `  <url><loc>${SITE}${p.path}</loc></url>`).join('\n');
fs.writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
