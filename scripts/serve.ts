// Serves the built site as GitHub Pages does: under /pocketmath, with addresses that leave out .html.
import { readFile } from 'node:fs/promises'
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http'
import { extname } from 'node:path'

import { BASE_PATH } from '../src/shared/site.ts'

const PORT = Number(process.env['PORT'] ?? 4320)
const out = new URL('../out/', import.meta.url)
const TYPES: Record<string, string> = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
}

/** Reads a file of the built site. The `./` keeps an address such as `//etc/passwd` inside it. */
async function read(file: string) {
  const url = new URL(`./${file}`, out)
  if (!url.href.startsWith(out.href)) {
    throw new Error(`Outside the site: ${file}`)
  }
  return { body: await readFile(url), type: TYPES[extname(file)] ?? 'application/octet-stream' }
}

async function find(pathname: string) {
  if (!pathname.startsWith(`${BASE_PATH}/`)) {
    return null
  }
  const file = pathname.slice(BASE_PATH.length + 1) || 'index.html'
  return read(file)
    .catch(() => read(`${file}.html`))
    .catch(() => null)
}

async function respond(request: IncomingMessage, response: ServerResponse) {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost')
  const found = await find(pathname)
  const { body, type } = found ?? (await read('404.html'))
  response.writeHead(found ? 200 : 404, { 'content-type': type }).end(body)
}

createServer((request, response) => {
  respond(request, response).catch((error: unknown) => {
    console.error(error)
    response.writeHead(500).end()
  })
}).listen(PORT, 'localhost', () => {
  console.log(`http://localhost:${PORT}${BASE_PATH}/`)
})
