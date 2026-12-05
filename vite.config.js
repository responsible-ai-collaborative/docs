import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import remarkHeadings from './src/remark-headings.js';
import rehypeTableLabels from './src/rehype-table-labels.js';

export default defineConfig({
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        // Lets MDX pages use components such as <Box> without importing them (see src/App.jsx).
        providerImportSource: '@mdx-js/react',
        // YAML front matter becomes a `frontmatter` export (title, description, and so on), and
        // headings get ids plus a `toc` export for the contents rail.
        remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, remarkGfm, remarkHeadings],
        // Table cells get their column name, for the stacked layout on phones.
        rehypePlugins: [rehypeTableLabels],
      }),
    },
    react({ include: /\.(jsx|js|mdx)$/ }),
  ],
  define: {
    // The commit shown in the footer. GitHub Actions sets GITHUB_SHA; local builds leave it out.
    'import.meta.env.VITE_COMMIT_SHA': JSON.stringify(process.env.GITHUB_SHA ?? ''),
  },
  build: {
    // The client entry awaits the current page's module before hydrating.
    target: 'es2022',
  },
});
