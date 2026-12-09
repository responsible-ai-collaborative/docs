// Renders every page to static HTML after `vite build`, so the site works without
// JavaScript and search engines see the full text. React then hydrates each page.
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const siteDir = path.resolve('dist/site');

const template = await fs.readFile(path.join(siteDir, 'index.html'), 'utf8');

const { render, routes, site } = await import(
  pathToFileURL(path.resolve('dist/server/entry-server.js')).href
);

async function write(file, route, { head, html }) {
  const out = template
    .replace('<!--app-head-->', head)
    .replace('<div id="root">', `<div id="root" data-route="${route ?? ''}">`)
    .replace('<!--app-html-->', html);

  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, out);
  console.log(`prerendered ${path.relative(siteDir, file)}`);
}

for (const route of routes) {
  await write(path.join(siteDir, route, 'index.html'), route, render(route));
}

// GitHub Pages serves 404.html for any address that has no file.
await write(path.join(siteDir, '404.html'), null, render(null));

// Every page, for search engines. robots.txt (in public/) points to it.
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((route) => `  <url><loc>${site.url}${route}</loc></url>`),
  '</urlset>',
  '',
].join('\n');

await fs.writeFile(path.join(siteDir, 'sitemap.xml'), sitemap);
console.log(`wrote sitemap.xml (${routes.length} pages)`);
