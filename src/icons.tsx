import type { ReactNode } from 'react'

/** Small line drawings. They sit next to words and never replace them. */
const art = {
  home: <path d="m3 11 9-8 9 8M5.5 9v11h13V9M10 20v-6h4v6" />,
  list: <path d="M8 6h13M8 12h13M8 18h13M3.5 6h.1M3.5 12h.1M3.5 18h.1" />,
  alert: <path d="M12 3 2.5 20h19zM12 10v4.5M12 17.3v.2" />,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></>,
  Doctor: <><path d="M6 3H4.5v5a4.5 4.5 0 0 0 9 0V3H12M9 12.5V15a5 5 0 0 0 10 0v-2.5" /><circle cx="19" cy="10.5" r="2" /></>,
  Attorney: <path d="M12 3v18M7.5 21h9M5 6.5h14M5 6.5 2.5 13h5zM19 6.5 16.5 13h5zM2.5 13a2.5 2.5 0 0 0 5 0M16.5 13a2.5 2.5 0 0 0 5 0" />,
  'Police officer': <><path d="M12 2.5 20 5.5v6c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10v-6z" /><path d="m12 8 1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4z" /></>,
  'Other driver': <><path d="M3 16v-3.5l2-5.2A2 2 0 0 1 6.9 6h10.2A2 2 0 0 1 19 7.3l2 5.2V16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM3.5 12.5h17" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></>,
  Contractor: <path d="m14.5 11.5-8.7 8.7a1.9 1.9 0 0 1-2.7-2.7l8.7-8.7M10.5 7.5 15 3h2.5L21 6.5v2.8l-2.2 2.2-3-3-2.3 2z" />,
  Landlord: <><circle cx="8" cy="15.5" r="4.5" /><path d="m11.2 12.3 8.8-8.8M16 7.5l3 3M13.5 10l2 2" /></>,
  'Car dealer': <><path d="M12.5 3H20a1 1 0 0 1 1 1v7.5L12 20.7a1.5 1.5 0 0 1-2.1 0l-6.6-6.6a1.5 1.5 0 0 1 0-2.1z" /><circle cx="16.5" cy="7.5" r="1.5" /></>,
  'Insurance adjuster': <path d="M12 2.5V4M3 13a9 9 0 0 1 18 0c-1-1.3-2-1.8-3-1.8s-2.2.5-3 1.8c-.8-1.3-2-1.8-3-1.8s-2.2.5-3 1.8c-.8-1.3-2-1.8-3-1.8s-2 .5-3 1.8M12 11.5V18a2.2 2.2 0 0 0 4.4 0" />,
  Mechanic: <path d="M14.5 6.2a4.6 4.6 0 0 1 5.8-2.3l-2.9 2.9.4 2.4 2.4.4 1-2.9a4.6 4.6 0 0 1-6 5.9l-7.6 7.6a2.1 2.1 0 0 1-3-3l7.6-7.6a4.6 4.6 0 0 1 2.3-3.4z" transform="translate(-1 0)" />,
  Employer: <><rect x="3" y="7.5" width="18" height="12.5" rx="2" /><path d="M8.5 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v2M3 13h18M12 12v2.5" /></>,
  Dentist: <path d="M12 5.5C10.5 4 8.8 3.5 7.3 3.7 5 4 3.8 6 4 8.5c.2 2.3 1.2 3.5 1.6 5.8.4 2.4.4 6 2.2 6 2 0 1.7-6 4.2-6s2.2 6 4.2 6c1.8 0 1.8-3.6 2.2-6 .4-2.3 1.4-3.5 1.6-5.8.2-2.5-1-4.5-3.3-4.8-1.5-.2-3.2.3-4.7 1.8z" />,
  Pharmacist: <><rect x="1.5" y="8" width="21" height="8" rx="4" transform="rotate(-45 12 12)" /><path d="m9.2 9.2 5.6 5.6" /></>,
  'Nursing home': <path d="M3 5v14M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-7v6M7 13.2a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4z" />,
  Vet: <><path d="M12 12c-2.5 0-5 2.6-5 5 0 1.5 1.1 2.5 2.5 2.5 1 0 1.5-.5 2.5-.5s1.5.5 2.5.5c1.4 0 2.5-1 2.5-2.5 0-2.4-2.5-5-5-5z" /><ellipse cx="9" cy="6.5" rx="1.6" ry="2.2" /><ellipse cx="15" cy="6.5" rx="1.6" ry="2.2" /><ellipse cx="4.8" cy="11" rx="1.5" ry="2" /><ellipse cx="19.2" cy="11" rx="1.5" ry="2" /></>,
  'Real estate agent': <path d="M5 21V3M3 5.5h15M8 5.5v2.5M16 5.5v2.5M7 8h11v7H7z" />,
  'Mortgage lender': <><path d="m3 11 9-8 9 8M5.5 9v11.5h13V9" /><path d="M14 11.8c-.4-.7-1.1-1-2-1-1.1 0-2 .6-2 1.6 0 2.2 4.1 1 4.1 3.2 0 1-.9 1.6-2.1 1.6-1 0-1.8-.4-2.2-1.1M12 9.7v1.1M12 17.2v1.1" /></>,
  Banker: <path d="m3 9 9-6 9 6zM5 9v9M10 9v9M14 9v9M19 9v9M3 21h18M4 18h16" />,
  'Debt collector': <path d="M5 3h14v18l-2.3-1.6L14.3 21 12 19.4 9.7 21l-2.4-1.6L5 21zM8.5 8h7M8.5 11.5h7M8.5 15h4" />,
  'Door-to-door seller': <path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3.5 21h17M14.5 12v.6M9 6.5h6v2H9z" />,
  'Funeral home': <><circle cx="12" cy="7.5" r="1.7" /><path d="M12 5.8a2 2 0 1 1 1.7 1.7 2 2 0 1 1-1.7 1.7 2 2 0 1 1-1.7-1.7A2 2 0 1 1 12 5.8zM12 11.5V21M12 18c-3 0-4.5-1.3-5-3.5 3 0 4.5 1.2 5 3.5zM12 16c.4-2 1.9-3 4.5-3-.3 2-1.7 3-4.5 3z" /></>,
} satisfies Record<string, ReactNode>
export type IconName = keyof typeof art
export const hasIcon = (n: string): n is IconName => n in art
export const Icon = ({ name }: { name: IconName }) => <svg className="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{art[name]}</svg>
/** The Wingman mark: a bigger silver person with a wing over a smaller gold one, ringed in gold. */
export const Logo = () => (
  <svg className="logo" aria-hidden="true" viewBox="553 33 695 484">
    <defs>
    <linearGradient id="silver" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stopColor="#ffffff"/>
    <stop offset="1" stopColor="#b4c0d3"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#ffd257"/>
    <stop offset="1" stopColor="#f2a50c"/>
    </linearGradient>
    <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stopColor="#ffd257"/>
    <stop offset=".45" stopColor="#ffe9a8"/>
    <stop offset="1" stopColor="#f2a50c"/>
    </linearGradient>
    </defs>
    <circle cx="800" cy="115" r="72" fill="url(#silver)"/>
    <path d="M637 489V365C637 258 700 203 800 203C960 203 1105 320 1156 489C1090 366 1012 290 905 290C815 290 766 345 766 425V489Z" fill="url(#silver)"/>
    <circle cx="908" cy="372" r="48" fill="url(#gold)"/>
    <path d="M807 507C807 450 850 428 906 428S1005 450 1005 507Z" fill="url(#gold)"/>
    <path d="M930 195C1060 176 1210 190 1210 275C1210 372 1010 452 835 495C1000 432 1164 350 1164 266C1164 204 1050 190 930 195Z" fill="url(#ring)"/>
    <path d="M635 373C580 403 559 432 559 460C559 509 650 513 735 490C650 499 581 490 581 455C581 430 602 402 635 373Z" fill="url(#ring)"/>
    <path d="M1178 150Q1184 208 1242 214Q1184 220 1178 278Q1172 220 1114 214Q1172 208 1178 150Z" fill="#ffffff"/>
  </svg>
)
