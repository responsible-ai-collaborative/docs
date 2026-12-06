import { normalizeRoute, routeFromFile } from './routes.js';

// In the browser each page is its own chunk, loaded only on the page that needs it.
const loaders = Object.fromEntries(
  Object.entries(import.meta.glob('./content/**/*.mdx')).map(([file, load]) => [
    routeFromFile(file),
    load,
  ])
);

export async function loadPage(pathname) {
  const load = loaders[normalizeRoute(pathname)];

  if (!load) return null;

  const module = await load();

  return {
    route: normalizeRoute(pathname),
    Content: module.default,
    frontmatter: module.frontmatter ?? {},
    toc: module.toc ?? [],
  };
}
