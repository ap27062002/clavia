import { describe, expect, it } from 'vitest'
import { NOBODY_YET, accessSummary, composerEventsFor, deleteWording, firstPlaceholder, libraryRows, offerEligible, savedOf, toPrompt, type Prompt } from './prompts'

const p = (id: string, extra: Partial<Prompt> = {}): Prompt => ({
  id,
  name: id,
  body: '',
  kind: 'own',
  scope: 'ME',
  isOwner: true,
  canEdit: true,
  canDelete: true,
  pinned: false,
  updatedAt: 1,
  ...extra,
})

describe('firstPlaceholder', () => {
  it('selects the first [placeholder], brackets included', () => {
    const body = 'Review this NDA for [Counterparty] under [Law].'
    expect(firstPlaceholder(body)).toEqual({ from: 20, to: 34 })
    expect(body.slice(20, 34)).toBe('[Counterparty]')
  })
  it('is null when there is none, or only an empty pair', () => {
    expect(firstPlaceholder('No blanks here.')).toBeNull()
    expect(firstPlaceholder('Odd [] pair')).toBeNull()
  })
  it('does not reach across lines', () => {
    expect(firstPlaceholder('a [b\nc] d [e]')).toEqual({ from: 10, to: 13 })
  })
})

describe('offerEligible', () => {
  it('needs 22 characters and 4 words', () => {
    expect(offerEligible('thanks')).toBe(false)
    // 22+ characters but three words
    expect(offerEligible('indemnification limitations considered')).toBe(false)
    // four words, under 22 characters
    expect(offerEligible('is it ok to sign')).toBe(false)
    expect(offerEligible('Review the Acme renewal for risky clauses')).toBe(true)
  })
  it('counts the trimmed words', () => {
    expect(offerEligible('   a b c d e f g h i j k l   ')).toBe(true)
    expect(offerEligible('   a   b   c   ')).toBe(false)
  })
})

describe('accessSummary', () => {
  it('reads each scope', () => {
    expect(accessSummary('ME', [{ name: 'Tom' }])).toBe('Only you can use it')
    expect(accessSummary('EVERYONE', [], 'Acme Legal')).toBe('Everyone at Acme Legal can use it')
    expect(accessSummary('EVERYONE', [])).toBe('Everyone at the workspace can use it')
  })
  it('says Restricted with nobody plainly', () => {
    expect(accessSummary('RESTRICTED', [])).toBe(NOBODY_YET)
    expect(NOBODY_YET).toBe('Nobody yet - choose who')
  })
  it('names one, two, then counts the rest', () => {
    expect(accessSummary('RESTRICTED', [{ name: 'Tom' }])).toBe('You and Tom can use it')
    expect(accessSummary('RESTRICTED', [{ name: 'Tom' }, { name: 'Priya' }])).toBe('You, Tom and Priya can use it')
    expect(accessSummary('RESTRICTED', [{ name: 'Tom' }, { name: 'Priya' }, { name: 'Ana' }])).toBe('You, Tom and 2 others can use it')
  })
})

describe('libraryRows', () => {
  it('keeps pinned above in the server order and the rest below', () => {
    const rows = libraryRows([{ pinned: [p('b', { pinned: true }), p('a', { pinned: true })], rest: [p('c'), p('d')] }])
    expect(rows.pinned.map((x) => x.id)).toEqual(['b', 'a'])
    expect(rows.rest.map((x) => x.id)).toEqual(['c', 'd'])
  })
  it('shows a row once, pinned, across pages', () => {
    const rows = libraryRows([
      { pinned: [p('a', { pinned: true })], rest: [p('c')] },
      { pinned: [p('a', { pinned: true })], rest: [p('a', { pinned: true }), p('c'), p('e')] },
    ])
    expect(rows.pinned.map((x) => x.id)).toEqual(['a'])
    expect(rows.rest.map((x) => x.id)).toEqual(['c', 'e'])
  })
  it('is empty with no pages', () => {
    expect(libraryRows([])).toEqual({ pinned: [], rest: [] })
  })
})

describe('toPrompt', () => {
  it('reads a List row as the ledger gives it', () => {
    const row = toPrompt({
      id: 'e_1',
      name: 'NDA first pass',
      body: 'My NDA first pass for [Counterparty].',
      kind: 'own',
      scope: 'EVERYONE',
      isOwner: false,
      canEdit: false,
      canDelete: true,
      pinned: false,
      replacesId: 'e_0',
      updatedAt: 1796025659737,
    })
    expect(row).toMatchObject({ id: 'e_1', kind: 'own', scope: 'EVERYONE', isOwner: false, canEdit: false, replacesId: 'e_0', updatedAt: 1796025659737 })
    expect(row).not.toHaveProperty('people')
  })
  it('drops a row with no id, and reads an unknown scope as Only me', () => {
    expect(toPrompt({ name: 'x' })).toBeNull()
    expect(toPrompt({ id: 'e', scope: 'odd', people: ['1', 2] })).toMatchObject({ scope: 'ME', people: ['1', '2'], kind: 'own' })
  })
})

describe('deleteWording', () => {
  it('words an own prompt as permanent and any other as off your shelf only, as the prototype does', () => {
    const own = deleteWording({ name: 'Acme renewal check', isOwner: true })
    const house = deleteWording({ name: 'NDA first pass', isOwner: false })
    expect(own.title).toBe('Delete “Acme renewal check”?')
    expect(own.lead).toBe('It goes off your shelf for good. This cannot be undone.')
    expect(house.lead).toBe('It goes off your shelf. It stays with everyone else.')
    expect(own.action).toBe('Delete prompt')
    expect(house.done).toBe('“NDA first pass” removed from your prompts.')
  })
})

describe('composerEventsFor', () => {
  it('names the library events the way LB | Composer Event knows them', () => {
    expect(composerEventsFor('prompt_used')).toEqual(['prompt_use'])
    expect(composerEventsFor('prompt_offer_dismissed')).toEqual(['offer_dismiss'])
    expect(composerEventsFor('prompt_pinned')).toEqual([])
  })
  it('counts a save to anyone but the owner as a share too', () => {
    expect(composerEventsFor('prompt_saved', { scope: 'ME' })).toEqual(['prompt_save'])
    expect(composerEventsFor('prompt_saved', { scope: 'EVERYONE' })).toEqual(['prompt_save', 'prompt_share'])
  })
})

describe('savedOf', () => {
  it('reads the saved name and the saved prompt from Save\'s answer', () => {
    const a = savedOf({ id: 'p9', name: 'Review an NDA', body: 'Review the NDA', scope: 'RESTRICTED', people: ['u2'], isOwner: true }, '')
    expect(a.name).toBe('Review an NDA')
    expect(a.prompt).toMatchObject({ id: 'p9', scope: 'RESTRICTED', people: ['u2'], isOwner: true })
  })
  it('falls back to the name sent, and gives no prompt for an answer with no id', () => {
    expect(savedOf(undefined, 'Mine')).toEqual({ name: 'Mine', prompt: null })
    expect(savedOf({ name: '' }, 'Mine')).toEqual({ name: 'Mine', prompt: null })
  })
})
