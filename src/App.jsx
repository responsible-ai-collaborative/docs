import { MDXProvider } from '@mdx-js/react';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { footerGroups } from './footer.js';
import './styles.css';

// Components MDX pages can use without importing them.
const components = {
  // A highlighted passage, such as the guide's governing principle.
  Box: ({ children }) => <aside className="box">{children}</aside>,
  // A labelled rule, test, or template set apart from the running text.
  Callout: ({ label, children }) => (
    <aside className="callout">
      <p className="callout-label">{label}</p>
      {children}
    </aside>
  ),
  Breadcrumbs,
};

// The page being shown, for components rendered from inside its MDX.
const PageContext = createContext(null);

export default function App({ page }) {
  // Hooks run before the not-found return so every render calls them in the same order.
  const groups = useMemo(() => contentsGroups(page?.toc ?? []), [page]);

  if (!page) return <NotFound />;

  const { Content, frontmatter } = page;

  return (
    <PageContext.Provider value={page}>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      {groups.length > 0 && <ContentsRail groups={groups} />}
      <main className="reading" id="top">
        <Masthead frontmatter={frontmatter} />
        {groups.length > 0 && (
          <details className="mobile-contents">
            <summary>Contents</summary>
            <ContentsNav groups={groups} />
          </details>
        )}
        {frontmatter.breadcrumbs !== 'inline' && <Breadcrumbs />}
        <div className="prose" id="content">
          <MDXProvider components={components}>
            <Content />
          </MDXProvider>
        </div>
        {groups.length > 0 && (
          <p className="back-link">
            <a href="#top">Back to top</a>
          </p>
        )}
      </main>
      <Footer />
    </PageContext.Provider>
  );
}

// The breadcrumbs, in a bar that stays at the top of the window like the one holding
// bib.incidentdatabase.ai's search box. It follows the masthead unless the page sets
// `breadcrumbs: inline` in its frontmatter and places <Breadcrumbs /> itself.
function Breadcrumbs() {
  const { route, frontmatter } = useContext(PageContext);

  const crumbs = [
    ['incidentdatabase.ai', 'https://incidentdatabase.ai/'],
    ['docs', '/'],
    ...(route === '/' ? [] : [[frontmatter.title, route]]),
  ];

  return (
    <nav className="crumbs-bar" aria-label="Breadcrumb">
      <ol className="crumbs">
        {crumbs.map(([text, href], i) => (
          <li key={href}>
            {i === crumbs.length - 1 ? <span aria-current="page">{text}</span> : <a href={href}>{text}</a>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Masthead({ frontmatter }) {
  const { eyebrow, title, lede, version, date, authors, status, cite } = frontmatter;

  const details = [authors, status].filter(Boolean);

  return (
    <header className="masthead">
      <div className="masthead-identity">
        <a className="masthead-logo-link" href="https://incidentdatabase.ai/" aria-label="Visit the AI Incident Database">
          <img className="masthead-logo" src="/favicon.png" alt="AI Incident Database logo" width="56" height="56" />
        </a>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      </div>
      {title && <h1>{title}</h1>}
      {lede && <p className="lede">{lede}</p>}
      {(version || date || details.length > 0) && (
        <p className="masthead-meta">
          {(version || date) && <strong>{[version, date].filter(Boolean).join(' · ')}</strong>}
          {details.map((detail) => ` · ${detail}`)}
        </p>
      )}
      {cite && (
        <p className="masthead-meta">
          <a href={`#${cite}`}>How to cite this guide</a>
        </p>
      )}
    </header>
  );
}

// Pages with fewer sections than this read fine without a contents list.
const MIN_SECTIONS_FOR_CONTENTS = 4;

// The rail lists a page's second-level headings in up to three groups, as on
// bib.incidentdatabase.ai: opening material, numbered sections, then lettered appendices.
function contentsGroups(toc) {
  const sections = toc.filter(({ depth }) => depth === 2);

  if (sections.length < MIN_SECTIONS_FOR_CONTENTS) return [];

  const kind = (text) => (/^\d/.test(text) ? 'numbered' : /^[A-Z] /.test(text) ? 'lettered' : null);

  const groups = [];

  let current = null;

  for (const entry of sections) {
    const entryKind = kind(entry.text);

    if (!current || (entryKind && entryKind !== current.kind)) {
      current = { kind: entryKind ?? current?.kind ?? null, entries: [] };
      groups.push(current);
    }

    current.entries.push(entry);
  }

  return groups;
}

function ContentsNav({ groups, current }) {
  return (
    <nav className="contents-nav" aria-label="Contents">
      {groups.map((group) => (
        <div className="nav-group" key={group.entries[0].id}>
          {group.entries.map(({ id, text }) => (
            <a key={id} href={`#${id}`} aria-current={id === current ? 'location' : undefined}>
              {text}
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}

// A fixed rail on wide screens that marks the section being read.
function ContentsRail({ groups }) {
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const headings = groups
      .flatMap((group) => group.entries)
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    let frame = 0;

    const update = () => {
      frame = 0;

      const passed = headings.filter((heading) => heading.getBoundingClientRect().top <= 120);

      setCurrent((passed.at(-1) ?? headings[0])?.id ?? null);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [groups]);

  return (
    <aside className="contents-rail">
      <p className="eyebrow">Contents</p>
      <ContentsNav groups={groups} current={current} />
    </aside>
  );
}

// The commit this build came from, set in vite.config.js; empty outside GitHub Actions.
const commit = import.meta.env.VITE_COMMIT_SHA;

function Footer() {
  return (
    <footer className="site-footer">
      <nav className="footer-groups" aria-label="AI Incident Database sites">
        {footerGroups.map(({ title, links }, i) => (
          <div className="footer-group" key={title}>
            <h2 className="footer-heading">{title}</h2>
            <ul>
              {links.map(([text, href]) => (
                <li key={href}>
                  <a href={href}>{text}</a>
                </li>
              ))}
              {commit && i === footerGroups.length - 1 && (
                <li className="footer-commit">
                  <a href={`https://github.com/responsible-ai-collaborative/docs/commit/${commit}`}>
                    {commit.slice(0, 7)}
                  </a>
                </li>
              )}
            </ul>
          </div>
        ))}
      </nav>
    </footer>
  );
}

function NotFound() {
  return (
    <>
      <main className="reading" id="content">
        <header className="masthead">
          <div className="masthead-identity">
            <a className="masthead-logo-link" href="https://incidentdatabase.ai/" aria-label="Visit the AI Incident Database">
              <img className="masthead-logo" src="/favicon.png" alt="AI Incident Database logo" width="56" height="56" />
            </a>
          </div>
          <h1>Page not found</h1>
        </header>
        <p>
          There is no page at this address. Return to the <a href="/">documentation home</a>.
        </p>
      </main>
      <Footer />
    </>
  );
}
