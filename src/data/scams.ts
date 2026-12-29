import type { Item } from './medical'
import type { RouteId } from './routes'

export const scamSources: Record<string, { name: string; url: string }> = {
  irs: { name: 'IRS: Beware of scammers posing as the IRS', url: 'https://www.irs.gov/newsroom/beware-of-scammers-posing-as-the-irs' },
  ftcGov: { name: 'FTC: How To Avoid a Government Impersonation Scam', url: 'https://consumer.ftc.gov/articles/how-avoid-government-impersonation-scam' },
  ftcUtility: { name: 'FTC: Scammers Pretend To Be Your Utility Company', url: 'https://consumer.ftc.gov/articles/scammers-pretend-be-your-utility-company' },
  ftcMedicare: { name: 'FTC: Medicare open enrollment scams', url: 'https://consumer.ftc.gov/consumer-alerts/2025/09/medicare-open-enrollment-season-learn-how-protect-yourself-scams' },
  smp: { name: 'Senior Medicare Patrol: Calls about "new" Medicare cards', url: 'https://smpresource.org/scammers-call-about-new-medicare-cards/' },
  ftcFamily: { name: 'FTC: Scammers Use Fake Emergencies To Steal Your Money', url: 'https://consumer.ftc.gov/articles/scammers-use-fake-emergencies-steal-your-money' },
  ftcVoice: { name: 'FTC: Scammers use AI in family emergency schemes', url: 'https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes' },
  ftcTech: { name: 'FTC: How To Spot, Avoid, and Report Tech Support Scams', url: 'https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams' },
  ftcPrize: { name: 'FTC: Fake Prize, Sweepstakes, and Lottery Scams', url: 'https://consumer.ftc.gov/articles/fake-prize-sweepstakes-and-lottery-scams' },
}
export interface ScamTopic { intro: string; signs: Item[]; steps: Item[]; routes: RouteId[] }
const i = (source: string, text: string): Item => ({ source, text })

export const scamTopics: Record<string, ScamTopic> = {
  'cat-19': {
    intro: 'If a caller says you owe taxes and must pay now, hang up. You can check for yourself.',
    signs: [
      i('irs', 'They threaten arrest, or say they will take away your license.'),
      i('ftcGov', 'They want a gift card, wire transfer, cryptocurrency or payment app.'),
      i('ftcGov', 'You never got a letter. The IRS first contacts people about unpaid taxes by mail.'),
      i('irs', 'The caller ID says IRS. Caller ID can be faked.'),
    ],
    steps: [
      i('irs', 'Hang up. Do not call back the number they gave you.'),
      i('irs', 'Check your tax account at irs.gov, typing the address yourself.'),
      i('ftcGov', 'Report the call to the FTC.'),
    ],
    routes: ['aarp', 'ftc'],
  },
  'cat-20': {
    intro: 'If a caller threatens to shut off your service unless you pay right now, hang up and call the utility yourself.',
    signs: [
      i('ftcUtility', 'They say your service will be cut off unless you pay on the spot.'),
      i('ftcUtility', 'They want a gift card, cash reload card, wire transfer or cryptocurrency.'),
      i('ftcUtility', 'They want your bank details over the phone.'),
    ],
    steps: [
      i('ftcUtility', 'Hang up. Do not click links or reply to the message.'),
      i('ftcUtility', 'Call the number on your bill or on the company\'s own website.'),
      i('ftcUtility', 'Tell the real utility and the FTC what happened.'),
    ],
    routes: ['aarp', 'ftc', 'local'],
  },
  'cat-21': {
    intro: 'Medicare cards are free and come in the mail. A caller who needs your number to send one is not Medicare.',
    signs: [
      i('ftcMedicare', 'They say you need a new card and ask for your Medicare, bank or credit card number.'),
      i('smp', 'They offer genetic tests, equipment or supplies you did not ask your doctor for.'),
      i('ftcMedicare', 'The caller ID looks official. Caller ID can be faked.'),
    ],
    steps: [
      i('ftcMedicare', 'Hang up. Do not share your Medicare number.'),
      i('ftcMedicare', 'Call 1-800-MEDICARE yourself to check, and to report the call.'),
      i('ftcMedicare', 'Report it to the FTC too.'),
    ],
    routes: ['medicare', 'aarp', 'ftc'],
  },
  'cat-22': {
    intro: 'Hang up and call your family member on the number you already have. A familiar voice is not proof.',
    signs: [
      i('ftcFamily', 'They tell you to keep it secret.'),
      i('ftcFamily', 'They need money right away, before you can think or check.'),
      i('ftcVoice', 'It sounds just like them. Scammers can copy a voice from a short clip.'),
    ],
    steps: [
      i('ftcVoice', 'Hang up, then call the person on a number you know is theirs.'),
      i('ftcVoice', 'If they do not answer, try another family member or a friend of theirs.'),
      i('ftcVoice', 'Report it to the FTC.'),
    ],
    routes: ['aarp', 'ftc'],
  },
  'cat-23': {
    intro: 'Real tech companies do not call you about a computer problem, and their warnings do not list a number to call.',
    signs: [
      i('ftcTech', 'A pop-up tells you to call a phone number.'),
      i('ftcTech', 'Someone wants to control your computer from far away.'),
      i('ftcTech', 'They offer a refund, then say they sent too much and want some back.'),
    ],
    steps: [
      i('ftcTech', 'Hang up. Do not call the number on the screen.'),
      i('ftcTech', 'If they got into your computer, update your security software and run a scan.'),
      i('ftcTech', 'Change any password they may have seen, starting with bank accounts.'),
      i('ftcTech', 'Look for charges you do not know, and ask your bank or card company to reverse them.'),
    ],
    routes: ['aarp', 'ftc', 'ic3'],
  },
  'cat-24': {
    intro: 'Real prizes are free. If you have to pay to get it, it is a scam.',
    signs: [
      i('ftcPrize', 'They ask for taxes, shipping or processing fees first.'),
      i('ftcPrize', 'They say paying will improve your chances of winning.'),
      i('ftcPrize', 'They want your bank or card number to claim a prize.'),
      i('ftcPrize', 'They send you a check and ask you to send some of it back.'),
    ],
    steps: [
      i('ftcPrize', 'Do not pay, and do not deposit their check.'),
      i('ftcPrize', 'To check a company, look up its number yourself. Do not use the one they gave you.'),
      i('ftcPrize', 'Report it to the FTC.'),
    ],
    routes: ['aarp', 'ftc'],
  },
}
