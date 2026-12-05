import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';

export default defineConfig({
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        // Lets MDX pages use components such as <Box> without importing them (see src/App.jsx).
        providerImportSource: '@mdx-js/react',
        // YAML front matter becomes a `frontmatter` export: title, description, and so on.
        remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, remarkGfm],
      }),
    },
    react({ include: /\.(jsx|js|mdx)$/ }),
  ],
  build: {
    // The client entry awaits the current page's module before hydrating.
    target: 'es2022',
  },
});
