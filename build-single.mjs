import { build } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

const root = 'D:/ZWTL/MockupWNPApp'
const outDir = process.argv[2]
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'public/controlunion-logo.png')).toString('base64')
const favicon = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(root, 'public/favicon.svg')).toString('base64')

await build({
  root, configFile: false, logLevel: 'warn',
  publicDir: false,
  plugins: [react(), {
    name: 'standalone',
    enforce: 'pre',
    transform(code, id) {
      let c = code
      if (id.endsWith('src/main.jsx')) c = c.replace(/BrowserRouter/g, 'HashRouter')
      if (c.includes('/controlunion-logo.png')) c = c.split('"/controlunion-logo.png"').join(JSON.stringify(logo))
      return c === code ? null : c
    },
  }],
  build: { outDir, emptyOutDir: true, assetsInlineLimit: 1e9, cssCodeSplit: false, modulePreload: false },
})

const dir = path.join(outDir, 'assets')
const files = fs.readdirSync(dir)
const js = fs.readFileSync(path.join(dir, files.find(f => f.endsWith('.js'))), 'utf8').replace(/<\/script/gi, '<\/script')
const css = fs.readFileSync(path.join(dir, files.find(f => f.endsWith('.css'))), 'utf8')
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<link rel="icon" type="image/svg+xml" href="${favicon}" />
<title>ZWTL – Control Union</title>
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script type="module">${js}</script>
</body>
</html>
`
fs.writeFileSync('D:/ZWTL/MockupWNPAppHTML/MockupWNPApp.html', html)
console.log('written', html.length, 'bytes')
