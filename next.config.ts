import type { NextConfig } from 'next'

import { BASE_PATH } from './src/shared/site'

// A static site on GitHub Pages, at https://tsatsarisg.github.io/pocketmath/.
const config: NextConfig = {
  output: 'export',
  basePath: BASE_PATH,
  turbopack: { rules: { '*.css': { loaders: ['@tailwindcss/turbopack'] } } },
  // Greek and English have their own root layouts, so the 404 page needs a document of its own.
  experimental: { globalNotFound: true },
}

export default config
