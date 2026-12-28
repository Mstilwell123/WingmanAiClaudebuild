import type { StateRules } from './states'

/** Oregon and California rules for wills, trusts and probate. Quotes are in content/states.txt. */
const ors = (n: string, t: string) => ({ name: `Oregon law, chapter ${Number(n)}: ${t}`, url: `https://www.oregonlegislature.gov/bills_laws/ors/ors${n}.html` })
const COURT = 'https://selfhelp.courts.ca.gov/'
const checked = 'December 28, 2026'
export const lawyerLine = {
  OR: { ask: 'Find a lawyer for wills, trusts or probate: Oregon State Bar referral line. Ask about any fee.', tel: '800-452-7636' },
  CA: { ask: 'Find a certified lawyer referral service: State Bar of California. The call is free in California.', tel: '866-442-2529' },
}
const orLawyer = { name: 'Lawyer referral number', url: 'https://www.oregon.gov/dcbs/oow/faqs/pages/legal.aspx' }
const caLawyer = { name: 'California Courts: hire a lawyer', url: `${COURT}hire-lawyer` }
const caPlan = { name: 'California Courts: wills, estates and care planning', url: `${COURT}wills-estates-probate/legal-documents` }

export const willRules: Record<'OR' | 'CA', Record<string, StateRules>> = {
  OR: {
    'cat-13': {
      title: 'wills, trusts and passing on a home', intro: 'You may need only one of these. Ask a lawyer which one fits.',
      notices: [
        { name: 'Will', text: "Says who gets what. You must be 18 or older, or have been married, and be of sound mind. Sign it on paper with at least two witnesses. If you don't, a judge has to be convinced it's really your will." },
        { name: 'Transfer-on-death deed', text: "Passes your home to the person you name without probate. It must be recorded with the county clerk before you die. You can cancel it any time, and you still own the home while you're alive." },
        { name: 'Living trust', text: 'Holds what you move into it. You can change or cancel it, unless the trust says you can\'t.' },
      ],
      read: { label: "Read Oregon's will rules", url: 'https://www.oregonlegislature.gov/bills_laws/ors/ors112.html' },
      moreTitle: 'Good to know in Oregon',
      rights: [
        'Getting married usually cancels a will you made before. Make a new one.',
        'Divorce usually removes your ex from your will. Check your beneficiary forms too.',
        'No will? Your spouse gets everything if all your children are also theirs. If any are not, your spouse gets half.',
        'Small estates can often skip full probate, so ask if you need a trust at all.',
      ],
      board: lawyerLine.OR,
      sources: [ors('112', 'wills'), ors('093', 'transfer-on-death deeds'), ors('130', 'trusts'), orLawyer], checked,
    },
    'cat-14': {
      title: 'after someone dies', intro: 'Check for the shorter process first. It can save months and money.',
      notices: [
        { name: 'Turn in the will', text: 'If you are holding the will, give it to the court or the person it puts in charge within 30 days of learning about the death.' },
        { name: 'See if the short form works', text: "Oregon calls it a simple estate affidavit. It's for estates with up to $75,000 in belongings and money, and up to $200,000 in real estate and manufactured homes. Use full value. Don't subtract the mortgage." },
        { name: 'Wait 30 days, then file', text: 'File the short form with the probate court no sooner than 30 days after the death.' },
      ],
      read: { label: "Read Oregon's simple estate rules", url: 'https://www.oregonlegislature.gov/bills_laws/ors/ors114.html' },
      moreTitle: 'If you need full probate in Oregon',
      rights: [
        'The court fee to start runs from $278 to $1,176, depending on the size of the estate. Other costs are extra.',
        'The person in charge can be paid. The usual rate starts at 7% of the first $1,000 and drops to 2% above $50,000.',
        'People who are owed money usually have at least four months to ask for it. Don\'t hand things out early.',
        "If there's a trust, a beneficiary can ask the trustee for a copy.",
      ],
      board: lawyerLine.OR,
      sources: [ors('114', 'simple estates'), ors('112', 'wills'), ors('021', 'court fees'), ors('115', 'claims'), ors('116', 'pay'), ors('130', 'trusts'), orLawyer], checked,
    },
  },
  CA: {
    'cat-13': {
      title: 'wills, trusts and passing on a home', intro: 'You may need only one of these. Ask a lawyer which one fits.',
      notices: [
        { name: 'Will', text: "Says who gets what. California has a simple fill-in form. Sign it in front of two witnesses who aren't in your will. If you write the whole will by hand, then sign and date it, you don't need witnesses." },
        { name: 'Transfer-on-death deed', text: "Passes your home to the people you name without probate. You fill out a form, have it notarized and record it with the county. You can cancel it. Follow the form's signing and recording rules exactly." },
        { name: 'Living trust', text: "Passes on what you've moved into it without probate. It's more complicated, so you'll usually need a lawyer." },
      ],
      read: { label: 'See the California will form and other papers', url: `${COURT}wills-estates-probate/legal-documents` },
      moreTitle: 'Good to know in California',
      rights: [
        "Not everyone needs a living trust. Be careful with anyone who says otherwise.",
        'A pay-on-death bank account goes straight to the person you name. They have no right to the money while you\'re alive.',
        'Full probate usually takes at least 9 months. Small estates may be able to skip it.',
      ],
      board: lawyerLine.CA,
      sources: [caPlan, { name: 'California Attorney General: living trust scams', url: 'https://oag.ca.gov/consumers/general/living_trust_scams' }, caLawyer], checked,
    },
    'cat-14': {
      title: 'after someone dies', intro: 'Check for the shorter process first. It can save months and money.',
      notices: [
        { name: 'Turn in the will', text: 'If you find the original will, you must deliver it to the court. Send a copy to the person it puts in charge.' },
        { name: 'See if a short process works', text: "For deaths on or after April 1, 2025, an estate worth $208,850 or less can often skip full probate. Don't count cars, or things that go straight to a named person. Don't subtract debts." },
        { name: 'Ask about the family home', text: 'There is a separate short process for the main home if it is worth $750,000 or less. A spouse or domestic partner may have an even simpler choice.' },
        { name: 'Wait 40 days', text: 'You usually need to wait 40 days after the death before using the short form for money and belongings.' },
      ],
      read: { label: 'See which short process fits', url: `${COURT}probate/simple-transfer` },
      moreTitle: 'If you need full probate in California',
      rights: [
        'It usually takes at least 9 months.',
        'The court filing fee is typically $435. Ask for a fee waiver if you can\'t pay it.',
        'Lawyer fees are generally a percentage set by law, based on the full value of the estate. Ask for the likely total.',
        'For older deaths the dollar limits are lower. They change again on April 1, 2028.',
      ],
      board: lawyerLine.CA,
      sources: [{ name: 'California Courts: simple transfer', url: `${COURT}probate/simple-transfer` }, { name: 'Property after someone dies', url: `${COURT}probate` }, { name: 'Formal probate', url: `${COURT}probate/formal-probate` }, caPlan, caLawyer], checked,
    },
  },
}
