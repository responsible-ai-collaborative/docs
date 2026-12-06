import { normalizeRoute, routeFromFile, sourceFromFile } from './routes.js';

// In the browser each page is its own chunk, loaded only on the page that needs it.
const loaders = Object.fromEntries(
  Object.entries(import.meta.glob('./content/**/*.mdx')).map(([file, load]) => [
    routeFromFile(file),
    { file, load },
  ])
);

export async function loadPage(pathname) {
  const entry = loaders[normalizeRoute(pathname)];

  if (!entry) return null;

  const module = await entry.load();

  return {
    route: normalizeRoute(pathname),
    source: sourceFromFile(entry.file),
    Content: module.default,
    frontmatter: module.frontmatter ?? {},
    toc: module.toc ?? [],
  };
}
