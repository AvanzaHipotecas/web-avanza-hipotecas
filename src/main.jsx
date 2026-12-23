import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from '@/App';
import '@/index.css';

history.scrollRestoration = 'manual';

const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

const root = document.getElementById('root');

// Si la página viene prerenderizada, React "hidrata" el HTML existente.
// Si no (por ejemplo en `npm run dev`), lo monta desde cero como siempre.
if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
