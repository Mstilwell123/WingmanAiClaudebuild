/** The scam lesson. Numbers go in only when they were read on the source page; each quote is in content/states.txt. */
export interface Stat { big: string; short: string; text: string; name: string; url: string }
const FBI = { name: 'FBI Internet Crime Report 2025 (PDF)', url: 'https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf' }
export const stats: Stat[] = [
  { big: '550 a day', short: 'reports to FBI', text: 'In 2025, people 60 and older sent the FBI 201,266 reports of internet scams and crimes. That is about 550 a day.', ...FBI },
  { big: '$7.7 billion', short: 'lost', text: 'What they said they lost in one year. That is 59% more than the year before.', ...FBI },
  { big: '$38,500', short: 'average loss', text: 'The average loss they reported. 12,444 of them lost more than $100,000.', ...FBI },
  { big: '$1 billion', short: 'to fake tech help', text: 'Lost by people 60 and older to fake tech support, such as a pop-up or a caller who says your computer has a virus.', ...FBI },
]

/** How the trick works. General teaching: no outside source, and the page says so. */
export const tricks = [
  { name: 'They pretend', text: 'The IRS, your bank, Microsoft, a grandchild. The name on your phone can be faked, and so can a voice.' },
  { name: 'They scare or excite you', text: 'You owe money. You won money. Someone is in jail. Strong feelings make it hard to think.' },
  { name: 'They rush you', text: '"Right now." "Stay on the phone." "Don\'t tell anyone." Real companies let you hang up and check.' },
  { name: 'They want money you can\'t get back', text: 'Gift cards, wire, crypto, payment apps, or cash handed to a driver.' },
]
export const practice = [
  { q: 'A pop-up says your computer has a virus. It has a phone number to call.', a: 'Don\'t call. Close it with the X, or turn the computer off and on. A real warning doesn\'t give you a number to call.' },
  { q: 'Your bank calls about fraud. They ask you to move your money to a "safe account".', a: 'Hang up. A bank won\'t ask you to move money to keep it safe. Call the number on the back of your card.' },
  { q: 'You want a free video player. A website you\'ve never heard of has a big Download button.', a: 'Leave the page. Get apps only from your phone\'s own store, or from the maker\'s real website that you typed in yourself.' },
  { q: 'Your grandson calls crying. He needs bail money and says not to tell his parents.', a: 'Hang up and call him on the number you already have. Then call his parents. A voice can be copied.' },
  { q: 'A text says a package is stuck and needs a $2 fee. There\'s a link.', a: 'Don\'t tap it. The $2 is bait to get your card number. Go to the delivery company\'s own website and type in your tracking number.' },
]
