import type { RouteId } from './routes'

export interface Item { text: string; source: string }
export interface Topic {
  slug: string; title: string; intro: string
  ask: Item[]; bring: Item[]; flags: Item[]; routes: RouteId[]; variesByState?: boolean
}
/** Every item points to one of these. Unsourced items fail the build's tests. */
export const sources: Record<string, { name: string; url: string }> = {
  ahrqVisit: { name: 'AHRQ: Be More Engaged in Your Healthcare', url: 'https://www.ahrq.gov/patients-consumers/patient-involvement/ask-your-doctor/questions-during-appointment.html' },
  ahrqTen: { name: 'AHRQ: The 10 Questions You Should Know', url: 'https://www.ahrq.gov/patients-consumers/patient-involvement/ask-your-doctor/10questions.html' },
  ahrqDx: { name: 'AHRQ: Talk With Your Doctor', url: 'https://www.ahrq.gov/questions/resources/diagnosis/step3.html' },
  hcInternal: { name: 'HealthCare.gov: Internal appeals', url: 'https://www.healthcare.gov/appeal-insurance-company-decision/internal-appeals/' },
  hcExternal: { name: 'HealthCare.gov: External review', url: 'https://www.healthcare.gov/appeal-insurance-company-decision/external-review/' },
  niaChoose: { name: 'National Institute on Aging: How to choose a nursing home or other long-term care facility', url: 'https://www.nia.nih.gov/health/assisted-living-and-nursing-homes/how-choose-nursing-home-or-other-long-term-care-facility' },
}
const i = (source: string, text: string): Item => ({ source, text })

export const topics: Topic[] = [
  {
    slug: 'doctor-visit', title: 'Doctor visit',
    intro: 'Pick your top three questions and ask those first.',
    ask: [
      i('ahrqTen', 'What is this test for, and when will I get the results?'),
      i('ahrqTen', 'Why do I need this treatment?'),
      i('ahrqTen', 'Are there other choices?'),
      i('ahrqTen', 'What are the possible side effects or complications?'),
      i('ahrqTen', 'Will this medicine mix safely with what I already take?'),
      i('ahrqDx', 'How soon do I need to decide?'),
    ],
    bring: [
      i('ahrqVisit', 'All your medicines, including vitamins, supplements and anything bought without a prescription'),
      i('ahrqVisit', 'A list of your conditions, past illnesses and surgeries'),
      i('ahrqVisit', 'Your written questions'),
    ],
    flags: [
      i('ahrqVisit', 'You get home and the instructions are not clear. Call the office and ask.'),
      i('ahrqVisit', 'Your symptoms get worse. Call the office. If it feels like an emergency, call 911.'),
      i('ahrqVisit', 'You want to stop a medicine. Talk to your doctor or pharmacist first.'),
      i('ahrqVisit', 'You never heard about a test result. Call and ask for it.'),
    ],
    routes: ['local', 'eldercare'],
  },
  {
    slug: 'health-insurance', title: 'Health insurance', variesByState: true,
    intro: 'If a claim was denied, a "no" is often not the final answer. You can ask for a review.',
    ask: [
      i('hcInternal', 'Why was this denied? Can I have the reason in writing?'),
      i('hcInternal', 'What is the exact deadline for my appeal?'),
      i('hcInternal', 'My care is urgent. Can this appeal be handled faster?'),
      i('hcExternal', 'If you still say no, how do I ask for an outside review?'),
    ],
    bring: [
      i('hcInternal', 'The denial letter, with the date you received it'),
      i('hcInternal', 'Your claim number and insurance card'),
      i('hcInternal', 'Any letter from your doctor about why you need the care'),
      i('hcInternal', 'Notes of each call: date, time, name and what was said'),
    ],
    flags: [
      i('hcInternal', 'The deadline is close. Many plans allow 180 days from the denial notice for a first appeal. Your letter has the date that counts.'),
      i('hcExternal', 'You got a final "no". The time to ask for an outside review is shorter, so check your letter today.'),
    ],
    routes: ['medicare', 'local'],
  },
  {
    slug: 'senior-care', title: 'Senior care', variesByState: true,
    intro: 'Include the person who needs care in every step they can take part in.',
    ask: [
      i('niaChoose', 'How many residents does each staff member care for, day and night?'),
      i('niaChoose', 'What training do staff have, and how often do key staff leave?'),
      i('niaChoose', 'Which services are included in the price, and which cost extra?'),
      i('niaChoose', 'Do you accept Medicare, Medicaid or long-term care insurance?'),
    ],
    bring: [
      i('niaChoose', 'A list of what the person needs, such as therapy, hospice or memory care'),
      i('niaChoose', 'What matters most to them, such as meals, activities or being near family'),
      i('niaChoose', 'A plan to visit twice, the second time unannounced and at a different time of day'),
    ],
    flags: [
      i('niaChoose', 'You are asked to sign something you do not understand. Take it home, and ask about anything unclear before you sign.'),
      i('niaChoose', 'The place looks different on your unannounced visit.'),
    ],
    routes: ['eldercare', 'local'],
  },
]
