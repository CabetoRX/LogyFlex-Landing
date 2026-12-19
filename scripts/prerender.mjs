import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true, watch: null }, optimizeDeps: { noDiscovery: true, entries: [] }, appType: 'custom' });
try {
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
  const template = await readFile('dist/index.html', 'utf8');
  for (const path of ['/', '/manuales/', '/manuales/agropack/']) {
    const { html, head } = render(path);
    const output = template.replace(/<title>.*?<\/title>/s, '').replace('</head>', `${head}</head>`).replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    const directory = `dist${path}`;
    await mkdir(directory, { recursive: true });
    await writeFile(`${directory}index.html`, output);
    console.log(`Prerendered ${path}`);
  }
} finally {
  await server.close();
}
