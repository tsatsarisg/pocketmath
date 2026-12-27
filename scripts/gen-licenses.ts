// Writes the licences of the libraries whose code is in the built site. They ask to go with every copy of it.
import { existsSync } from 'node:fs'
import { readdir, readFile, realpath, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

interface Package {
  name: string
  version?: string
  license?: string
  dependencies?: Record<string, string>
}

const root = fileURLToPath(new URL('../', import.meta.url))
const read = async (folder: string) => JSON.parse(await readFile(join(folder, 'package.json'), 'utf8')) as Package

/** Next.js needs most of its packages only to build. These are the ones the browser gets. */
const FROM_NEXT = ['@swc/helpers', 'next/dist/compiled/process']
/** Its base styles are in the site's CSS. */
const FROM_DEVELOPMENT = ['tailwindcss']

/** Where a package is, as seen from another one. */
async function find(name: string, from: string) {
  const folders = createRequire(join(from, 'package.json')).resolve.paths(name) ?? []
  const folder = folders.map((path) => join(path, name)).find((path) => existsSync(join(path, 'package.json')))
  if (folder === undefined) {
    throw new Error(`${name} is not installed.`)
  }
  return realpath(folder)
}

const notices = new Map<string, string>()

async function add(name: string, from: string): Promise<void> {
  const folder = await find(name, from)
  if (notices.has(folder)) {
    return
  }
  const { name: title, version, license, dependencies = {} } = await read(folder)
  const file = (await readdir(folder)).find((entry) => /^licen[cs]e(\.|$)/i.test(entry))
  if (file === undefined) {
    throw new Error(`${title} has no license file.`)
  }
  const heading = [title, version, license && `(${license})`].filter(Boolean).join(' ')
  notices.set(folder, `${heading}\n\n${(await readFile(join(folder, file), 'utf8')).trim()}`)
  for (const dependency of name === 'next' ? FROM_NEXT : Object.keys(dependencies)) {
    await add(dependency, folder)
  }
}

for (const name of [...Object.keys((await read(root)).dependencies ?? {}), ...FROM_DEVELOPMENT]) {
  await add(name, root)
}
const separator = `\n\n${'-'.repeat(80)}\n\n`
await writeFile(join(root, 'out/third-party-licenses.txt'), `${[...notices.values()].toSorted().join(separator)}\n`)
console.log(`Wrote the licenses of ${notices.size} libraries.`)
