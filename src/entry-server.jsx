import React from 'react';
import { renderToString } from 'react-dom/server';
import { Helmet } from 'react-helmet';
import HomePage from './pages/HomePage';
import ManualsPage from './pages/ManualsPage';

export function render(path = '/') {
  const page = path === '/manuales/' ? <ManualsPage /> : path === '/manuales/agropack/' ? <ManualsPage detail /> : <HomePage />;
  const html = renderToString(page);
  const head = Helmet.renderStatic();
  return { html, head: head.title.toString() + head.meta.toString() + head.link.toString() + head.script.toString() };
}
