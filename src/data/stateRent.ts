import type { StateRules } from './states'

/** Oregon and California rules for renters. Quotes are in content/states.txt. */
const ORS90 = 'https://www.oregonlegislature.gov/bills_laws/ors/ors090.html'
const ORS105 = 'https://www.oregonlegislature.gov/bills_laws/ors/ors105.html'
const ORS46 = 'https://www.oregonlegislature.gov/bills_laws/ors/ors046.html'
const CAP = 'https://www.oregon.gov/das/OEA/Pages/rent-stabilization.aspx'
const COURT = 'https://selfhelp.courts.ca.gov/'
const OAG = 'https://oag.ca.gov/consumers/general/landlord-tenant-issues'
const KYR = 'https://oag.ca.gov/system/files/media/Know-Your-Rights-'
const law = { name: 'Oregon law, chapter 90: renting a home', url: ORS90 }
const court = { name: 'Oregon law, chapter 105: eviction cases', url: ORS105 }
const ag = { name: 'California Attorney General: landlord and tenant', url: OAG }
const checked = 'December 29, 2026'
const or211 = { ask: 'Need rent help, or not sure who to call? Dial 211.', tel: '211' }
const ca211 = { ask: 'Not sure which city or county office to call? In many places you can dial 211.', tel: '211' }

