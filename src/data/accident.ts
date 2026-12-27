import type { Item } from './medical'

export const accidentSources: Record<string, { name: string; url: string }> = {
  aarp: { name: 'AARP: What to do after a car accident', url: 'https://www.aarp.org/auto/driver-safety/what-to-do-after-car-accident/' },
  statefarm: { name: 'State Farm: What to do after a car accident', url: 'https://www.statefarm.com/simple-insights/auto-and-vehicles/what-to-do-after-a-car-accident' },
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

export const detailGroups = [
  { title: 'Other driver', fields: [['driverName', 'Name'], ['driverPhone', 'Phone number'], ['driverLicense', 'Driver license number']] },
  { title: 'Their insurance', fields: [['insurer', 'Insurance company'], ['policy', 'Policy number']] },
  { title: 'Their vehicle', fields: [['vehicle', 'Make, model and color'], ['plate', 'License plate and state'], ['vin', 'VIN (on the dash by the windshield)']] },
  { title: 'Witnesses', fields: [['witness1', 'Witness 1: name and phone'], ['witness2', 'Witness 2: name and phone']] },
  { title: 'Police and tow', fields: [['officer', 'Officer name and badge'], ['caseNumber', 'Case or report number'], ['tow', 'Tow company and where the car is going']] },
] as const
export const fieldLabels: Record<string, string> = Object.fromEntries(detailGroups.flatMap((g) => g.fields.map(([k, l]) => [k, l])))

export const sayThis: Item[] = [
  { source: 'statefarm', text: '"Is everyone okay?"' },
  { source: 'statefarm', text: '"Let\'s exchange names, phone numbers and insurance."' },
  { source: 'aarp', text: '"I\'d like to take photos of both cars."' },
]
export const avoidThis: Item[] = [
  { source: 'statefarm', text: 'Saying sorry or "it was my fault". It can be read as accepting blame.' },
  { source: 'statefarm', text: 'Guessing about speed, distance or cause. Stick to facts.' },
  { source: 'statefarm', text: 'Leaving before you have exchanged information.' },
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
