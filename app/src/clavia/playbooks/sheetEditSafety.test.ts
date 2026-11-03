// The sheet's own guards on a rename and a delete, as pure rules (vitest runs without a DOM).
import { describe, expect, it } from 'vitest'

import { clauseDeleteQuestion, sectionNameToKeep, titleToKeep, titleWasAfter } from '@/clavia/playbooks/playbookModel'

// Replays typing key by key, the way SectionName's onChange calls sectionNameToKeep, and
// returns the name the clauses carry at the end: the name the save after typing writes.
function typeSection(keys: string[], was: string, others: string[]) {
  let current = was
  for (const typed of keys) current = sectionNameToKeep(typed, was, current, [current, ...others]).name
  const last = keys[keys.length - 1]
  return { current, taken: sectionNameToKeep(last, was, current, [current, ...others]).taken }
}

describe('titleToKeep (obj-lb-playbook.rename.r.a-blank-name)', () => {
  it('keeps the old name when the title is emptied', () => {
    expect(titleToKeep('', 'NDA')).toBe('NDA')
    expect(titleToKeep('   ', 'NDA')).toBe('NDA')
  })
  it('takes the spaces off the ends of a typed name (obj-lb-playbook.rename.r.rename-writes-the-name)', () => {
    expect(titleToKeep(' Mutual NDA ', 'NDA')).toBe('Mutual NDA')
  })
  it('lets a playbook that had no name stay without one', () => {
    expect(titleToKeep('', '')).toBe('')
  })
})

describe('sectionNameToKeep (obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved)', () => {
  it('never ends on a part of a taken name: typing "Payment" over "Risk" ends on "Risk"', () => {
    const r = typeSection(['P', 'Pa', 'Pay', 'Paym', 'Payme', 'Paymen', 'Payment'], 'Risk', ['Payment'])
    expect(r.current).toBe('Risk')
    expect(r.taken).toBe(true)
  })
  it('puts the old name back when the name is deleted key by key', () => {
    const r = typeSection(['Ris', 'Ri', 'R', ''], 'Risk', ['Payment'])
    expect(r.current).toBe('Risk')
    expect(r.taken).toBe(false)
  })
  it('carries a free name, without the spaces at its ends', () => {
    expect(sectionNameToKeep(' Liability and risk ', 'Risk', 'Risk', ['Risk', 'Payment'])).toEqual({ name: 'Liability and risk', taken: false })
  })
  it('treats case as a different name ("payment" may stand beside "Payment")', () => {
    expect(sectionNameToKeep('payment', 'Risk', 'Risk', ['Risk', 'Payment']).name).toBe('payment')
  })
  it('lets a name typed back to the old one stand', () => {
    expect(sectionNameToKeep('Risk', 'Risk', 'Ri', ['Ri', 'Payment'])).toEqual({ name: 'Risk', taken: false })
  })
})

describe('clauseDeleteQuestion (obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first)', () => {
  it('names the clause, in the words of the section question', () => {
    expect(clauseDeleteQuestion('Liability')).toEqual({ title: 'Delete Clause', lead: 'This will delete “Liability”.' })
  })
  it('names an untitled clause as the sheet does', () => {
    expect(clauseDeleteQuestion('').lead).toBe('This will delete “Untitled clause”.')
  })
})

// Replays SheetTitle's wiring: focus takes `was` from the name, each keystroke renames to
// titleToKeep (remembered as sent), and every name that arrives runs through titleWasAfter.
// Steps are keys typed, or { elsewhere } for a rename that lands from the agent or a re-read.
type TitleStep = string | { elsewhere: string }
function replayTitle(start: string, steps: TitleStep[]) {
  let name = start
  let was = start
  const sent = new Set<string>()
  const arrive = (next: string) => {
    name = next
    was = titleWasAfter(was, name, sent)
  }
  for (const step of steps) {
    if (typeof step !== 'string') arrive(step.elsewhere)
    else {
      const keep = titleToKeep(step, was)
      if (keep !== name) {
        sent.add(keep)
        arrive(keep)
      }
    }
  }
  return name
}

describe('titleWasAfter (obj-lb-playbook.rename.r.a-blank-name)', () => {
  it('a rename from elsewhere becomes the name an emptied title keeps', () => {
    expect(titleWasAfter('NDA', 'Mutual NDA', new Set())).toBe('Mutual NDA')
  })
  it('a name the field carried itself leaves the old one in place', () => {
    expect(titleWasAfter('NDA', 'NDA v2', new Set(['NDA v2']))).toBe('NDA')
  })
  it('agent renames while the title is focused, then it is emptied: the agent name stays', () => {
    expect(replayTitle('NDA', [{ elsewhere: 'Mutual NDA' }, ''])).toBe('Mutual NDA')
  })
  it('typed, then renamed elsewhere, then emptied: the newest saved name stays', () => {
    expect(replayTitle('NDA', ['NDA2', { elsewhere: 'Agent NDA' }, ''])).toBe('Agent NDA')
  })
  it('typed and then emptied with nothing from elsewhere: the name from entering stays', () => {
    expect(replayTitle('NDA', ['NDA 2', 'NDA', 'ND', ''])).toBe('NDA')
  })
  it('the save echoing back a typed name does not move the name an emptied title keeps', () => {
    expect(replayTitle('NDA', ['NDAx', { elsewhere: 'NDAx' }, ''])).toBe('NDA')
  })
})
