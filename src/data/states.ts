import { businessRules } from './stateBusiness'
import { willRules } from './stateWills'
import { policeRules } from './statePolice'
import { medicalRules } from './stateMedical'
import { carRules } from './stateCars'
import { rentRules } from './stateRent'

/** State rules, by state and then by topic. Every rule has its exact quote in content/states.txt.
 *  To add a state or a topic: add it here, add its quotes there, and run scripts/check_quotes.py. */
export const states: Record<string, string> = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', DC: 'District of Columbia', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming',
}
export interface StateRules {
  title: string
  intro: string
  notices: { name: string; text: string }[]
  read: { label: string; url: string }
  rights: string[]
  /** Heading over the rights list. Default: Your rights in (state). */
  moreTitle?: string
  board: { ask: string; tel: string }
  /** Car accidents only: what a driver must share, and the DMV report deadline. */
  share?: string[]
  report?: { hours: number; name: string }
  sources: { name: string; url: string }[]
  checked: string
}
const CCB = 'https://www.oregon.gov/ccb/Documents/'
const CSLB = 'https://www.cslb.ca.gov/'

export const stateRules: Record<string, Record<string, StateRules>> = {
  OR: {
    ...medicalRules.OR,
    ...willRules.OR,
    'cat-86': businessRules.OR,
    'cat-71': policeRules.OR,
    ...carRules.OR,
    ...rentRules.OR,
    'cat-85': {
      title: 'what the law asks you to do',
      intro: 'These steps are for the driver. If anyone is hurt, call 911 first.',
      notices: [
        { name: 'Stop and stay', text: "Stop at the scene without blocking traffic. Help anyone who is hurt get care. If someone has died or is unconscious, stay until police arrive. If you aren't hurt, move your car to the shoulder when it's safe." },
        { name: 'Tell the police right away', text: "Do this if anyone was hurt or killed, your car has over $2,500 in damage, other property has over $2,500 in damage, or any car was towed and one has over $2,500 in damage. If it isn't an emergency, use the police non-emergency number." },
        { name: 'Report it to the DMV within 72 hours', text: "The same rules decide this one. You must file even if the police made a report. If you're late, file as soon as you can. If you don't file, the DMV must send a suspension notice." },
      ],
      read: { label: 'File the Oregon DMV report', url: 'https://www.oregon.gov/odot/DMV/Pages/DriverID/accidentreport.aspx' },
      moreTitle: 'Good to know in Oregon',
      rights: [
        "If you hit a parked car and can't find the owner, leave a note with your name, address and what happened.",
        'Oregon car insurance includes personal injury protection. It covers up to $15,000 of reasonable medical costs from the first two years. Ask your own insurer about it.',
        "You can still claim if you were partly at fault, as long as your share isn't more than everyone else's combined. Your payment goes down by your share.",
        'You usually have two years to sue for an injury and six years for damage to your car.',
        'If a city, county or state vehicle was involved, you usually must give written notice within 180 days.',
        'Deadlines have exceptions. If you were hurt, talk to a lawyer early.',
      ],
      board: { ask: 'Not sure if you need to report? Ask the Oregon DMV Crash Reporting Unit.', tel: '503-945-5098' },
      share: ['Your name and address, and the car owner\'s', 'Names and addresses of everyone in your car', 'Your license plate number', "Your insurance company's name and phone, and your policy number", 'Your driver license number, if they ask'],
      report: { hours: 72, name: 'Oregon DMV report' },
      sources: [
        { name: 'Oregon DMV: collision reporting', url: 'https://www.oregon.gov/odot/DMV/Pages/DriverID/accidentreport.aspx' },
        ...[['811', 'drivers\' duties'], ['742', 'injury protection'], ['031', 'shared fault'], ['012', 'time limits'], ['030', 'claims against government']].map(([n, t]) => ({ name: `Oregon law, chapter ${Number(n)}: ${t}`, url: `https://www.oregonlegislature.gov/bills_laws/ors/ors${n}.html` })),
      ],
      checked: 'December 27, 2026',
    },
    'cat-37': {
      title: 'get these three notices',
      intro: 'For home work over $2,000, the contractor you hire must give you these by the time you sign. Ask for any that are missing before you sign.',
      notices: [
        { name: 'Consumer Protection Notice', text: 'Explains the license, bond and insurance rules, and how to protect yourself.' },
        { name: 'Notice of Procedure', text: 'Explains what you must do before you take a contractor to court or arbitration over bad work.' },
        { name: 'Information Notice to Owner About Construction Liens', text: "Explains how you could pay twice if your contractor doesn't pay the workers or suppliers. Signing it only shows you received it." },
      ],
      read: { label: 'Read all three notices', url: `${CCB}combined%20notices.pdf` },
      rights: [
        'Licensed home contractors must carry a bond of $15,000 to $25,000, and liability insurance of $100,000 to $500,000. The amount depends on the type of license.',
        'The state license check shows if the license is active and has a bond. It also shows any complaints or discipline in the past 10 years.',
        'Over $2,000, you must get a written contract. Without one, the contractor may not put a lien on your home.',
        'If a smaller job grows past $2,000, the written contract is due within five days.',
        'The state board says to always get change orders in writing.',
        "You can cancel a first contract in writing until midnight of the next business day. This ends if you agreed that work starts sooner, or once work is well under way. Some contracts signed away from the contractor's office give you three days.",
        'You can file a complaint against a licensed contractor with the state board within one year after the work is substantially complete.',
        'A warranty offer is only required on a new home. For repairs and remodels, ask for the warranty in writing.',
        'Before each payment, ask for lien releases from subcontractors and suppliers.',
      ],
      board: { ask: 'Check a license or ask a question: Construction Contractors Board.', tel: '503-378-4621' },
      sources: [
        { name: 'Oregon Construction Contractors Board: the three notices', url: `${CCB}combined%20notices.pdf` },
        { name: 'Oregon law on contractors (ORS 701)', url: 'https://www.oregonlegislature.gov/bills_laws/ors/ors701.html' },
        { name: 'What a license check shows', url: 'https://www.oregon.gov/ccb/Pages/Consumer-Tools.aspx' },
        { name: 'Notices chart', url: `${CCB}Notices-Chart.pdf` },
        { name: 'Guide to contracts', url: `${CCB}Guide%20to%20home%20improvement%20contracts.pdf` },
        { name: 'Oregon law, chapter 701', url: 'https://www.oregonlegislature.gov/bills_laws/ors/ors701.html' },
      ],
      checked: 'December 27, 2026',
    },
  },
  CA: {
    ...medicalRules.CA,
    ...willRules.CA,
    'cat-86': businessRules.CA,
    'cat-71': policeRules.CA,
    ...carRules.CA,
    ...rentRules.CA,
    'cat-85': {
      title: 'what the law asks you to do',
      intro: 'These steps are for the driver. If anyone is hurt, call 911 first.',
      notices: [
        { name: 'Stop', text: 'You must stop. Leaving is a hit-and-run. If no one is hurt, move your car out of traffic.' },
        { name: 'Tell the police within 24 hours', text: 'Do this if anyone was hurt or killed. Your insurance agent or lawyer can file it for you.' },
        { name: 'Report it to the DMV within 10 days', text: "Do this if anyone was hurt, even a little, or if there was more than $1,000 in damage. It's called an SR-1. You must file even if you didn't cause the crash. The police won't file it for you. If you don't file, your license will be suspended." },
      ],
      read: { label: 'File the California DMV report (SR-1)', url: 'https://www.dmv.ca.gov/portal/dmv-virtual-office/accident-reporting/' },
      moreTitle: 'Good to know in California',
      rights: [
        "If you hit a parked car and can't find the owner, leave a note with your name, phone number and address. Then tell the police.",
        'Drivers must carry at least $30,000 for one person hurt, $60,000 for more than one, and $15,000 for property damage. The other driver may have no more than that.',
        'If you had no insurance, your license can be suspended for up to four years, no matter who caused the crash.',
        'You usually have two years to sue for an injury and three years for damage to your car.',
        'If a city, county or state vehicle was involved, the deadline to file a claim is much earlier. Ask right away.',
        'Claims of $12,500 or less can go to small claims court.',
        'Deadlines have exceptions. If you were hurt, talk to a lawyer early.',
      ],
      board: { ask: 'Questions about an insurance company? Call the California Department of Insurance.', tel: '800-927-4357' },
      share: ['Your driver license', 'Your vehicle registration card', 'Your insurance information', 'Your current address'],
      report: { hours: 240, name: 'California DMV report (SR-1)' },
      sources: [
        { name: 'California DMV: driver handbook, collisions', url: 'https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/' },
        { name: 'Insurance minimums', url: 'https://www.dmv.ca.gov/portal/vehicle-registration/insurance-requirements/' },
        { name: 'California Courts: deadlines to sue', url: 'https://selfhelp.courts.ca.gov/civil-lawsuit/statute-limitations' },
        { name: 'Before you sue', url: 'https://selfhelp.courts.ca.gov/civil-lawsuit/before-sue' },
      ],
      checked: 'December 27, 2026',
    },
    'cat-37': {
      title: 'look for these six notices',
      intro: 'For home improvement work over $500, these should be in your contract or attached to it. Ask for any that are missing before you sign.',
      notices: [
        { name: 'Commercial General Liability Insurance', text: 'Says whether the contractor carries this insurance, and who to call to check.' },
        { name: "Workers' Compensation Insurance", text: 'Says whether the workers are covered if they get hurt at your home.' },
        { name: 'Extra or Change-Order Work', text: 'Explains that extra work needs a written order before it starts.' },
        { name: 'Mechanics Lien Warning', text: 'Explains how you could be forced to pay twice if workers or suppliers go unpaid.' },
        { name: 'Information about the Contractors State License Board', text: 'Tells you how to check a license and file a complaint.' },
        { name: 'Three-Day or Five-Day Right to Cancel', text: "You get three business days to cancel, or five if you're 65 or older. Contracts made at the contractor's office and some emergency repairs are different." },
      ],
      read: { label: "Read the state's contract guide", url: `${CSLB}Resources/GuidesAndPublications/HomeImprovementContractsConsumerGuide.pdf` },
      rights: [
        'A licensed contractor must have a $25,000 bond. It can help people harmed by bad work or broken license rules.',
        "Being licensed doesn't prove they have liability insurance. The contract must come with a notice that says if they carry it. If they do, call the insurance company to check.",
        "The down payment can't be more than $1,000 or 10% of the price, whichever is less. A few contractors with special bonds are exempt.",
        "After that, a contractor can't ask for more than the work done or materials delivered so far.",
        'The contract must show the full price in dollars and cents, with labor and materials included.',
        'A change order must be written and signed before the extra work starts. It must show the work, the amount added, and how it changes your payments or finish date.',
        "Without that, the change order can't be enforced against you. The contractor may still have a claim for work already done.",
        'After a declared disaster, rebuilding work must have a fixed price. Time and materials is not allowed.',
        'You can ask for lien releases after each payment, and hold the next payment until you get them.',
        'If subcontractors will be used, you can ask for a list with their license numbers.',
        'A job of $1,000 or more needs a licensed contractor. Smaller jobs can need one too.',
        'You usually have four years to file a complaint about a licensed contractor.',
      ],
      board: { ask: 'Check a license or ask a question: Contractors State License Board.', tel: '800-321-2752' },
      sources: [
        { name: 'California Contractors State License Board: 2026 law book', url: `${CSLB}Resources/GuidesAndPublications/2026/2026_CSLB_Law_Book.pdf` },
        { name: 'Contract guide', url: `${CSLB}Resources/GuidesAndPublications/HomeImprovementContractsConsumerGuide.pdf` },
        { name: 'Bond requirements', url: `${CSLB}contractors/maintain_license/Bond_Information/Bond_Requirements.aspx` },
        { name: 'Warnings and exceptions', url: `${CSLB}Consumers/Hire_A_Contractor/Home_Improvement_Contracts/Warnings_And_Exceptions.aspx` },
        { name: 'Rebuilding after a disaster', url: `${CSLB}Resources/MediaRoom/DisasterHelp/ContractPaymentRules.English.pdf` },
      ],
      checked: 'December 27, 2026',
    },
  },
}

/** General lines that a state's own rules take the place of. */
export const replacedByState: Record<string, string[]> = {
  'cat-37': [
    'For many contracts signed at your home, you have until midnight of the third business day to cancel.',
    'They want most of the money first. Many states limit the deposit, so check yours.',
  ],
}
