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
  board: { name: string; tel: string }
  sources: { name: string; url: string }[]
  checked: string
}
const CCB = 'https://www.oregon.gov/ccb/Documents/'
const CSLB = 'https://www.cslb.ca.gov/'

export const stateRules: Record<string, Record<string, StateRules>> = {
  OR: {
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
        'Over $2,000, you must get a written contract. Without one, the contractor may not put a lien on your home.',
        'If a smaller job grows past $2,000, the written contract is due within five days.',
        'The state board says to always get change orders in writing.',
        "You can cancel a first contract in writing until midnight of the next business day. This ends if you agreed that work starts sooner, or once work is well under way. Some contracts signed away from the contractor's office give you three days.",
        'You can file a complaint against a licensed contractor with the state board within one year after the work is substantially complete.',
        'A warranty offer is only required on a new home. For repairs and remodels, ask for the warranty in writing.',
        'Before each payment, ask for lien releases from subcontractors and suppliers.',
      ],
      board: { name: 'Construction Contractors Board', tel: '503-378-4621' },
      sources: [
        { name: 'Oregon Construction Contractors Board: the three notices', url: `${CCB}combined%20notices.pdf` },
        { name: 'Notices chart', url: `${CCB}Notices-Chart.pdf` },
        { name: 'Guide to contracts', url: `${CCB}Guide%20to%20home%20improvement%20contracts.pdf` },
        { name: 'Oregon law, chapter 701', url: 'https://www.oregonlegislature.gov/bills_laws/ors/ors701.html' },
      ],
      checked: 'December 27, 2026',
    },
  },
  CA: {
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
      board: { name: 'Contractors State License Board', tel: '800-321-2752' },
      sources: [
        { name: 'California Contractors State License Board: 2026 law book', url: `${CSLB}Resources/GuidesAndPublications/2026/2026_CSLB_Law_Book.pdf` },
        { name: 'Contract guide', url: `${CSLB}Resources/GuidesAndPublications/HomeImprovementContractsConsumerGuide.pdf` },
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
