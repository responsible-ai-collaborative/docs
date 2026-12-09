import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { pages } from './pages.server.js';
import { site } from './site.js';

export const routes = Object.keys(pages);

export { site };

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

  const url = page ? `${site.url}${route}` : null;

  // Link previews (Open Graph, read by most sites and chat apps, and X's card tags)
  const preview = [
    ['og:type', 'website'],
    ['og:site_name', site.name],
    ['og:title', title],
    ['og:description', description],
    ['og:image', `${site.url}${site.image}`],
    ['og:image:alt', 'AI Incident Database logo'],
    url ? ['og:url', url] : null,
  ]
    .filter(Boolean)
    .map(([property, content]) => `<meta property="${property}" content="${escape(content)}" />`);

  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    url ? `<link rel="canonical" href="${url}" />` : '',
    ...preview,
    '<meta name="twitter:card" content="summary" />',
  ].join('\n    ');

  return { head, html: renderToString(<App page={page} />) };
}