export const rentRules: Record<'OR' | 'CA', Record<string, StateRules>> = {
  OR: {
    'cat-49': {
      title: 'rent, fees and deposits', intro: 'These rules cover most homes and apartments. Renting a space in a mobile home park has different rules.',
      notices: [
        { name: 'Rent can only go up so much', text: "No increase in your first year. After that, only once in 12 months, with 90 days' written notice. The most allowed is 10% in 2027. It was 9.5% in 2026. Buildings less than 15 years old, and some affordable housing, don't have this limit." },
        { name: 'One screening fee', text: 'A landlord can charge you only one screening fee in 60 days, even if you apply for more than one of their homes. They must tell you the cost and their rules first, and give you a receipt.' },
        { name: 'No surprise move-in fees', text: "A landlord can't charge a fee at the start for costs they expect later. Any fee they are allowed to charge must be in the written lease." },
        { name: 'Get a receipt for your deposit', text: "The landlord must give you one, and the deposit must be listed in a written lease. They can't ask for a new or bigger deposit in your first year, unless you both agree to a change, such as a pet." },
      ],
      read: { label: 'Read the Oregon renting law (ORS chapter 90)', url: ORS90 },
      rights: [
        "The landlord usually must give you 24 hours' notice before coming in, and come at a reasonable time. Emergencies are different.",
        'After your first year, the landlord needs a reason the law allows to end your rental. There are exceptions, such as when they live in the same building or on the same property and it has only two homes.',
        "A pet deposit can't be charged for a service or companion animal that you need because of a disability.",
        'If a landlord raises the rent past the limit, you can claim three months\' rent plus what it cost you.',
      ],
      board: or211, sources: [law, { name: 'Oregon rent increase limit', url: CAP }, court], checked,
    },
    'cat-50': {
      title: 'how much time you have', intro: 'These rules are for rent you pay by the month. Weekly rentals have shorter times.',
      notices: [
        { name: 'Behind on rent: 10 or 13 days', text: "The landlord must give you a written notice with the amount and the date to pay. It's at least 10 days if they give it on or after the 8th day of the rent period, or at least 13 days if they give it on or after the 5th." },
        { name: 'You can still stop the case by paying', text: 'Even after a case is filed, the court must dismiss it if you, or a rent help program, pay everything the notice says you owe. The landlord can still charge you for their court filing fee.' },
        { name: 'Never miss your first court date', text: "It's on your summons. If you don't go and the landlord does, they can win that day. If you go and want a trial, you can fill out an answer form at the clerk's office the same day." },
        { name: 'Broke a lease rule? You may get to fix it', text: "The notice must say what you did wrong. For most ongoing problems you get at least 14 days to fix it. If you fix it in time, you can stay. If it's the same problem again within six months, you may not get another chance." },
      ],
      read: { label: 'Read the Oregon eviction court rules (ORS chapter 105)', url: ORS105 },
      rights: [
        'With a notice about unpaid rent, the landlord must also give you a page about rent help. If they didn\'t, tell the judge. The court must dismiss the case.',
        "After your first year, the landlord needs a reason the law allows. If it isn't your fault, such as moving in family, you usually get 90 days' notice.",
        'In those no-fault cases, the landlord must also pay you one month\'s rent, unless they own four or fewer rental homes.',
        "Some dangerous acts can bring a 24-hour notice. The landlord still has to go to court.",
      ],
      board: or211, sources: [law, court], checked,
    },
    'cat-51': {
      title: 'lockouts are not allowed', intro: 'A landlord must go through the court to make you leave.',
      notices: [
        { name: 'No lockouts without the court', text: "A landlord can't take your home back on their own. They need to go through the court, unless you've moved out or given the home up." },
        { name: 'No shutting off services', text: "They can't cut your heat, running water, hot water or electricity to make you leave." },
        { name: 'A judge can order you back in', text: 'You can ask the court for an order to get your home back. Or you can end the lease instead.' },
        { name: 'You can ask for money', text: "It's up to two months' rent, or twice what it really cost you, whichever is more. You don't have to move out to ask for it." },
      ],
      read: { label: 'Read the Oregon lockout law (ORS 90.375 and 90.435)', url: ORS90 },
      rights: ['If you end the lease because of a lockout, the landlord must also return the deposit and prepaid rent you are owed.', 'This is why receipts matter. Keep them for the hotel, food, and anything you lost.'],
      board: { ask: 'Need a place to stay tonight, or other help? Dial 211.', tel: '211' }, sources: [law, court], checked,
    },
    'cat-52': {
      title: 'the landlord has 31 days', intro: 'The 31 days start when the rental has ended and you have given the home back.',
      notices: [
        { name: '31 days to pay you or explain', text: 'Within 31 days the landlord must return your deposit, or send you a written list that says exactly why they are keeping any of it.' },
        { name: 'Only for real damage or money owed', text: "They can keep only what's reasonably needed for unpaid rent, other broken lease rules, or damage you caused. Ordinary wear and tear doesn't count." },
        { name: 'You can ask for double', text: 'If they kept money with no written list, or kept it in bad faith, you can claim twice that amount.' },
        { name: 'Small claims court goes to $10,000', text: 'Bring your lease, photos, the letter you sent, and their list.' },
      ],
      read: { label: 'Read the Oregon deposit law (ORS 90.300)', url: ORS90 },
      rights: [
        'Carpet cleaning can come out of your deposit only if the written lease says so, the carpet was cleaned or new before you moved in, and it is done with a carpet cleaning machine.',
        'Charges for labor must be at a reasonable hourly rate, even if the landlord does the work.',
        "If the home was sold, whoever owns it when you move out is responsible for your deposit.",
        "If you paid a last month's rent deposit, it must be used for your last month's rent.",
      ],
      board: or211, sources: [law, { name: 'Oregon law, chapter 46: small claims', url: ORS46 }], checked,
    },
    'cat-53': {
      title: 'what must work, and what you can do', intro: 'The landlord must keep your home fit to live in the whole time you rent it.',
      notices: [
        { name: 'What the landlord must keep working', text: 'Heat, plumbing, hot and cold water, safe wiring and lights, and a roof, walls, windows and doors that keep the weather out.' },
        { name: 'Small repairs: up to $300', text: "Tell the landlord in writing what's wrong, and that you will have it fixed and take the cost off your rent. Give them at least 7 days. If they don't fix it, you can hire someone and take off up to $300." },
        { name: 'Do it the right way', text: "You can't do the work yourself. Give the landlord a written statement of the cost from the person who did it. This rule isn't for mold, lead paint, asbestos or radon, and not for damage you caused." },
        { name: 'No heat, water or power', text: 'Tell the landlord in writing that you may get the service another way. If they still don\'t fix it in a reasonable time, you can pay for a reasonable replacement, such as heaters, and take the real cost off your rent.' },
      ],
      read: { label: 'Read the Oregon repair laws (ORS 90.320, 90.365 and 90.368)', url: ORS90 },
      rights: [
        "The landlord can't raise your rent, cut services or try to evict you because you made an honest complaint about your home.",
        'That protection may not help if you were behind on rent when you got the notice. Keep paying.',
        "If a missing service makes the home unsafe to live in, you may be able to stay somewhere else and not owe rent for that time.",
        'If you ask for a repair in writing, the landlord can come in to do it without another notice, for seven days. You can say which times are okay.',
      ],
      board: or211, sources: [law, court], checked,
    },
  },
  CA: {
    'cat-49': {
      title: 'rent, deposits and your rights', intro: 'Many cities and counties add stronger rules, so check yours too.',
      notices: [
        { name: 'Rent can only go up so much', text: "For most homes, the limit in any 12 months is 5% plus the rise in the cost of living, and never more than 10%. Some homes aren't covered, such as many single-family houses and buildings less than 15 years old." },
        { name: 'It must be a written notice', text: "A call, text or email isn't enough. You get 30 days' notice for an increase of 10% or less, and 90 days for more than that." },
        { name: "Deposit: usually one month's rent", text: "Some small landlords can ask for two months. They must own no more than two rental properties, with four homes or fewer in total. It counts as a deposit even if they call it a move-in fee, pet deposit or cleaning fee." },
        { name: 'They need a reason to make you leave', text: "For most homes, once you've lived there 12 months, the landlord needs a reason the law allows." },
      ],
      read: { label: 'Read the California Attorney General\'s renter page', url: OAG },
      rights: [
        "A landlord can't turn you down because you use a Section 8 voucher.",
        "In most cases, a landlord can't ask about your immigration or citizenship status.",
        "A \"no pets\" rule must bend for a service or emotional support animal you need because of a disability.",
        "The home must be safe to live in, even if you knew about a problem when you moved in.",
      ],
      board: ca211, sources: [ag, { name: 'Deposit guide', url: `${KYR}Security-Deposits-English.pdf` }, { name: 'Repairs guide', url: `${KYR}Habitability-English.pdf` }], checked,
    },
    'cat-50': {
      title: 'how much time you have', intro: 'Only a sheriff or marshal can make you leave, and only with a court order.',
      notices: [
        { name: 'Count the days on the notice', text: "If it says pay or fix something, don't count weekends or court holidays. If it only says to move out, count every day. If the last day is a weekend or holiday, you have until the next business day." },
        { name: 'Do what it asks in time', text: "If you pay or fix the problem by the deadline, the landlord shouldn't be able to evict you for it. Tell them in writing, and keep proof." },
        { name: 'Court papers: 10 court days to answer', text: "If the Summons and Complaint were handed to you, file an Answer within 10 court days. Don't count weekends or court holidays. The day after you got them is day 1. You get more time if they were left with someone else or posted and mailed." },
        { name: 'File an Answer, even if you are talking', text: "The form is called Answer, UD-105. If you don't file it, the judge may decide without hearing your side." },
      ],
      read: { label: 'See each step on the California Courts page', url: `${COURT}eviction-tenant/respond` },
      rights: [
        "A text, email or phone call isn't enough. The notice must be given to you in person, or left with another adult or posted at your home, and also mailed.",
        'For most homes, after 12 months the landlord needs a reason the law allows.',
        'Some homes need a 30-day notice, such as those in certain federal housing programs or with a federally backed mortgage.',
        'Tell the court about unsafe conditions in your home, and bring photos. It may help your case.',
        'You may see older guides that say five days to answer. The California Courts page now says 10 court days.',
      ],
      board: ca211, sources: [{ name: 'California Courts: how to respond', url: `${COURT}eviction-tenant/respond` }, { name: 'About the notice', url: `${COURT}eviction-tenant/notice` }, { name: 'About the court papers', url: `${COURT}eviction-tenant/summons-complaint` }, { name: 'Attorney General: eviction guide', url: `${KYR}Eviction-Process-English.pdf` }, ag], checked,
    },
    'cat-51': {
      title: 'lockouts are illegal', intro: 'The only lawful way to make a tenant leave is through a court case.',
      notices: [
        { name: 'No lockouts', text: "It's illegal for a landlord to lock you out to make you leave." },
        { name: 'No shutting off water or power', text: "That's illegal too. So is taking your things out." },
        { name: 'Only a sheriff or marshal', text: 'They or their deputies can make you leave, and only with a court order. After you lose a case, they post a notice first.' },
        { name: 'You can ask to get back in', text: 'You may have the right to return to your home, and to get money from the landlord. Keep your proof and receipts.' },
      ],
      read: { label: 'Read about lockouts from the Attorney General', url: OAG },
      rights: ["A landlord can't threaten to report your immigration status to make you leave.", "A landlord can't punish you for asking for repairs or using your rights."],
      board: { ask: 'Need help today and not sure who to call? In many places you can dial 211.', tel: '211' }, sources: [ag, { name: 'Eviction guide', url: `${KYR}Eviction-Process-English.pdf` }, { name: 'Repairs guide', url: `${KYR}Habitability-English.pdf` }], checked,
    },
    'cat-52': {
      title: 'the landlord has 21 days', intro: 'The 21 days start when you move out.',
      notices: [
        { name: 'Ask for an early inspection', text: "You have the right to one in the last two weeks before you move out, and you can be there. The landlord must give you a list of what they'd charge for, so you can fix it first." },
        { name: '21 days to pay you or explain', text: 'The landlord must return your deposit, or send what is left with a written list of what they took out and why.' },
        { name: 'Ask for the receipts', text: 'If they take more than $125, they must include copies of bills or receipts. If they did the work, they must show the time it took and the hourly rate.' },
        { name: 'You can ask for more than the deposit', text: "If they kept it in bad faith, a judge can add up to twice the deposit. A tenant can ask for up to $12,500 in small claims court." },
      ],
      read: { label: 'Read the California Courts deposit guide', url: `${COURT}guide-security-deposits-california` },
      rights: [
        "They can't charge you for ordinary wear and tear, or for damage that was there when you moved in.",
        'They can charge for cleaning, but only to make it as clean as when you moved in.',
        "If the work isn't done in 21 days, they can send a fair estimate. Then they have 14 days after the work is done to send the receipts.",
        'If the home was sold, the old owner must return your deposit or give it to the new owner.',
        'In court, the landlord has to prove the charges were fair.',
      ],
      board: ca211, sources: [{ name: 'California Courts: deposits', url: `${COURT}guide-security-deposits-california` }, { name: 'Attorney General: deposit guide', url: `${KYR}Security-Deposits-English.pdf` }, { name: 'Repairs guide', url: `${KYR}Habitability-English.pdf` }], checked,
    },
    'cat-53': {
      title: 'what must work, and what you can do', intro: 'The landlord must keep your home safe and fit to live in, whatever shape it was in when you moved in.',
      notices: [
        { name: 'What the landlord must keep working', text: 'Heat, hot and cold water, plumbing, safe wiring, a roof and walls that keep rain out, unbroken windows, working locks, and smoke and carbon monoxide detectors.' },
        { name: 'Pests and mold count', text: 'They must control rats, roaches and bed bugs, and fix visible mold and damp.' },
        { name: 'Ask in writing, then call the city or county', text: 'If they refuse, call code enforcement, the building department or the health department. They should inspect and make the landlord fix what they find.' },
        { name: "Don't stop paying rent on your own", text: 'It can put you at risk of eviction. You may be able to pay for a repair and take it off the rent, but only if you meet certain rules first. Learn them before you do it.' },
      ],
      read: { label: 'Read the California repairs guide', url: `${KYR}Habitability-English.pdf` },
      rights: [
        "The landlord can't punish you for asking for repairs or calling an inspector.",
        'If the city or county makes you leave because the home is dangerous, ask them right away about moving money. The landlord may have to pay it.',
        'If you damage the home, you may have to pay for that repair.',
      ],
      board: ca211, sources: [{ name: 'Attorney General: repairs guide', url: `${KYR}Habitability-English.pdf` }, ag], checked,
    },
  },
}
