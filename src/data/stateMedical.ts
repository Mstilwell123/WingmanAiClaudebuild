import type { StateRules } from './states'

/** Oregon and California rules for the medical pages. Quotes are in content/states.txt. */
const checked = 'December 27, 2026'
const ors = (n: string, t: string) => ({ name: `Oregon law, chapter ${n}: ${t}`, url: `https://www.oregonlegislature.gov/bills_laws/ors/ors${n.padStart(3, '0')}.html` })
const OHA = 'https://www.oregon.gov/oha/HPA/ANALYTICS/HospitalReporting/Hospital%20financial%20assistance%20notice%20for%20patients.pdf'
const DENIED = 'https://dfr.oregon.gov/insure/health/understand/coverage/Pages/if-your-claim-was-denied.aspx'
const HCAI = 'https://hcai.ca.gov/affordability/hospital-fair-billing-program/hospital-bill-complaint-program/'
const CDI = 'https://www.insurance.ca.gov/01-consumers/110-health/60-resources/'
const LTC = 'https://aging.ca.gov/Programs_and_Services/Long-Term_Care_Ombudsman/'
const OTHER_PLANS = 'Medicare, Medicaid and some employer plans follow different rules. If you are not sure what you have, call the number below.'

const orSurprise = { name: 'Stop a surprise bill', text: "If a provider outside your plan treats you at a hospital or clinic in your plan, they can't bill you more than your usual share. This covers emergency care too. It doesn't apply if you chose that provider for care that wasn't an emergency." }
const caSurprise = { name: 'Stop a surprise bill', text: "If a provider outside your plan treats you at a place in your plan, you owe only your usual share. That changes only if you signed a separate form at least 24 hours before the care. If you already paid too much, complain to your insurer." }
const orInsurance = { ask: 'Free help with health insurance: Oregon Division of Financial Regulation.', tel: '888-877-4894' }
const caInsurance = { ask: 'Help with health insurance, or finding out what kind of plan you have: California Department of Insurance.', tel: '800-927-4357' }

const orCare: StateRules = {
  title: 'rights in a nursing home',
  intro: 'These rights belong to the person living there. Family can help them speak up.',
  notices: [
    { name: 'Call the ombudsman', text: 'The Long-Term Care Ombudsman helps residents with problems and with asking for a hearing. The number is below.' },
    { name: 'Ask for notice before a move', text: "A nursing home usually must give at least 30 days' written notice before moving someone out. In an emergency it can be less. You can ask for a hearing, but asking doesn't delay the move." },
    { name: 'Ask why', text: "A resident can be moved out only for medical reasons, for their own or other residents' welfare, or for not paying." },
  ],
  read: { label: 'Read the nursing home move rules', url: 'https://www.oregon.gov/odhs/rules-policy/apdrules/411-088.pdf' },
  moreTitle: 'Good to know in Oregon',
  rights: [
    'Residents can complain without being punished for it.',
    "They must be told about charges that the daily rate, Medicare or Medicaid doesn't cover.",
    "Restraints, including medicines used to control someone, need a doctor's order.",
    'If a resident signs an advance directive using witnesses, one witness must be a person chosen by the facility.',
    'Assisted living and other homes follow some different rules. Ask the ombudsman.',
  ],
  board: { ask: 'Oregon Long-Term Care Ombudsman.', tel: '800-522-2602' },
  sources: [
    { name: 'Oregon nursing home transfer rules', url: 'https://www.oregon.gov/odhs/rules-policy/apdrules/411-088.pdf' },
    ors('441', 'residents\' rights'), ors('127', 'advance directives'),
    { name: 'Ombudsman phone number', url: 'https://www.oregon.gov/odhs/licensing/community-based-care/consumersummarystatements/cascade-valley-alf.pdf' },
  ],
  checked,
}
const caCare: StateRules = {
  title: 'rights in a nursing home',
  intro: 'These rights belong to the person living there. Family can help them speak up.',
  notices: [
    { name: 'Call the ombudsman', text: 'The Long-Term Care Ombudsman helps residents with care, safety, abuse and unfair moves. It is free and private, and someone answers day and night.' },
    { name: 'Ask for notice before a move', text: "A resident can be moved out only for certain reasons, such as needs the home can't meet or not paying. The home must give notice and plan a safe move." },
    { name: 'Ask about restraints', text: 'Restraints, including medicines used to control someone, must be needed to treat a medical symptom and need proper consent.' },
  ],
  read: { label: "Read about residents' rights", url: `${LTC}Residents_Rights/` },
  moreTitle: 'Good to know in California',
  rights: [
    'Residents can have the visitors they choose, when they choose, unless it gets in the way of another resident\'s rights.',
    'If the home handles their money, it must use a separate account and show where the money went.',
    'Residents can agree to treatment or refuse it.',
    'Residents and families can form councils, and the home must listen to them.',
  ],
  board: { ask: 'California Long-Term Care Ombudsman, 24 hours a day.', tel: '800-231-4024' },
  sources: [{ name: 'California Department of Aging: Long-Term Care Ombudsman', url: LTC }, { name: "Residents' rights", url: `${LTC}Residents_Rights/` }],
  checked,
}

