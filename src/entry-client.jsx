import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { loadPage } from './pages.client.js';

const root = document.getElementById('root');

// Prerendered pages record the route they were built for ("" for the not-found page), so React
// hydrates the page the server rendered even when a host serves one page's HTML at another
// address. The dev server's empty shell has no route, so it falls back to the address.
const route = root.dataset.route ?? window.location.pathname;

const page = route === '' ? null : await loadPage(route);

const app = <App page={page} />;

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
