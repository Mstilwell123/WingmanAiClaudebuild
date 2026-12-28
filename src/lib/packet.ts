import { fieldLabels, homeChecks, sceneSteps } from '../data/accident'
import { ACCIDENT_LINE } from '../data/copy'
import type { Incident, Media } from './db'

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
export const when = (iso: string) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
export const stepTitle = (id: string) => sceneSteps.find((s) => s.id === id)?.title ?? (id === 'safe-spot' ? 'From a safe spot' : id === 'home' ? 'After getting home' : id === 'cards' ? 'License and insurance cards' : 'Walkaround')
export const mediaName = (m: Media, n: number) => {
  const ext = m.type.includes('mp4') ? 'mp4' : m.type.includes('webm') ? 'webm' : m.type.includes('png') ? 'png' : m.type.includes('heic') ? 'heic' : 'jpg'
  return `${String(n + 1).padStart(2, '0')}-${m.kind}-${m.step}.${ext}`
}

/** One self-contained HTML file. Photos are embedded; videos are listed and shared beside it. */
export function packetHtml(i: Incident, media: Media[], photos: Record<string, string>): string {
  const row = (k: string, v: string, at: string) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td><td>${esc(when(at))}</td></tr>`
  const table = (title: string, rows: string[]) => (rows.length ? `<h2>${title}</h2><table><tr><th>Item</th><th>Recorded</th><th>Time saved</th></tr>${rows.join('')}</table>` : '')
  const details = Object.keys(fieldLabels).flatMap((k) => { const d = i.details[k]; return d?.value ? [row(fieldLabels[k]!, d.value, d.at)] : [] })
  const kinds = { note: 'Note', call: 'Phone call', message: 'Message' }
  const checks = homeChecks.flatMap(([k, l]) => { const c = i.home[k]; return c ? [row(l, c.result === 'ok' ? 'OK' : 'Problem found', c.at)] : [] })
  const loc = i.location ? row('Location', `${i.location.lat.toFixed(5)}, ${i.location.lon.toFixed(5)} (within ${Math.round(i.location.accuracy)} m)`, i.location.at) : ''
  const fig = (m: Media, n: number) => m.kind === 'photo' && photos[m.id]
    ? `<figure><img src="${esc(photos[m.id]!)}" alt="${esc(stepTitle(m.step))}"><figcaption>${esc(stepTitle(m.step))}, saved ${esc(when(m.at))}</figcaption></figure>`
    : `<p>Separate file: ${esc(mediaName(m, n))}${m.kind === 'video' ? (m.sound ? ', with sound' : ', no sound') : ''}, saved ${esc(when(m.at))}</p>`
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Accident packet</title><style>
body{font:16px/1.5 system-ui,sans-serif;color:#14213d;max-width:800px;margin:0 auto;padding:16px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #c9d8f7;padding:8px;text-align:left;vertical-align:top;overflow-wrap:anywhere}img{max-width:100%;max-height:600px}figure{margin:16px 0;break-inside:avoid}
</style></head><body><h1>Accident packet</h1><p>Record started ${esc(when(i.createdAt))}. Last updated ${esc(when(i.updatedAt))}.</p><p>${esc(ACCIDENT_LINE)}</p>
<p>Times are when each item was saved on the phone.</p>
${table('Details', [loc, ...details].filter(Boolean))}${table('Notes from the scene', i.notes.map((n) => row(kinds[n.kind], n.text, n.at)))}
${table('Checks at home', checks)}${table('Calls and messages afterward', i.log.map((n) => row(kinds[n.kind], n.text, n.at)))}
${media.length ? '<h2>Photos and videos</h2>' + media.map(fig).join('') : ''}</body></html>`
}
const dataUrl = (b: Blob) => new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = () => no(r.error); r.readAsDataURL(b) })

export async function buildPacket(i: Incident, media: Media[]): Promise<File[]> {
  const photos: Record<string, string> = {}
  for (const m of media) if (m.kind === 'photo') photos[m.id] = await dataUrl(m.blob)
  const html = new File([packetHtml(i, media, photos)], `accident-packet-${i.createdAt.slice(0, 10)}.html`, { type: 'text/html' })
  const videos = media.flatMap((m, n) => (m.kind === 'video' ? [new File([m.blob], mediaName(m, n), { type: m.type.split(';')[0] })] : []))
  return [html, ...videos]
}
