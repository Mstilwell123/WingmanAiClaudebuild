import type { Item } from './medical'

export const accidentSources: Record<string, { name: string; url: string }> = {
  progressive: { name: 'Progressive: What to do after a car accident', url: 'https://www.progressive.com/answers/what-to-do-after-car-accident/' },
  progressiveClaim: { name: 'Progressive: How to file an auto claim', url: 'https://www.progressive.com/answers/how-to-file-an-auto-claim/' },
  geico: { name: 'GEICO: What to do after a car accident', url: 'https://www.geico.com/claims/after-an-accident/' },
  geicoClaim: { name: 'GEICO: How to file a claim', url: 'https://www.geico.com/claims/claimsprocess/how-to-file-a-car-insurance-claim/' },
  allstate: { name: 'Allstate: In case of a car accident', url: 'https://www.allstate.com/resources/car-insurance/in-case-of-a-car-accident' },
  allstateClaim: { name: 'Allstate: How to file a claim', url: 'https://www.allstate.com/resources/car-insurance/how-to-file-a-car-insurance-claim' },
  usaa: { name: 'USAA: Car accident checklist', url: 'https://www.usaa.com/support/insurance/claims/auto/accident-checklist/' },
  nationwide: { name: 'Nationwide: How to file a claim', url: 'https://www.nationwide.com/lc/resources/auto-insurance/articles/how-to-file-car-insurance-claim' },
  liberty: { name: 'Liberty Mutual: How to file a claim', url: 'https://www.libertymutual.com/insurance-resources/auto/how-to-file-a-car-insurance-claim' },
}
export const sceneSteps = [
  { id: 'wide', title: 'Wide view of the scene', hint: 'Step back so both cars fit.' },
  { id: 'positions', title: 'Where the vehicles are', hint: 'Show the lanes and how each car ended up.' },
  { id: 'damage', title: 'All four sides of the damage', hint: 'Include sides with no damage.' },
  { id: 'plates', title: 'License plates', hint: 'Get close enough to read them.' },
  { id: 'signs', title: 'Signs and signals', hint: 'Stop signs, lights, speed limits.' },
  { id: 'debris', title: 'Skid marks and debris', hint: 'Only from a safe spot. Zoom in, do not step into the road.' },
  { id: 'weather', title: 'Weather and lighting', hint: 'Sky, road surface, streetlights.' },
] as const

/** The insurer pages behind this list, with exact quotes, are in content/accident.txt. */
export const detailGroups = [
  { title: 'The accident', fields: [['crashWhen', 'Date and time it happened'], ['crashWhere', 'Street, cross street, city and state'], ['crashWeather', 'Weather and road'], ['crashWhat', 'What happened (facts only)'], ['myDriver', 'Who was driving your car'], ['myPassengers', 'Passengers in your car']] },
  { title: 'Other driver', fields: [['driverName', 'Name'], ['driverPhone', 'Phone number'], ['driverAddress', 'Address'], ['driverEmail', 'Email'], ['driverLicense', 'Driver license number'], ['theirPassengers', 'Passengers in their car']] },
  { title: 'Their insurance', fields: [['insurer', 'Insurance company'], ['policy', 'Policy number']] },
  { title: 'Their vehicle', fields: [['vehicle', 'Year, make, model and color'], ['plate', 'License plate and state'], ['vin', 'VIN (on the dash by the windshield)']] },
  { title: 'Witnesses', fields: [['witness1', 'Witness 1: name and phone'], ['witness2', 'Witness 2: name and phone']] },
  { title: 'Police and tow', fields: [['officer', 'Officer name and badge'], ['caseNumber', 'Case or report number'], ['reportFrom', 'Where to get the police report'], ['tow', 'Tow company and where the car is going']] },
] as const
export const claimGroup = { title: 'Your insurance claim', fields: [['claimNumber', 'Your claim number'], ['adjuster', 'Adjuster name and phone'], ['claimDeadline', 'Deadlines they gave you']] } as const
export const fieldLabels: Record<string, string> = Object.fromEntries([...detailGroups, claimGroup].flatMap((g) => g.fields.map(([k, l]) => [k, l])))

/** What insurers commonly ask for. The packet page lists the ones still empty. */
export const insurersAsk = ['crashWhen', 'crashWhere', 'crashWeather', 'crashWhat', 'myDriver', 'driverName', 'driverPhone', 'driverAddress', 'insurer', 'policy', 'vehicle', 'plate', 'officer', 'caseNumber'] as const
export const insurerList: Item[] = [
  { source: 'progressiveClaim', text: 'Date, time and place' },
  { source: 'progressiveClaim', text: "The other driver's name, address, phone and policy number" },
  { source: 'allstateClaim', text: 'Time of day and weather' },
  { source: 'usaa', text: "Their car's year, make, model and license plate" },
  { source: 'nationwide', text: 'Who was driving, any passengers, and what happened' },
  { source: 'geicoClaim', text: 'Photos of the scene, the cars and any other property damage' },
  { source: 'geicoClaim', text: 'Witnesses, officers and the accident report' },
]
export const claimSteps: Item[] = [
  { source: 'liberty', text: 'Report the accident to your insurer as soon as possible. Most insurers require it.' },
  { source: 'allstateClaim', text: 'Ask what time limits apply to your claim.' },
  { source: 'nationwide', text: 'Get a copy of the police report. Your insurer will probably want it.' },
  { source: 'nationwide', text: 'Keep every receipt, such as towing. Write down your claim number.' },
]

/** Said out loud at the start of a video with sound, so it is on the recording. */
export const recordingNotice = "I'm recording video and sound."
export const recordingRule = 'Some states require everyone to agree before you record a conversation. Say it out loud first. If someone says no, turn the sound off.'

export const sayThis: Item[] = [
  { source: 'progressive', text: '"Is everyone okay?"' },
  { source: 'allstate', text: '"Let\'s exchange names, phone numbers and insurance."' },
  { source: 'progressive', text: '"I\'d like to take photos of both cars."' },
]
export const avoidThis: Item[] = [
  { source: 'geico', text: 'Saying "it was my fault". Leave fault to the police and insurers.' },
  { source: 'progressive', text: 'Guessing about speed, distance or cause. Stick to facts.' },
  { source: 'usaa', text: 'Leaving before you have exchanged information.' },
]
/** Exact wording from the requirements. Changing it needs an owner decision. */
export const pressure = [
  { when: 'They play down the damage', example: '"It\'s just a scratch."', reply: "I'm not estimating damage at the roadside; I'll have a shop look at it." },
  { when: 'They want to skip insurance', example: '"Let\'s just fix our own cars."', reply: 'I always exchange insurance info so everything is documented cleanly.' },
  { when: 'They rush, intimidate or shift blame', example: '"This is on you."', reply: "Let's stick to exchanging license and insurance details. We don't need to argue fault here." },
]
export const homeChecks = [
  ['handles', 'Door handles are tight and work'], ['doors', 'Doors, trunk and hood open and close properly'],
  ['alignment', 'The car drives straight without pulling'], ['lights', 'All lights and signals work'], ['leaks', 'No drips or puddles under the car'],
] as const
