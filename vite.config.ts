import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Writes sw.js with the exact list of built files, so every screen opens offline after one visit. */
function offline(): Plugin {
  return {
    name: 'offline-service-worker',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const files = [
        '/',
        ...Object.keys(bundle).filter((f) => f !== 'index.html').map((f) => `/${f}`),
        ...readdirSync('public').map((f) => `/${f}`),
      ]
      const hash = createHash('sha256')
      for (const [name, item] of Object.entries(bundle)) hash.update(name + ('code' in item ? item.code : item.source))
      for (const f of readdirSync('public')) hash.update(readFileSync(`public/${f}`))
      const source = readFileSync('src/sw.template.js', 'utf8')
        .replace('__VERSION__', hash.digest('hex').slice(0, 12))
        .replace('__FILES__', JSON.stringify(files))
      this.emitFile({ type: 'asset', fileName: 'sw.js', source })
    },
  }
}

export default defineConfig({
  plugins: [react(), offline()],
  test: { include: ['tests/**/*.test.ts'] },
} as Parameters<typeof defineConfig>[0])
