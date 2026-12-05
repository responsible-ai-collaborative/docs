import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { pages } from './pages.server.js';
import { site } from './site.js';

export const routes = Object.keys(pages);

const escape = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Renders one route (or the not-found page when `route` is null) to its <head> tags and body.
export function render(route) {
  const page = route === null ? null : pages[route];

  const title = page
    ? page.frontmatter.title
      ? `${page.frontmatter.title} | ${site.name}`
      : site.name
    : `Page not found | ${site.name}`;

  const description = page?.frontmatter.description ?? site.description;

  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    page ? `<link rel="canonical" href="${site.url}${route}" />` : '',
  ].join('\n    ');

  return { head, html: renderToString(<App page={page} />) };
}
