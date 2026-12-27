import raw from './guides.json'
import type { RouteId } from './routes'

export interface GuideItem { text: string; source?: string }
export interface Guide {
  intro: string
  say: string
  do: GuideItem[]
  ask: GuideItem[]
  facts: GuideItem[]
  watch: GuideItem[]
  varies?: string
  routes: RouteId[]
}
/** Made by `npm run content` from content/. Edit the text there, not in guides.json. */
export const guides = raw.guides as Record<string, Guide>
export const guideSources = raw.sources as Record<string, { url: string; org: string; title: string }>
export const GUIDES_CHECKED = 'December 27, 2026'
