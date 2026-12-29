/** Everything here stays in this browser. No function in this file uploads it. Only transcribe.ts can send a recording, after a yes. */
export type Words = { who: number; text: string }[]
export interface Stamped { value: string; at: string }
export interface LogEntry { id: string; at: string; kind: 'note' | 'call' | 'message'; text: string }
export interface Incident {
  id: string; createdAt: string; updatedAt: string
  hurt?: 'yes' | 'no'; safe?: 'yes' | 'no'
  details: Record<string, Stamped>
  notes: LogEntry[]
  log: LogEntry[]
  home: Record<string, { result: 'ok' | 'problem'; at: string }>
  steps: string[]
  location?: { lat: number; lon: number; accuracy: number; at: string }
}
export interface Media { id: string; incidentId: string; kind: 'photo' | 'video' | 'audio'; section: 'scene' | 'home' | 'talk'; step: string; at: string; type: string; blob: Blob; sound?: boolean; words?: Words }
export interface Contact { name: string; phone: string }

let opening: Promise<IDBDatabase> | undefined
function open(): Promise<IDBDatabase> {
  return (opening ??= new Promise<IDBDatabase>((resolve, reject) => {
    const r = indexedDB.open('wingman', 1)
    r.onupgradeneeded = () => {
      r.result.createObjectStore('incidents', { keyPath: 'id' })
      r.result.createObjectStore('media', { keyPath: 'id' }).createIndex('incidentId', 'incidentId')
      r.result.createObjectStore('settings')
    }
    r.onsuccess = () => resolve(r.result)
    r.onerror = () => reject(r.error)
  }).catch((e) => { opening = undefined; throw e }))
}
/** Resolves only when the transaction has committed, so "Saved" on screen means saved. */
async function run<T>(stores: string | string[], mode: IDBTransactionMode, fn: (t: IDBTransaction) => IDBRequest<T> | void): Promise<T> {
  const db = await open()
  return new Promise((resolve, reject) => {
    const t = db.transaction(stores, mode)
    const req = fn(t)
    t.oncomplete = () => resolve((req ? req.result : undefined) as T)
    t.onerror = () => reject(t.error)
    t.onabort = () => reject(t.error ?? new Error('Not saved'))
  })
}
export const uid = () => crypto.randomUUID()
export const now = () => new Date().toISOString()

export async function createIncident(): Promise<Incident> {
  const at = now()
  const i: Incident = { id: uid(), createdAt: at, updatedAt: at, details: {}, notes: [], log: [], home: {}, steps: [] }
  await run('incidents', 'readwrite', (t) => t.objectStore('incidents').put(i))
  return i
}
export const getIncident = (id: string) => run<Incident | undefined>('incidents', 'readonly', (t) => t.objectStore('incidents').get(id))
export const listIncidents = async () =>
  (await run<Incident[]>('incidents', 'readonly', (t) => t.objectStore('incidents').getAll())).sort((a, b) => b.createdAt.localeCompare(a.createdAt))

/** Reads and writes in one transaction, so quick back-to-back saves can't overwrite each other. */
export async function updateIncident(id: string, change: (i: Incident) => void): Promise<Incident> {
  let result: Incident | undefined
  await run('incidents', 'readwrite', (t) => {
    const s = t.objectStore('incidents')
    const get = s.get(id)
    get.onsuccess = () => {
      if (!get.result) return
      result = get.result as Incident
      change(result)
      result.updatedAt = now()
      s.put(result)
    }
  })
  if (!result) throw new Error('This record is no longer on this device.')
  return result
}
export const deleteIncident = (id: string) =>
  run<void>(['incidents', 'media'], 'readwrite', (t) => {
    t.objectStore('incidents').delete(id)
    const cur = t.objectStore('media').index('incidentId').openCursor(id)
    cur.onsuccess = () => { if (cur.result) { cur.result.delete(); cur.result.continue() } }
  })
export const addMedia = (m: Media) => run('media', 'readwrite', (t) => t.objectStore('media').put(m))
export const deleteMedia = (id: string) => run<undefined>('media', 'readwrite', (t) => t.objectStore('media').delete(id))
export const listMedia = async (incidentId: string) =>
  (await run<Media[]>('media', 'readonly', (t) => t.objectStore('media').index('incidentId').getAll(incidentId))).sort((a, b) => a.at.localeCompare(b.at))

export const getContact = () => run<Contact | undefined>('settings', 'readonly', (t) => t.objectStore('settings').get('contact'))
export const saveContact = (c: Contact) => run('settings', 'readwrite', (t) => t.objectStore('settings').put(c, 'contact'))
export const deleteContact = () => run<undefined>('settings', 'readwrite', (t) => t.objectStore('settings').delete('contact'))

export async function storageIsLow(): Promise<boolean> {
  const e = await navigator.storage?.estimate?.().catch(() => undefined)
  return !!e?.quota && e.quota - (e.usage ?? 0) < 200 * 1024 * 1024
}
