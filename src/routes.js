// Every MDX file under src/content is a page, served at its path without the extension and
// with a trailing "index" dropped:
//   src/content/index.mdx               -> /
//   src/content/editors-guide/index.mdx -> /editors-guide/
//   src/content/faq.mdx                 -> /faq/
export function routeFromFile(file) {
  const route = file
    .replace(/^\.\/content/, '')
    .replace(/\.mdx$/, '')
    .replace(/\/index$/, '/');

  return normalizeRoute(route);
}

// Maps a browser pathname onto the route keys above: "/faq" and "/faq/index.html" -> "/faq/".
export function normalizeRoute(pathname) {
  const route = pathname.replace(/index\.html$/, '');

  return route.endsWith('/') ? route : `${route}/`;
}
