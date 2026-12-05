import { MDXProvider } from '@mdx-js/react';
import { site } from './site.js';
import './styles.css';

// Components MDX pages can use without importing them.
const components = {};

export default function App({ page }) {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className="site-header">
        <a className="site-name" href="/">
          <img className="site-logo" src="/favicon.png" alt="" width="32" height="32" />
          {site.name}
        </a>
        <a className="site-link" href="https://incidentdatabase.ai/">
          incidentdatabase.ai
        </a>
      </header>
      <main className="reading" id="content">
        {page ? (
          <MDXProvider components={components}>
            <page.Content />
          </MDXProvider>
        ) : (
          <NotFound />
        )}
      </main>
      <footer className="site-footer">
        <p>
          Maintained by the <a href="https://incidentdatabase.ai/about/">Responsible AI Collaborative</a>.
          Source on <a href="https://github.com/responsible-ai-collaborative/docs">GitHub</a>.
        </p>
      </footer>
    </>
  );
}

function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p>
        There is no page at this address. Return to the <a href="/">documentation home</a>.
      </p>
    </>
  );
}