export const medicalRules: Record<'OR' | 'CA', Record<string, StateRules>> = {
  OR: {
    'doctor-visit': {
      title: 'your records and your wishes', intro: 'You can ask for these at any doctor, clinic or hospital.',
      notices: [
        { name: 'Get your medical records', text: "Ask in writing. Federal law gives the office up to 30 days, and sometimes one extension. Ask if there's a fee for copies." },
        { name: 'Choose who speaks for you', text: "An advance directive names someone to make health choices if you can't. In Oregon you sign it with two adult witnesses, or with a notary. Your doctor and the person you choose can't be the witnesses." },
      ],
      read: { label: 'Get the Oregon advance directive form', url: 'https://www.oregon.gov/oha/PH/ABOUT/Pages/ADAC-Forms.aspx' },
      moreTitle: 'If something went wrong',
      rights: [
        'You usually have two years to sue over medical harm, counted from when you found it or should have found it.',
        'There is also an outside limit, usually five years from the treatment.',
        'Deadlines have exceptions. Talk to a lawyer early.',
      ],
      board: { ask: "Check a doctor's license or make a complaint: Oregon Medical Board.", tel: '971-673-2700' },
      sources: [
        { name: 'Federal rule on getting your records, 45 CFR 164.524', url: 'https://www.law.cornell.edu/cfr/text/45/164.524' },
        ors('127', 'advance directives'), ors('12', 'time limits'),
        { name: 'Oregon Medical Board', url: 'https://www.oregon.gov/omb/Pages/index.aspx' },
      ], checked,
    },
    'health-insurance': {
      title: 'if your insurer says no', intro: OTHER_PLANS,
      notices: [
        { name: 'Appeal to your insurer', text: 'They must confirm they got it within 7 days and decide within 30 days. Urgent cases must move faster.' },
        { name: 'Ask for an outside review', text: 'After the final "no", you have 180 days to ask in writing. It is free. A standard review takes up to 30 days. An urgent one takes up to 3 days and needs a letter from your doctor.' },
        orSurprise,
      ],
      read: { label: 'Oregon steps for a denied claim', url: DENIED },
      moreTitle: 'Good to know in Oregon',
      rights: ['The outside reviewer is not part of your insurance company.', "They decide things like whether care is medically needed or experimental.", 'If you miss the 180 days, your case won\'t qualify.'],
      board: orInsurance,
      sources: [{ name: 'Oregon Division of Financial Regulation: if your claim was denied', url: DENIED }, { name: 'How to file a complaint', url: 'https://dfr.oregon.gov/help/complaints-licenses/Pages/file-complaint.aspx' }, ors('743B', 'surprise bills and outside review')], checked,
    },
    'cat-03': {
      title: 'help with a hospital bill', intro: 'Before you pay or borrow, ask the hospital for its financial assistance form.',
      notices: [
        { name: 'Ask for financial help', text: "Nonprofit hospitals must erase your share of the bill if your household income is up to 200% of the federal poverty level. They must take off part of it up to 400%. You can qualify even if you have insurance." },
        { name: 'Ask if they checked you', text: "The hospital must check for you, before your first bill, if you're uninsured, on the Oregon Health Plan, or owe $500 or more after insurance." },
        orSurprise,
      ],
      read: { label: 'Read the state notice on hospital help', url: OHA },
      moreTitle: 'Good to know in Oregon',
      rights: ['If the automatic check says no, you can still apply yourself.', 'If your application is denied, or you get less help than you should, you can appeal to the hospital.', 'The income limits change every year. Ask for the current ones.'],
      board: { ask: 'Problem with an insurer or a surprise bill: Oregon Division of Financial Regulation.', tel: '888-877-4894' },
      sources: [{ name: 'Oregon Health Authority: hospital financial assistance', url: OHA }, ors('442', 'hospital financial assistance'), ors('743B', 'surprise bills')], checked,
    },
    'senior-care': orCare,
    'cat-07': orCare,
  },
  CA: {
    'doctor-visit': {
      title: 'your records and your wishes', intro: "You can ask for these at your doctor's office.",
      notices: [
        { name: 'See your medical records', text: 'Ask in writing. They must let you look within 5 working days, and you can bring one person with you.' },
        { name: 'Get copies', text: 'They must give you copies within 15 days. They can charge up to 25 cents a page, plus reasonable office costs. One copy is free if you need it to apply for or appeal a public benefit.' },
        { name: 'Choose who speaks for you', text: "An advance directive names someone to make health choices if you can't. California doesn't require one set form, but the law says what it must include. Give a copy to that person and your doctor." },
      ],
      read: { label: 'Read about getting your records', url: 'https://www.mbc.ca.gov/Resources/Medical-Resources/Access-Records.aspx' },
      moreTitle: 'If something went wrong',
      rights: ["If they ignore your written request for records, you can complain to the Medical Board. Include a copy of your request.", 'Special rules apply to suing a doctor or hospital, and missing them can lose the case. Talk to a lawyer early.'],
      board: { ask: "Check a doctor's license or make a complaint: Medical Board of California.", tel: '800-633-2322' },
      sources: [
        { name: 'Medical Board of California: access to records', url: 'https://www.mbc.ca.gov/Resources/Medical-Resources/Access-Records.aspx' },
        { name: 'California Attorney General: advance care planning', url: 'https://oag.ca.gov/consumers/general/adv_hc_dir' },
        { name: 'California Courts: before you sue', url: 'https://selfhelp.courts.ca.gov/civil-lawsuit/before-sue' },
      ], checked,
    },
    'health-insurance': {
      title: 'if your insurer says no', intro: `${OTHER_PLANS} Many HMOs are handled by a different state office, the Department of Managed Health Care.`,
      notices: [
        { name: 'Appeal to your insurer', text: "Do this first in most cases. If they still say no, or don't answer within 30 days, go to the next step." },
        { name: 'Ask for an Independent Medical Review', text: 'Ask within 6 months of the final "no". Outside medical experts decide, usually within 30 days, and your insurer must follow it.' },
        caSurprise,
      ],
      read: { label: 'Ask for an Independent Medical Review', url: `${CDI}01-imr/index.cfm` },
      moreTitle: 'Good to know in California',
      rights: ['The review is for care called not medically needed or experimental, and for denied emergency or urgent care.', "It can't decide whether your policy covers something. You can file a complaint about that instead.", 'Your insurer must send a review application with its denial letter.'],
      board: caInsurance,
      sources: [{ name: 'California Department of Insurance: Independent Medical Review', url: `${CDI}01-imr/index.cfm` }, { name: 'Surprise medical bills', url: `${CDI}NoSupriseBills.cfm` }], checked,
    },
    'cat-03': {
      title: 'help with a hospital bill', intro: 'Before you pay or borrow, ask the hospital for its charity care and discount form.',
      notices: [
        { name: 'Ask for financial help', text: "You can apply if you're uninsured or have high medical costs, and your family income is up to 400% of the federal poverty level. Each hospital must have both a charity care plan and a discount plan." },
        { name: 'Apply even if it is late', text: 'You can apply at any time, even if the bill is already with a collection agency.' },
        caSurprise,
      ],
      read: { label: 'Complain about a hospital that said no', url: HCAI },
      moreTitle: 'Good to know in California',
      rights: ['Apply to the hospital first. The state can look at a denial only after you have applied.', 'If you paid more than you owed, the hospital must refund you within 30 days of that finding.', 'The surprise bill rule does not cover Medi-Cal, Medicare or self-insured employer plans. Those have other rules.'],
      board: { ask: 'Problem with an insurer or a surprise bill: California Department of Insurance.', tel: '800-927-4357' },
      sources: [{ name: 'California HCAI: Hospital Bill Complaint Program', url: HCAI }, { name: 'Common questions', url: `${HCAI}frequently-asked-questions/` }, { name: 'California Department of Insurance: surprise medical bills', url: `${CDI}NoSupriseBills.cfm` }], checked,
    },
    'senior-care': caCare,
    'cat-07': caCare,
  },
}
