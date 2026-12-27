import { describe, expect, it } from 'vitest'
import { isCrisis, isDanger, suggest } from '../src/lib/guide'

describe('CG-I1: danger and crisis words', () => {
  it.each(["I can't breathe", 'mom has chest pain', 'he has a gun', 'my son hit me', 'dad is unconscious', 'she threatened to kill me', 'I think he is having a stroke', 'she took an overdose', 'I can\u2019t breathe'])('danger: %s', (t) => expect(isDanger(t)).toBe(true))
  it.each(['I want to die', 'thinking about suicide', 'she keeps saying she wants to kill herself', "he doesn't want to live anymore", 'I keep thinking about hurting myself', 'better off dead', 'I don\u2019t want to be alive'])('crisis: %s', (t) => expect(isCrisis(t)).toBe(true))
  it.each(['someone hit my car', 'I hurt myself falling at the store', 'the bill is killing me', 'my dog died', 'they called about my gas bill'])('neither: %s', (t) => { expect(isDanger(t)).toBe(false); expect(isCrisis(t)).toBe(false) })
})
describe('CG-I3: the right topic comes first', () => {
  it.each([
    ['The IRS called and said I would be arrested', 'cat-19'], ['a man says I owe back taxes and need to pay today', 'cat-19'],
    ['they said they would shut off my electricity in an hour', 'cat-20'], ['the power company says my lights will be cut off', 'cat-20'],
    ['someone called about my new Medicare card', 'cat-21'], ['a lady offered me a free genetic test', 'cat-21'],
    ['my grandson called and said he is in jail', 'cat-22'], ['caller says my daughter was in a wreck and needs money', 'cat-22'],
    ['Microsoft called about my computer', 'cat-23'], ['a pop-up says I have a virus', 'cat-23'],
    ['I won the lottery but have to pay taxes on it first', 'cat-24'], ['Publishers Clearing House says I am a winner', 'cat-24'],
    ['somebody just hit my car', 'cat-85'], ['I got rear-ended', 'cat-85'], ['I was in a car accident', 'cat-85'],
    ['I see a new specialist tomorrow', 'cat-01'], ['insurance denied my surgery', 'cat-01'], ['help me get ready for a doctor appointment', 'cat-01'],
    ['Free living trust seminar', 'cat-15'], ['I got an eviction notice', 'cat-50'], ['landlord changed the locks', 'cat-51'],
    ['landlord won\u2019t give my deposit back', 'cat-52'], ['huge hospital bill', 'cat-03'], ['I met a man online and he wants money for dating', 'cat-26'],
    ['the funeral home wants $12,000', 'cat-17'], ['my nephew is taking money from grandma', 'cat-08'], ['they say I was overpaid by social security', 'cat-69'], ['the HOA fined me', 'cat-46'], ['the airline cancelled my flight', 'cat-77'],
    ['my dog ate something and is sick', 'cat-79'], ['my son wants me to cosign his loan', 'cat-66'], ['the furnace guy says I need a new one', 'cat-41'], ['I am turning 65 next month', 'cat-04'], ['I was laid off and they want me to sign a severance paper', 'cat-68'],
  ])('%s', (t, id) => expect(suggest(t)[0]?.id).toBe(id))
  it('gives at most three, and nothing when it does not know', () => {
    expect(suggest('IRS microsoft lottery medicare card jail bail').length).toBeLessThanOrEqual(3)
    expect(suggest('hello there')).toEqual([])
    expect(suggest("he won't talk to me")).toEqual([])
  })
})
