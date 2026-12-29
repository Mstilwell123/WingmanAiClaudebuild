/** The car buying lesson: settle the price first, then the loan. Teach before any link.
 *  Lines with a source were read on that page, and each quote is in content/states.txt. The rest are general tips. */
export interface CarLine { title: string; text: string }
export const carTrap = {
  ask: 'How much can you afford every month?',
  why: "Don't answer that. Once they know your monthly number, they can make almost any price fit it by adding more years to the loan. You feel fine, and you pay more.",
  say: "I'm not talking about payments yet. What's your best out-the-door price?",
  means: 'Out-the-door means everything: the car, tax, title, registration and every fee.',
}
/** Plain arithmetic, checked by a test: the same loan over more years. */
export const carLoan = { amount: 30000, rate: 8 }
export const loanCost = (months: number, { amount, rate } = carLoan) => {
  const r = rate / 1200, monthly = (amount * r) / (1 - (1 + r) ** -months)
  return { monthly: Math.round(monthly), interest: Math.round((monthly * months - amount) / 100) * 100 }
}
export const carYears = [4, 6, 7]
export const carPlan: { part: string; steps: CarLine[] }[] = [
  { part: 'At home: get ready', steps: [
    { title: 'Pick your top price', text: 'Choose the most you will pay for everything, out the door. Remember insurance, gas and repairs. Write it down and keep it to yourself.' },
    { title: 'Get your own loan offer', text: "Ask a bank or credit union before you shop. It puts you in a stronger spot, and you'll know if the dealer's loan is any good." },
    { title: 'Learn the fair price', text: 'Look up the same make, model, year and miles on two pricing sites, such as Edmunds and Kelley Blue Book. Then check local ads. Now you have a target.' },
  ] },
  { part: 'Get the best price', steps: [
    { title: 'Make dealers compete', text: 'Text or email at least three dealers about the same car with the same options. Ask each one for the full out-the-door price in writing.' },
    { title: 'Use the lowest offer', text: 'Send it to the others and ask, "Can you beat this price, out the door?" Stop when nobody goes lower.' },
    { title: 'Keep your old car out of it', text: "Don't talk about a trade-in until the new price is in writing. Then get offers for your old car from more than one place." },
  ] },
  { part: 'Then talk about the loan', steps: [
    { title: 'Compare the rate', text: "Show them your bank's offer and ask, \"Can you beat this rate?\" A dealer can add to the lender's rate, so there may be room to go lower." },
    { title: 'Keep the loan short', text: 'Pick the shortest loan you can comfortably pay. Ask for the total of all payments, not just one month.' },
    { title: 'Say no to extras', text: "Extended warranties, GAP and paint protection are optional. If you do want one, its price can be negotiated too." },
  ] },
]
export const carReplies: { they: string; you: string }[] = [
  { they: 'What do you want your payment to be?', you: "Let's settle the full price first." },
  { they: 'What are you trading in?', you: "Let's finish the price of this car first." },
  { they: 'Are you paying cash or financing?', you: "I haven't decided. What's the out-the-door price?" },
  { they: 'This price is only good today.', you: 'Please put it in writing. I never sign the same day.' },
  { they: "It's only $20 more a month.", you: 'For six years, that\'s $1,440. No, thank you.' },
  { they: 'Let me go talk to my manager.', you: 'Sure. I can wait ten minutes, and then I have to go.' },
]
export const carSign = [
  'The price on the contract is the price you agreed to.',
  'The rate, the number of months and the total of payments match what they told you.',
  'There are no extras you said no to.',
  'There are no blanks. Never sign a blank or half-filled form.',
  'You have signed copies of everything before you leave.',
]
export const carLeave = 'Your strongest move is to leave. Say, "Thank you. I\'ll think about it," and walk out. There will be another car.'
const CF = 'https://www.consumerfinance.gov/ask-cfpb/'
export const carSources = [
  { name: 'Take control of your auto loan (guide)', url: 'https://files.consumerfinance.gov/f/documents/201606_cfpb_take-control-of-your-auto-loan-guide.pdf' },
  { name: 'What you can negotiate', url: `${CF}what-things-can-i-negotiate-when-shopping-for-a-car-or-auto-loan-en-2132/` },
  { name: 'Trading in a car', url: `${CF}should-i-trade-in-my-car-if-its-not-paid-off-en-2045/` },
  { name: 'Before you sign', url: `${CF}what-should-i-know-before-i-finalize-a-car-or-auto-loan-en-2131/` },
]
