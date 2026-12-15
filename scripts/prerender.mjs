import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true, watch: null }, optimizeDeps: { noDiscovery: true, entries: [] }, appType: 'custom' });
try {
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
  const { html, head } = render();
  const template = await readFile('dist/index.html', 'utf8');
  const output = template.replace(/<title>.*?<\/title>/s, '').replace('</head>', `${head}</head>`).replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  await writeFile('dist/index.html', output);
  console.log('Prerendered homepage with content, metadata and local business structured data.');
} finally {
  await server.close();
}
