/** The five renter lessons. Teach before any link.
 *  These are general tips. The state rules and their quotes are in stateRent.ts and content/states.txt. */
export interface RentLesson {
  title: string; goal: string
  they: string; why: string; say: string; means: string
  steps: { title: string; text: string }[]
  replies: { they: string; you: string }[]
  check: { title: string; items: string[] }
  last: string
}
/** Plain arithmetic, checked by a test: the lower rent that costs more. Made-up numbers. */
export const rentCosts: { name: string; a: number; b: number }[] = [
  { name: 'Rent', a: 1500, b: 1650 }, { name: 'Water, power and trash', a: 150, b: 0 },
  { name: 'Parking', a: 100, b: 0 }, { name: 'Monthly fees', a: 75, b: 0 },
]
export const rentTotal = (k: 'a' | 'b') => rentCosts.reduce((n, x) => n + x[k], 0)

export const rentLessons: Record<string, RentLesson> = {
  'cat-49': {
    title: 'Total cost first. Sign later.',
    goal: 'Your goal is to know the full cost and get every promise on paper before you pay.',
    they: 'Someone else wants it. I need your deposit today.',
    why: "Rushing you is how people end up paying for a place they haven't checked. Once your money is gone, it's hard to get back.",
    say: "I'm interested. Please send me the lease and a list of every cost. I'll read it tonight.",
    means: "A real landlord can give you both. If they won't, walk away.",
    steps: [
      { title: 'See the inside', text: 'Run the hot water, flush the toilet, test the heat, and open the windows. Look for stains, mold and bugs. Try your phone signal.' },
      { title: 'Make sure they own it', text: "Look up the owner in the county property records. If the person showing it isn't the owner, ask for proof that they manage it." },
      { title: 'Add up every cost', text: 'Ask for the total to move in, and the total every month. Compare homes by the total, not by the rent.' },
      { title: 'Ask for what you want', text: "Before you sign is your best time to ask. Try for lower rent, a longer lease at the same price, free parking or fresh paint. The worst they can say is no." },
      { title: 'Read the lease slowly', text: 'Find the end date, how to move out, the late fee, who pays for what, and what happens if you leave early.' },
      { title: 'Take photos on day one', text: 'Take photos of every room, floor and appliance before you move in. Send them to the landlord. They can protect your deposit later.' },
    ],
    replies: [
      { they: "Don't worry, we'll fix that after you move in.", you: "Great. Please write it in the lease, with a date." },
      { they: "It's just our standard lease.", you: "Thank you. I'll take a copy home and read it." },
      { they: 'We only take cash.', you: 'Then I need a signed receipt each time, with the date and the address.' },
      { they: 'The rent is firm.', you: 'I understand. Could you include parking, or lower the deposit?' },
    ],
    check: { title: 'Before you sign, check', items: [
      "The rent, deposit and fees match what they told you.", 'Every promise is written in the lease.', "The landlord's name, address and phone number are there.",
      'There are no blanks.', 'You get a signed copy and a receipt.' ] },
    last: 'If it feels rushed, say, "Thank you. I need a day to think," and leave.',
  },
  'cat-50': {
    title: 'A notice is not a court order.',
    goal: 'Your goal is to know which paper you have, find your date, and show up.',
    they: 'You have three days. Get out.',
    why: "A notice is the landlord's first step. It doesn't mean you must be gone that day. If you don't fix it or leave, the landlord has to go to court.",
    say: "I got your notice. Please put everything in writing. I'm working on a plan and will write back by tomorrow.",
    means: "You've stayed calm, bought a little time, and started a record.",
    steps: [
      { title: 'Work out which paper it is', text: 'A notice comes from the landlord. Court papers have a court name and a case number. Court papers are more urgent.' },
      { title: 'Circle the date', text: "Write down the day you got it and how it came. Then find the last day to pay, fix the problem, answer or go to court." },
      { title: 'Check their numbers', text: 'Compare the amount they want with your receipts and bank records. Look for payments they missed and fees that are not in your lease.' },
      { title: 'Look for rent money today', text: 'Call 211 and ask for rent help. Ask how long it takes, and get something in writing that says you applied.' },
      { title: 'Offer a plan in writing', text: 'Say what you can pay and on which dates. Ask the landlord to agree in writing that they will stop the case if you keep to it.' },
      { title: 'Always go to court', text: "Go even if you've paid or made a deal. Get there early. Bring your lease, receipts, photos and messages, in order by date." },
    ],
    replies: [
      { they: "Pay me part now and we'll see.", you: 'I can do that if you write down that the case stops when I pay.' },
      { they: "You don't need to go to court. We have a deal.", you: "I'm still going. Let's show the judge our deal." },
      { they: 'Sign this in the hallway and you can go home.', you: "I need to read it first. I'd like the judge to explain it to me." },
      { they: "I'll put your things on the street.", you: 'Only a court can order that. Please put it in writing.' },
    ],
    check: { title: 'What to tell the judge', items: [
      'What you paid, and when. Show the proof.', 'Repairs you asked for that were not done.', 'Anything wrong with the notice: the amount, the dates, or how you got it.',
      'Any rent help you applied for.', 'What you want: time, a payment plan, or to have the case dismissed.' ] },
    last: 'The biggest mistake is not showing up. Go, even if you are scared and even if you owe the money.',
  },
  'cat-51': {
    title: 'Stay calm. Prove you live there.',
    goal: 'Your goal is to get back in safely, or get the power or water back on, and keep proof of what happened.',
    they: "You're behind on rent, so I changed the locks.",
    why: 'Owing rent usually does not let a landlord lock you out. In most places they need a court order first.',
    say: 'I live here. Please let me in now, or show me the court order.',
    means: "If there's no order, you've made that clear. If there is one, you'll know what you're dealing with.",
    steps: [
      { title: 'Get safe first', text: "If you're threatened or in danger, call 911. Don't break in, and don't argue at the door." },
      { title: 'Record what happened', text: 'Take photos of the locks, the doors, the meter and any notes. Write down the time and who was there.' },
      { title: 'Show that you live there', text: "Gather your ID, lease, mail, a bill or rent receipts. Photos on your phone are fine." },
      { title: 'Send one clear message', text: 'Text or email the landlord. Say when you were locked out or shut off, and ask to be let in or turned back on today.' },
      { title: 'Call the police non-emergency line', text: 'Say, "I\'m a tenant. I was locked out, and there\'s no court order." Ask for a report number.' },
      { title: 'Go to the courthouse', text: 'Ask the clerk, "Which form asks a judge to let me back into my home today?" Ask about a fee waiver too.' },
    ],
    replies: [
      { they: 'This is my property.', you: "Yes, and I'm the tenant. Do you have a court order?" },
      { they: "I'll let you in when you pay.", you: "Let's talk about the rent separately. Please let me in now." },
      { they: "You can get your things and go.", you: "I'm not moving out today. This is my home." },
      { they: 'This is a civil matter. (Police)', you: "I understand. Could you please ask them if there's a court order, and write a report?" },
    ],
    check: { title: 'If the power or water is off', items: [
      'Ask the utility company if it was shut off for an unpaid bill, and whose name is on it.', "If the bill is the landlord's, ask the company how a tenant can keep it on.",
      'Tell the company if anyone at home is seriously ill or uses medical equipment.', 'Keep receipts for hotels, food and anything that spoiled.' ] },
    last: "Keep every receipt from today. You may be able to ask for that money back.",
  },
  'cat-52': {
    title: "It's your money. Ask for the list.",
    goal: 'Your goal is to get your deposit back, or a written reason for every dollar they keep.',
    they: 'We kept your deposit for cleaning and carpet.',
    why: "That's too general. You need each charge, what it was for, and what it cost. Normal wear from living there is different from damage.",
    say: 'Please send me the itemized list and the receipts. I have photos from the day I moved out.',
    means: 'Now they have to back it up, and they know you can too.',
    steps: [
      { title: 'Give notice the right way', text: 'Check your lease for how many days it needs. Give notice in writing and keep a copy.' },
      { title: 'Ask for a walk-through', text: 'Ask the landlord to walk through before you leave. Write down each problem, so you have time to fix it yourself.' },
      { title: 'Clean, then film it', text: 'Do every room, plus the oven, fridge, closets and floors. Say the date out loud on the video.' },
      { title: 'Hand over the keys', text: 'Get a receipt for the keys. Give your new address in writing.' },
      { title: 'Mark the deadline', text: "Count the days from when you moved out. The day after the deadline, send a letter." },
      { title: 'Use small claims court', text: "You can do this yourself, without a lawyer. Bring the lease, your photos, their list and your letter." },
    ],
    replies: [
      { they: 'The carpet had to be replaced.', you: 'How old was it? I should not pay for a new carpet to replace an old one.' },
      { they: 'We always charge for painting.', you: 'Which wall did I damage? Faded paint is normal wear.' },
      { they: "It's non-refundable.", you: 'Please show me where the lease says that, and what the fee was for.' },
      { they: 'The new owner has it now.', you: 'Please tell me in writing how much was sent, and to whom.' },
    ],
    check: { title: 'Your letter should say', items: [
      'Your name, the address you rented, and the day you moved out.', 'How much deposit you paid.', 'How much you want back, and by what date.',
      'Which charges you disagree with, and why.', 'That you will go to small claims court if it is not settled.' ] },
    last: "Don't let the days slip by. A short, polite letter with a date gets more than ten phone calls.",
  },
  'cat-53': {
    title: 'Write it down. Set a date. Keep paying.',
    goal: 'Your goal is to get the repair done without giving the landlord a reason to evict you.',
    they: "I'll get to it.",
    why: 'A spoken promise has no date, and later nobody can prove it. A message with photos starts the clock.',
    say: "Thank you. I'm putting it in writing today. Can you have someone here by Friday?",
    means: "You're polite, you have a date, and you have a record.",
    steps: [
      { title: 'Safety first', text: 'For a gas smell, fire or sparks, get out and call 911.' },
      { title: 'Show the problem', text: "Take photos and video. For no heat, take a photo of a thermometer in the room each day." },
      { title: 'Send one clear request', text: 'Say what is broken, when it started, how it affects you, and the date you need it fixed. Keep a copy.' },
      { title: 'Let them in to fix it', text: 'Offer days and times. If they miss one, write that down too.' },
      { title: 'Send a second letter', text: 'If the date passes, write again. Include the first request, and say you will ask for an inspection next.' },
      { title: 'Ask for an inspection', text: "Call the city or county housing or building inspector. It's a place to go that isn't a lawyer. Ask for a copy of the report." },
    ],
    replies: [
      { they: 'You broke it, so you pay.', you: 'Here are my photos from when I moved in. It was like that before.' },
      { they: 'If you complain, you can move.', you: "I'm only asking for the repair. Please keep our messages in writing." },
      { they: "It's an old building.", you: 'I understand. The heat still has to work.' },
      { they: 'Just fix it and take it off the rent.', you: 'Okay. Please send me that in writing, with the most I can spend.' },
    ],
    check: { title: 'What to put in your request', items: [
      'Your name, address and today\'s date.', 'What is broken and since when.', 'Who is affected, such as a child, an older person or someone who is ill.',
      'The date you need it fixed.', 'Photos, and the times you can let someone in.' ] },
    last: "Keep paying rent while you push. If you want to hold rent back or pay for the repair yourself, learn your state's exact steps first.",
  },
}
