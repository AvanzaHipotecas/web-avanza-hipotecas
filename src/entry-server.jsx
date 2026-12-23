import React from 'react';
import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Helmet } from 'react-helmet';
import App from '@/App';

// Renderiza una ruta a HTML y devuelve { html, helmet }.
// Espera a que carguen las páginas con lazy() antes de terminar.
export function render(url) {
  return new Promise((resolve, reject) => {
    let html = '';
    const sink = new PassThrough();
    sink.on('data', (chunk) => { html += chunk.toString('utf8'); });
    sink.on('end', () => {
      const helmet = Helmet.renderStatic();
      resolve({ html, helmet });
    });

    const { pipe } = renderToPipeableStream(
      <StaticRouter location={url}>
        <App />
      </StaticRouter>,
      {
        onAllReady() { pipe(sink); },
        onShellError(err) { reject(err); },
        onError(err) { reject(err); },
      }
    );
  });
}
