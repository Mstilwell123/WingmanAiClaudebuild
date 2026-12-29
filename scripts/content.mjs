// Turns content/topics/*.txt and content/sources.txt into src/data/guides.json.
// The proof quotes stay in content/ and are not shipped in the app. See content/README.md.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const parts = (l) => l.split(' | ')
const lines = (f) => readFileSync(f, 'utf8').split('\n').filter((l) => l.trim())
export const key = { d: 'do', a: 'ask', f: 'facts', w: 'watch' }

export function build() {
  const sources = Object.fromEntries(lines('content/sources.txt').map((l) => { const [k, url, org, title] = parts(l); return [k, { url, org, title }] }))
  const guides = {}
  let g
  for (const f of readdirSync('content/topics').sort()) for (const l of lines(`content/topics/${f}`)) {
    if (l[0] === '@') { const id = l.slice(1).trim(); if (guides[id]) throw new Error(`${id} appears twice`); g = guides[id] = { intro: '', say: '', do: [], ask: [], facts: [], watch: [], routes: [] }; continue }
    const t = l[0]
    const body = l.slice(3).trim()
    if (l.slice(1, 3) !== ': ') throw new Error(`Can't read: ${l}`)
    if (t === 'i') g.intro = body
    else if (t === 's') g.say = body
    else if (t === 'v') g.varies = body
    else if (t === 'r') g.routes = body.split(/\s+/)
    else if (key[t]) {
      const p = parts(body)
      if (p.length !== 1 && p.length !== 3) throw new Error(`Needs "source | text | quote": ${l}`)
      if (p.length === 3 && !sources[p[0]]) throw new Error(`Unknown source: ${l}`)
      if (t === 'f' && p.length === 1) throw new Error(`A fact needs a source: ${l}`)
      g[key[t]].push(p.length === 3 ? { text: p[1], source: p[0] } : { text: body })
    } else throw new Error(`Can't read: ${l}`)
  }
  return `${JSON.stringify({ sources, guides: Object.fromEntries(Object.entries(guides).sort()) }, null, 1)}\n`
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) writeFileSync('src/data/guides.json', build())
