import React from 'react';
import { renderToString } from 'react-dom/server';
import { Helmet } from 'react-helmet';
import HomePage from './pages/HomePage';

export function render() {
  const html = renderToString(<HomePage />);
  const head = Helmet.renderStatic();
  return { html, head: head.title.toString() + head.meta.toString() + head.link.toString() + head.script.toString() };
}
