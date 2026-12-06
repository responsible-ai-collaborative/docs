# AI Incident Database Docs

Documentation for the [AI Incident Database](https://incidentdatabase.ai/), published at [docs.incidentdatabase.ai](https://docs.incidentdatabase.ai/).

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

Front matter can also fill in the masthead above the page text: `eyebrow` (the small label beside the logo), `lede`, `version`, `date`, `authors`, `status`, and `cite` (the id of the heading that explains how to cite the page). See `src/content/editors-guide/index.mdx`.

## Writing pages

- **Headings get ids automatically.** An id is the heading text, lowercased, with spaces removed (`## Quick Definitions` → `#quickdefinitions`). This is the scheme incidentdatabase.ai used for the editor's guide, so old links into it still work.
- **Contents.** Pages with four or more `##` headings get a contents rail beside the text on wide screens, and a collapsible contents list on narrow ones. The rail splits into groups where numbered headings (`## 1 …`) and lettered appendices (`## A …`) begin.
- **`<Box>`** sets a passage apart on a shaded background.
- **`<Callout label="…">`** sets out a labelled rule, test, or template.
- **Breadcrumbs** (incidentdatabase.ai › docs › page title) sit in a bar that stays at the top of the window, like the search box on bib.incidentdatabase.ai. The bar follows the masthead. To put it lower, such as after a page's introduction, add `breadcrumbs: inline` to the front matter and `<Breadcrumbs />` where it should go, as the editor's guide does beneath its "Quick access" line.
- **Tables** can be Markdown or HTML. On phones each row stacks into a block, with every cell labelled by its column heading.
- **Links:** write `[text](url)` rather than `<a href="url">url</a>`. A bare URL inside an `<a>` tag becomes a second, nested link, which browsers reject.

## Footer

The footer links incidentdatabase.ai, this site, and [bib.incidentdatabase.ai](https://bib.incidentdatabase.ai/), and the three sites share it. Its links are in `src/footer.js`. When you change them, make the same change in the `footer` section of `site/gatsby-site/config.js` in [responsible-ai-collaborative/aiid](https://github.com/responsible-ai-collaborative/aiid) and in the footer of `index.html` in [responsible-ai-collaborative/bibliography](https://github.com/responsible-ai-collaborative/bibliography).

## Deploying

Every push to `main` builds the site and deploys it to GitHub Pages with `.github/workflows/deploy.yml`. Pull requests are built but not deployed.
