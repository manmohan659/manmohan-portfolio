import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { build, createServer } from 'vite'

// Render the same JSX as the development server, without shipping React for
// a static page. Native links and CSS handle the interactions.
await build({ build: { modulePreload: false } })
const server = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true, include: [] },
  esbuild: { jsx: 'automatic' },
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
})
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const template = await readFile('dist/index.html', 'utf8')
  const markup = renderToStaticMarkup(createElement(App))
  await writeFile('dist/index.html', template.replace('<div id="root"></div>', () =>
    `<div id="root">${markup}</div>`
  ))
} finally {
  await server.close()
}
