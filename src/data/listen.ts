import type { Category } from './categories'
import type { RouteId } from './routes'

/** ask: get a yes first. tell: say it out loud, as with an officer. note: a voice memo after the event. */
export type ListenKind = 'ask' | 'tell' | 'note'
export const listenWords: Record<ListenKind, { lead: string; first: string; button: string; during: string; rule: string }> = {
  ask: {
    lead: 'Ask first. You can say:',
    first: "I want to remember this. Is it okay with everyone if I record?",
    button: 'They said yes: start listening',
    during: "I'm recording this. Is that okay with everyone?",
    rule: 'State laws differ. Some say everyone must be told, and some say everyone must agree. Courts and some offices do not allow recording.',
  },
  tell: {
    lead: 'Tap the button before they reach you. Then say:',
    first: "Officer, I'm recording this on my phone.",
    button: 'Start listening',
    during: "Officer, I'm recording this on my phone.",
    rule: "Keep your hands where they can see them. Never reach for your phone once an officer is with you. Don't get in their way or argue about recording. State laws differ.",
  },
  note: {
    lead: "Hang up or step away first. Then say what happened while it's fresh:",
    first: 'Who it was, what they wanted, the phone number, and the date and time.',
    button: 'Start a voice note',
    during: 'Who it was, what they wanted, the phone number, and the date and time.',
    rule: "This is a note to yourself. Don't record someone else on a call here.",
  },
}
const notes = new Set(['cat-08', 'cat-31', 'cat-82', 'cat-83', 'cat-87'])
export const listenKind = (c: Category): ListenKind =>
  c.id === 'cat-71' ? 'tell' : notes.has(c.id) || c.cluster === 'Phone and Impersonation Scams' || c.cluster === 'Online, Romance and Money Scams' ? 'note' : 'ask'

export const people: { name: string; to: string }[] = [
  { name: 'Doctor', to: '/medical/doctor-visit' },
  { name: 'Attorney', to: '/listen/attorney' },
  { name: 'Police officer', to: '/category/cat-71' },
  { name: 'Other driver', to: '/accident' },
  { name: 'Contractor', to: '/category/cat-37' },
  { name: 'Landlord', to: '/category/cat-49' },
  { name: 'Car dealer', to: '/category/cat-57' },
  { name: 'Insurance adjuster', to: '/category/cat-48' },
  { name: 'Mechanic', to: '/category/cat-55' },
  { name: 'Employer', to: '/category/cat-67' },
  { name: 'Dentist', to: '/category/cat-05' },
  { name: 'Pharmacist', to: '/category/cat-02' },
  { name: 'Nursing home', to: '/category/cat-07' },
  { name: 'Vet', to: '/category/cat-79' },
  { name: 'Real estate agent', to: '/category/cat-43' },
  { name: 'Mortgage lender', to: '/category/cat-45' },
  { name: 'Banker', to: '/category/cat-36' },
  { name: 'Debt collector', to: '/category/cat-61' },
  { name: 'Door-to-door seller', to: '/category/cat-39' },
  { name: 'Funeral home', to: '/category/cat-17' },
]
/** General tips. No outside source, and the page says so. */
export const attorney: { intro: string; ask: string[]; watch: string[]; routes: RouteId[] } = {
  intro: 'Bring your papers in date order, and start with the deadline you are worried about.',
  ask: [
    'Have you handled cases like mine? How did they turn out?',
    'What are my choices, and what happens if I do nothing?',
    'What deadlines do I have?',
    'How do you charge, and what could the total be? Can I have that in writing?',
    'Who will do the work, and how will you keep me posted?',
    'What should I not say or sign while this is going on?',
  ],
  watch: [
    'Sharing the recording can make a private talk with your lawyer less protected. Ask the lawyer before you share it with anyone.',
    'They promise you will win. No lawyer can promise that.',
    "They want you to sign today and won't let you read the agreement at home.",
  ],
  routes: ['legal', 'local'],
}
