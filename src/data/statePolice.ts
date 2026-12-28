import type { StateRules } from './states'

/** Oregon and California rules for police stops. Quotes are in content/states.txt. */
const ors = (n: number, t: string) => ({ name: `Oregon law, chapter ${n}: ${t}`, url: `https://www.oregonlegislature.gov/bills_laws/ors/ors${n}.html` })
const HANDBOOK = 'https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/'
const FIFTH = { name: 'U.S. Constitution, Fifth Amendment', url: 'https://www.law.cornell.edu/constitution/fifth_amendment' }
const checked = 'December 28, 2026'
const intro = "Read this before you need it. Once an officer is with you, leave your phone alone and keep your hands where the officer can see them."
const silent = "You can say, \"I'd rather not answer questions.\" You still have to show your license if you're driving, and never lie."

export const policeRules: Record<'OR' | 'CA', StateRules> = {
  OR: {
    title: 'if police stop you', intro,
    notices: [
      { name: 'Pull over and stay in the car', text: "Stop as far right as you safely can and turn off the engine. If it's dark, turn on the inside light. Keep your hands on the wheel. Passengers keep theirs in plain view. Get out only if asked." },
      { name: 'Show your papers when asked', text: "Wait until the officer asks. If you're driving, you must show your license. Not showing it can be a crime. So can giving a false name, address or birth date. Keep proof of insurance in the car." },
      { name: 'You can say no to a search', text: "Before asking to search, the officer must tell you that you can refuse. You can say, \"I don't agree to a search.\" Some searches are legal without your yes. If they search anyway, don't resist." },
      { name: 'You can record', text: "You can record an on-duty officer if you do it openly, with the phone in plain view, somewhere you're allowed to be. You can only record talk you could hear without a device. Start before they reach you, and don't get in their way." },
    ],
    read: { label: 'Read the Oregon Driver Manual', url: 'https://www.oregon.gov/odot/forms/dmv/37.pdf' },
    moreTitle: 'Good to know in Oregon',
    rights: [
      silent,
      "An officer can't arrest you just for a traffic violation, but can arrest you for a crime.",
      'An officer who reasonably suspects you are armed and dangerous can pat down your outer clothing.',
      "If you're arrested for drunk driving and refuse the breath test, you can lose your license. You usually have only 10 days from the arrest to ask for a DMV hearing.",
      "Got a ticket? Ask for a trial, or pay it, before the date on the ticket. If you do nothing, the court can decide without you.",
      'If you think you were stopped because of who you are, complain to that police agency within 180 days. You can call, and you can stay anonymous.',
    ],
    board: { ask: "Complaints go to the agency the officer works for. For a state trooper, that's the Oregon State Police.", tel: '503-378-3720' },
    sources: [
      { name: 'Oregon Driver Manual', url: 'https://www.oregon.gov/odot/forms/dmv/37.pdf' },
      ors(810, 'traffic stops'), ors(131, 'stops and profiling complaints'), ors(165, 'recording'), ors(807, 'licenses'), ors(806, 'proof of insurance'), ors(813, 'drunk driving'), ors(153, 'tickets'), FIFTH,
      { name: 'Oregon State Police', url: 'https://www.oregon.gov/osp/pages/contact.aspx' },
    ], checked,
  },
  CA: {
    title: 'if police stop you', intro,
    notices: [
      { name: 'Pull over and stay in the car', text: 'Signal, then move fully onto the right shoulder, somewhere well lit if you can. Turn off the radio and roll down your window. Everyone keeps their hands in clear view. If the officer tells you to get out or stay in, you must.' },
      { name: 'Listen for the reason', text: 'The officer must tell you why you were stopped before asking about a crime or traffic violation. The only exception is an immediate threat to life or property.' },
      { name: 'Show your papers', text: "If you're driving, you must show your license, registration and proof of insurance. If you don't, the officer may do a limited search for them." },
      { name: 'You can say no to a search', text: "Say it clearly: \"I don't give you permission to search.\" Some searches are legal without your yes. If they search anyway, don't resist." },
      { name: 'You can record', text: "Say right away that you're recording. Don't reach for your phone without the officer's permission, and don't get in their way. They can't take your phone or delete the recording just because you recorded." },
    ],
    read: { label: 'Read the California Driver Handbook', url: `${HANDBOOK}navigating-the-roads-cont1/` },
    moreTitle: 'Good to know in California',
    rights: [
      silent,
      'Passengers can usually say no to showing ID, but sometimes they must. If the officer insists, stay calm and don\'t get in the way.',
      "State and local officers aren't allowed to ask about your immigration status. You can decline to answer.",
      'You can usually say no to unlocking your phone. People on parole may have different rules.',
      "If you're suspected of drunk driving and refuse the test, the DMV will take away your license. If you're arrested, you have only 10 days to ask for a DMV hearing.",
      "Got a ticket? You can pay it, fix it if it's a fix-it ticket, or ask for a trial. If you can't pay, ask the court for help. Don't ignore it: late fees can be up to $100.",
      "You can complain to the agency the officer works for. It must investigate, and it's illegal to punish you for complaining.",
    ],
    board: { ask: "Start with the agency the officer works for. For general questions: California Attorney General's public line.", tel: '800-952-5225' },
    sources: [
      { name: 'California Driver Handbook: law enforcement stops', url: `${HANDBOOK}navigating-the-roads-cont1/` },
      { name: 'California Driver Handbook: alcohol and drugs', url: `${HANDBOOK}alcohol-and-drugs/` },
      { name: 'California Courts: traffic tickets', url: 'https://selfhelp.courts.ca.gov/traffic' }, FIFTH,
      { name: 'California Attorney General', url: 'https://oag.ca.gov/contact' },
    ], checked,
  },
}
