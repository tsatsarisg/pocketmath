// Serves the built site as GitHub Pages does: under /pocketmath, with addresses that leave out .html.
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname } from 'node:path'

const BASE = '/pocketmath'
const PORT = Number(process.env.PORT ?? 4320)
const out = new URL('../out/', import.meta.url)
const TYPES = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
}

const read = (file) => readFile(new URL(file, out)).then((body) => ({ body, type: TYPES[extname(file)] }))

createServer(async (request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost')
  const file = pathname.startsWith(`${BASE}/`) ? pathname.slice(BASE.length + 1) || 'index.html' : '404.html'
  const found = await read(file)
    .catch(() => read(`${file}.html`))
    .catch(() => null)
  const { body, type } = found ?? (await read('404.html'))
  response.writeHead(found ? 200 : 404, { 'content-type': type ?? 'application/octet-stream' }).end(body)
}).listen(PORT, 'localhost', () => {
  console.log(`http://localhost:${PORT}${BASE}/`)
})
