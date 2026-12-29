import type { StateRules } from './states'

/** Oregon and California rules for buying a car from a dealer. Quotes are in content/states.txt. */
const ors = (n: string, t: string) => ({ name: `Oregon law, chapter ${n}: ${t}`, url: `https://www.oregonlegislature.gov/bills_laws/ors/ors${n}.html` })
const DMV = 'https://www.dmv.ca.gov/portal/vehicle-registration/new-registration/registering-a-vehicle-purchased-from-a-dealer/'
const checked = 'December 29, 2026'
export const carRules: Record<'OR' | 'CA', Record<string, StateRules>> = {
  OR: { 'cat-57': {
    title: 'buying from a dealer', intro: 'These rules are for cars you buy from a dealer for yourself or your family.',
    notices: [
      { name: 'If the loan falls through', text: "Say the dealer set up your loan, and no lender agrees to your exact terms within 10 days of you taking the car. The dealer must keep the deal you signed or cancel it. If it's canceled, you return the car and they give back everything you gave them. You don't have to sign a worse loan." },
      { name: 'Your trade-in is protected', text: "The dealer can't sell your old car, or pay off its loan, until a lender gives final approval for your new loan." },
      { name: 'Ask for the disclosure page', text: 'When a lender still has to approve your loan, the dealer must give you a separate page called "Retail Installment Contract Disclosure". Get it before the deal is done, and keep your copy.' },
      { name: 'Question the paperwork fee', text: "It's called a document processing fee. It can't be more than $250, or $200 if the dealer doesn't use an outside computer service. You can ask them to lower it." },
    ],
    read: { label: 'Read the Oregon loan rule (ORS 646A.090)', url: 'https://www.oregonlegislature.gov/bills_laws/ors/ors646A.html' },
    rights: [
      "The lemon law covers new cars. Report the problem within two years or 24,000 miles, whichever comes first. Tell the car maker in writing too. If it can't be fixed after a reasonable number of tries, the maker must replace it or refund you, minus something for your use.",
      'A car the maker bought back must say "Lemon Law Buyback" on its title. Look at the title before you pay.',
      "It's illegal to turn back an odometer to show fewer miles.",
    ],
    board: { ask: 'Problem with a dealer? Call the Oregon Department of Justice. The call is free.', tel: '877-877-9392' },
    sources: [ors('646A', 'loans and lemon law'), ors('822', 'dealer fees'), ors('815', 'odometers'), { name: 'Oregon DMV: dealer complaints', url: 'https://www.oregon.gov/odot/DMV/Pages/Dealers/complaints.aspx' }, { name: 'Hotline number', url: 'https://dfr.oregon.gov/financial/protect/pages/index.aspx' }], checked,
  } },
  CA: { 'cat-57': {
    title: 'new rights since October 1, 2026', intro: 'These rules are for dealers. They do not cover a car you buy from a private person.',
    notices: [
      { name: 'You must get the total price early', text: "The dealer's first written message to you about a car must show the total price. That includes a text or an email." },
      { name: 'You can return many used cars', text: 'If the total price is $50,000 or less, you have three calendar days to cancel, for any reason. Weekends count. If the dealer is closed on the third day, you have until they close on the next day they are open.' },
      { name: 'Keep it returnable', text: "Drive 400 miles or less. Keep the receipts and return the car in the same condition. Don't use it for another loan. Bring it back to the same dealer before they close." },
      { name: 'Know the cost to cancel', text: 'The dealer can keep a restocking fee of up to $600, depending on the price. They can also charge $1 for each mile over 250. The rest of your money is due back within 48 hours.' },
    ],
    read: { label: "Read the California Car Buyer's Bill of Rights", url: `${DMV}car-buyers-bill-of-rights/` },
    rights: [
      'The dealer must tell you, in writing, that extras are optional. They can\'t sell you an extra that does nothing for you, such as oil changes for an electric car.',
      'You must get a page showing your monthly payment with the extras and without them.',
      "There's a limit on what a dealer can earn for setting up your loan: 2.5% of the purchase amount for loans up to 60 months, and 2% for longer ones. There are a few exceptions.",
      'If a used car is sold as "certified", ask for the full inspection report. The dealer must give you a copy.',
      'If the dealer already sold your trade-in when you cancel, they must pay you for it.',
    ],
    board: { ask: "Dealer won't follow these rules? Ask the California DMV for a complaint form.", tel: '800-777-0133' },
    sources: [{ name: "California DMV: Car Buyer's Bill of Rights", url: `${DMV}car-buyers-bill-of-rights/` }, { name: 'California DMV: the CARS Act', url: `${DMV}california-combating-auto-retail-scams-act/` }], checked,
  } },
}
