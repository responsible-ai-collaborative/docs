# AI Incident Database Docs

Documentation for the [AI Incident Database](https://incidentdatabase.ai/), published at [docs.raicollab.org](https://docs.raicollab.org/).

The site is built with [Vite](https://vite.dev/), [React](https://react.dev/), and [MDX](https://mdxjs.com/). Each page is rendered to static HTML at build time, then React takes over in the browser.

## Developing

Requires Node.js 20.19 or later.

```sh
npm ci
npm run dev       # live-reloading dev server
npm run build     # static site in dist/site
npm run preview   # serve the built site locally
```

## Adding a page

Add an `.mdx` file under `src/content`. Its path sets its address:

| File | Address |
| --- | --- |
| `src/content/index.mdx` | `/` |
| `src/content/editors-guide/index.mdx` | `/editors-guide/` |
| `src/content/faq.mdx` | `/faq/` |

Front matter sets the page title and description:

```mdx
---
title: Frequently Asked Questions
description: Answers to common questions about the AI Incident Database.
---
```

## Deploying

Every push to `main` builds the site and deploys it to GitHub Pages with `.github/workflows/deploy.yml`. Pull requests are built but not deployed.
