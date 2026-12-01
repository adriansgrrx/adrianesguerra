import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

const rootElement = document.getElementById('root');

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Pages are pre-rendered at build time (see scripts/prerender.js); hydrate them
// instead of re-rendering from scratch. Fall back to a client render in dev.
if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
