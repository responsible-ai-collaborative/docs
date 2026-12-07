import { MDXProvider } from '@mdx-js/react';
import { Children, createContext, isValidElement, useContext, useEffect, useMemo, useState } from 'react';
import { footerGroups } from './footer.js';
import './styles.css';

// Whether any element inside `children` is a link.
const containsLink = (children) =>
  Children.toArray(children).some(
    (child) =>
      isValidElement(child) && (child.props.href !== undefined || containsLink(child.props.children))
  );

// Section headings link to themselves, so clicking one puts the section's address in the
// location bar, ready to copy and share. A heading that already holds a link, such as the
// home page's links to each page, gets a separate "#" link instead, since links can't nest.
const linkedHeading = (Tag) =>
  function LinkedHeading({ id, children, ...props }) {
    if (!id) return <Tag {...props}>{children}</Tag>;

    return (
      <Tag id={id} {...props}>
        {containsLink(children) ? (
          <>
            {children}
            <a className="heading-mark" href={`#${id}`} aria-label="Link to this section">
              #
            </a>
          </>
        ) : (
          <a className="heading-link" href={`#${id}`}>
            {children}
          </a>
        )}
      </Tag>
    );
  };

// Components MDX pages can use without importing them.
const components = {
  h2: linkedHeading('h2'),
  h3: linkedHeading('h3'),
  h4: linkedHeading('h4'),
  h5: linkedHeading('h5'),
  h6: linkedHeading('h6'),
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
  const { route, frontmatter, source } = useContext(PageContext);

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
            {i === crumbs.length - 1 ? (
              <>
                <span aria-current="page">{text}</span>
                <SourceLink href={source} />
              </>
            ) : (
              <a href={href}>{text}</a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// The GitHub mark beside the page name, linking to the page's source so readers can see how
// it is written and propose changes. The mark is Bootstrap Icons' "github" (MIT).
function SourceLink({ href }) {
  const label = 'View the source of this page on GitHub and propose changes';

  return (
    <a className="crumbs-source" href={href} title={label} aria-label={label}>
      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
      </svg>
    </a>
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

// The rail lists a page's second-level headings in up to three groups, as on
// bib.incidentdatabase.ai: opening material, numbered sections, then lettered appendices.
// Every page with at least one such heading gets it.
function contentsGroups(toc) {
  const sections = toc.filter(({ depth }) => depth === 2);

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
