import type { StateRules } from './states'

/** Oregon and California rules for starting a business at home (cat-86). Quotes are in content/states.txt. */
const checked = 'December 28, 2026'
const OSBA = 'https://calosba.ca.gov/for-small-businesses-and-non-profits/set-up-your-business-in-california/'
const FOOD = 'https://calosba.ca.gov/wp-content/uploads/BQSG_COTTAGE-FOOD-OPERATIONS.pdf'
const GUIDE = 'https://sos.oregon.gov/business/documents/business-guides/start-business-guide.pdf'

export const businessRules: Record<'OR' | 'CA', StateRules> = {
  OR: {
    title: 'start a business at home', intro: 'Do these in order, before you spend much money.',
    notices: [
      { name: 'Ask if your home is allowed', text: 'Call your city or county planning office. Ask what rules they have for a business in a home.' },
      { name: 'Check for licenses', text: "Search the state's License Directory for your type of work. It doesn't list every city license, so ask your city too." },
      { name: 'Register your business name', text: "You must do this if the name doesn't show the real name of every owner, or if it adds words like \"Company\" or \"Associates\". It costs $50. Renew it every two years." },
      { name: 'Decide about an LLC', text: "If it's just you, using your real name, you don't have to register with the state. But you can be held personally responsible for what the business owes. An LLC costs $100 to form, and you file a report every year." },
    ],
    read: { label: "Read Oregon's business start guide (PDF)", url: GUIDE },
    moreTitle: 'Good to know in Oregon',
    rights: [
      'Oregon has no state sales tax.',
      "Registering a name doesn't mean you own it. Someone else may already have a right to it.",
      "Baking or packing food at home? Some packaged foods that don't need to stay cold can be sold without a state food license. There are rules for labels, food handler training and yearly sales.",
    ],
    board: { ask: 'Questions about registering: Oregon Secretary of State, Corporation Division.', tel: '503-986-2200' },
    sources: [
      { name: 'Oregon Start a Business Guide', url: GUIDE },
      { name: 'Oregon law, chapter 648: business names', url: 'https://www.oregonlegislature.gov/bills_laws/ors/ors648.html' },
      { name: 'Oregon law, chapter 616: food made at home', url: 'https://www.oregonlegislature.gov/bills_laws/ors/ors616.html' },
      { name: 'Oregon business name form', url: 'https://sos.oregon.gov/business/Documents/business-registry-forms/abn-new.pdf' },
    ], checked,
  },
  CA: {
    title: 'start a business at home', intro: 'Do these in order, before you spend much money.',
    notices: [
      { name: 'Ask if your home is allowed', text: 'Your address decides which zoning rules apply. Call your city or county planning office before you start, and ask which licenses you need.' },
      { name: 'Register your business name', text: "If it's just you and the name doesn't include your last name, file a fictitious business name (DBA) with your county or city within 40 days of starting. The fee depends on where you live." },
      { name: 'Selling goods? Get a seller\'s permit', text: "You generally need one if you make three or more sales of goods in 12 months, even from home. You may not need one if every sale goes through a marketplace that's registered with the state and handles the sale. Services alone usually don't need one." },
      { name: 'Think hard before you form an LLC', text: "An LLC pays California $800 every year, even if it does no business, until you cancel it. If it's just you, you don't have to file with the state. But you can be held personally responsible for what the business owes." },
    ],
    read: { label: "See California's setup steps", url: OSBA },
    moreTitle: 'Good to know in California',
    rights: [
      'You may be able to add business coverage to your homeowners insurance. Ask your agent.',
      'California has small business centers with advisers who can help you.',
      'Selling food made at home? You must register or get a permit from your local environmental health agency, and only approved foods are allowed.',
    ],
    board: { ask: "Questions about a seller's permit: California Department of Tax and Fee Administration.", tel: '800-400-7115' },
    sources: [
      { name: 'California Small Business Advocate: set up your business', url: OSBA },
      { name: 'California tax guide for home businesses', url: 'https://cdtfa.ca.gov/industry/home-based-businesses/getting-started.htm' },
      { name: 'California LLC tax', url: 'https://www.ftb.ca.gov/file/business/types/limited-liability-company/index.html' },
      { name: 'Selling food made at home (PDF)', url: FOOD },
    ], checked,
  },
}
