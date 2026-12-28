/**
 * Phone numbers and official sites shown to users.
 * `checked` is the date the entry was matched to the official source in a web search.
 * Re-check every entry on release day.
 */
export interface Route { name: string; what: string; tel?: string; sms?: string; url?: string; open?: string; hours?: string; source: string; checked: string | null }

const D = '2026-12-27'
export const routes = {
  emergency: { name: '911', what: 'Danger, injury or a medical emergency', tel: '911', hours: '24 hours, every day', source: 'https://www.911.gov', checked: null },
  crisis: { name: '988 Suicide & Crisis Lifeline', what: 'Free, confidential support by call or text', tel: '988', sms: '988', hours: '24 hours, every day', source: 'https://988lifeline.org/get-help/', checked: D },
  aarp: { name: 'AARP Fraud Watch Network Helpline', what: 'Free help with scams. You do not need to be a member', tel: '877-908-3360', hours: 'Monday to Friday, 8 a.m. to 8 p.m. Eastern', source: 'https://www.aarp.org/money/scams-fraud/helpline/', checked: D },
  ftc: { name: 'Report to the FTC', what: 'The federal agency that collects fraud reports', url: 'https://reportfraud.ftc.gov', open: 'Start a report', source: 'https://reportfraud.ftc.gov/faq', checked: D },
  ic3: { name: 'Report to the FBI (IC3)', what: 'For scams that happened online', url: 'https://www.ic3.gov', open: 'Start a report', source: 'https://www.ic3.gov/Home/About', checked: D },
  elderFraud: { name: 'Elder Justice Hotline', what: 'For people 60 and over. They can help you file a fraud report', tel: '833-372-8311', source: 'https://www.ic3.gov/crimeinfo/elderfraud', checked: D },
  eldercare: { name: 'Eldercare Locator', what: 'Finds your local Adult Protective Services, ombudsman and aging services', tel: '800-677-1116', hours: 'Monday to Friday, daytime and early evening', source: 'https://acl.gov/node/67', checked: D },
  legal: { name: 'Free legal aid', what: "For court papers and deadlines. It's for people with low incomes, and offices can't take every case", url: 'https://www.usa.gov/legal-aid', open: 'See how to find legal aid', source: 'https://www.usa.gov/legal-aid', checked: D },
  medicare: { name: '1-800-MEDICARE', what: 'Medicare questions, and your free state counseling program', tel: '800-633-4227', url: 'https://www.medicare.gov/talk-to-someone', open: 'See ways to reach Medicare', hours: '24 hours a day, except some federal holidays', source: 'https://www.medicare.gov/talk-to-someone', checked: D },
  sba: { name: 'Small Business Administration (SBA)', what: 'Questions about starting a business', tel: '800-827-5722', source: 'https://www.usa.gov/start-business', checked: '2026-12-28' },
  cfpb: { name: 'Consumer Financial Protection Bureau', what: 'Free help with a problem with a bank, loan, card or debt collector. They can take your complaint by phone', tel: '855-411-2372', hours: 'Monday to Friday, 9 a.m. to 6 p.m. Eastern', source: 'https://www.consumerfinance.gov/about-us/contact-us/', checked: '2026-12-28' },
  housing: { name: 'Find a housing counselor (HUD)', what: 'Enter your ZIP code to reach a counselor near you', tel: '800-569-4287', source: 'https://www.consumerfinance.gov/mortgagehelp/', checked: '2026-12-28' },
  fair: { name: 'HUD fair housing', what: 'Talk with an intake specialist about housing discrimination', tel: '800-669-9777', source: 'https://www.hud.gov/reporthousingdiscrimination', checked: '2026-12-28' },
  consumer: { name: 'Your state consumer office', what: 'Find the office in your state that takes complaints about a business', url: 'https://www.usa.gov/state-consumer', open: 'Find your state office', source: 'https://www.usa.gov/state-consumer', checked: '2026-12-28' },
  local: { name: '211', what: 'Local help with housing, food, bills and care', tel: '211', source: 'https://www.211.org', checked: D },
} satisfies Record<string, Route>
export type RouteId = keyof typeof routes

/** AARP hours are Monday to Friday, 8 a.m. to 8 p.m. Eastern. Holidays are not known here. */
export function aarpIsOpen(now: Date): boolean {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const hour = Number(get('hour'))
  return !['Sat', 'Sun'].includes(get('weekday')) && hour >= 8 && hour < 20
}
