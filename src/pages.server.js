import { routeFromFile, sourceFromFile } from './routes.js';

// The prerender step renders every page, so the server bundle imports them all up front.
const modules = import.meta.glob('./content/**/*.mdx', { eager: true });

export const pages = Object.fromEntries(
  Object.entries(modules).map(([file, module]) => [
    routeFromFile(file),
    {
      route: routeFromFile(file),
      source: sourceFromFile(file),
      Content: module.default,
      frontmatter: module.frontmatter ?? {},
      toc: module.toc ?? [],
    },
  ])
);
