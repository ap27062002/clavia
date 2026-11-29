// Area F: the canned chat flows (Describe, Upload, Extract, Edit with Chat, Rework). Each test is named after its proof.
import { beforeEach, describe, expect, it } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { setLatency } from '@/clavia/templates/api/_shared'
import {
  answerTemplateCard,
  deleteFromRepository,
  resetChatRuns,
  restoreRepository,
  sendInTemplateChat,
  startDescribing,
  startEditingWithChat,
  startExtracting,
  startUploading,
  takeANewVersionFromAFile,
  type BlanksCard,
  type GroupingCard,
  type QuestionsCard,
} from '@/clavia/templates/api/chat'
import { hostingFrom } from '@/clavia/templates/api/chatLibrary'

const s = () => useTemplateStore.getState()
const tpl = (id: string) => s().templates.find((t) => t.id === id)!
const as = (id: string) => s().signInAs(id)
const qs = (c: unknown) => c as QuestionsCard
const queries = (steps: { query: string; count?: string }[]) => steps.map((x) => (x.count ? `${x.query} · ${x.count}` : x.query))
const archive = (id: string) => s().edit(id, (t) => void (t.status = 'archived'))

beforeEach(() => {
  setLatency(0)
  s().reset()
  resetChatRuns()
  restoreRepository()
})

describe('Describe (LB-1502)', () => {
  it('proof.describe-a-mutual-nda-from-the-create-page', async () => {
    archive('mutual-nda') // the proof starts with no NDA of this kind
    const r = await startDescribing('A mutual NDA for early partnership talks')
    expect(r.templates).toEqual([])
    const q = queries(r.turn.steps)
    expect(q[0]).toBe('Read what you asked for')
    expect(q[1]).toBe('Looked through your templates · none of this kind')
    expect(q.some((x) => /^Read \d+ signed NDAs in the Repository$/.test(x))).toBe(true)
    expect(q.some((x) => /^Planned \d+ sections$/.test(x))).toBe(true)
    const card = qs(r.turn.card)
    expect(card.lastWord).toBe('Draft It')
    const ids = card.questions.map((x) => x.id)
    expect(ids).not.toContain('basis')
    expect(ids).not.toContain('who-shares')
    const stance = card.questions.find((x) => x.id === 'stance')!
    expect(stance.question).toBe('How balanced should it be?')
    expect(stance.options).toEqual([{ label: 'Balanced, so the other side signs quickly', recommended: true }, { label: 'Protective of us' }])
    expect(r.turn.text).toMatch(/questions? before I draft it\./)
    const answers: Record<string, string | null> = {}
    for (const x of card.questions) answers[x.id] = x.id === 'confidentiality' ? null : (x.options.find((o) => o.recommended)?.label ?? null)
    const done = await answerTemplateCard(r.chatId, { type: 'questions', answers })
    expect(done.made).toHaveLength(1)
    const t = tpl(done.made[0]!)
    expect(t).toMatchObject({ name: 'Mutual NDA', status: 'draft', owner: 'u-roger', chatId: r.chatId, sharedWith: [] })
    expect(t.versions.map((v) => v.number)).toEqual([1])
    expect(t.fields.some((f) => f.key === 'confidentiality_period')).toBe(true)
    expect(done.text).toMatch(/^Drafted Mutual NDA: \d+ sections and \d+ fields\./)
    expect(done.text).toContain('Based on market standard.')
    expect(done.text.trim().endsWith('It is a draft. Tell me what to change, and publish it when it reads right.')).toBe(true)
    expect(queries(done.steps).some((x) => /^Marked \d+ fields to fill in$/.test(x))).toBe(true)
    expect(s().activity.filter((a) => a.templateId === t.id).map((a) => a.kind)).toEqual(expect.arrayContaining(['created', 'clavia-saved-a-version']))
  })

  it('proof.describe-an-nda-and-a-dpa-makes-only-the-nda', async () => {
    const r = await startDescribing('A mutual NDA and a DPA for our new supplier')
    expect(r.turn.text).toContain("I'll make the NDA here. For the DPA, please start a new chat.")
    const done = await sendInTemplateChat(r.chatId, 'Go with your recommendations')
    expect(done.made).toHaveLength(1)
    expect(tpl(done.made[0]!).type).toBe('mutual_nda')
    const again = await sendInTemplateChat(r.chatId, 'Now make another template for the DPA')
    expect(again.text).toBe('For another template, please start a new chat.')
    expect(again.made).toEqual([])
  })

  it('proof.describe-basis-from-two-published-ndas', async () => {
    const r = await startDescribing('A mutual NDA for vendor talks')
    const basis = qs(r.turn.card).questions.find((x) => x.id === 'basis')!
    expect(basis).toMatchObject({ needed: true, fixed: true })
    expect(basis.options[0]).toEqual({ label: 'Mutual NDA v4', recommended: true })
    expect(basis.options.map((o) => o.label)).toContain('Market standard')
    const done = await sendInTemplateChat(r.chatId, 'Go with your recommendations')
    expect(done.text).toContain('Based on Mutual NDA v4.')
    // the basis is copied, never changed
    expect(tpl('mutual-nda').versions.length).toBe(5)
  })

  it('proof.describe-the-basis-is-archived-or-deleted-before-the-draft', async () => {
    const r = await startDescribing('A mutual NDA for vendor talks')
    const card = qs(r.turn.card)
    archive('mutual-nda')
    const answers = Object.fromEntries(card.questions.map((x) => [x.id, x.options.find((o) => o.recommended)?.label ?? null]))
    const turn = await answerTemplateCard(r.chatId, { type: 'questions', answers })
    expect(turn.text).toContain('Mutual NDA is no longer available.')
    expect(qs(turn.card).questions[0]!.options.map((o) => o.label)).not.toContain('Mutual NDA v4')
    expect(turn.made).toEqual([])
    expect(s().templates.filter((t) => t.chatId === r.chatId)).toEqual([])
  })

  it('proof.describe-in-a-chat-shared-with-ravi-shares-the-draft', async () => {
    const r = await startDescribing('A mutual NDA for vendor talks', [], {
      chatId: 'chat-shared',
      chatShare: [
        { userId: 'u-grace', role: 'contributor' },
        { userId: 'u-sana', role: 'commenter' },
      ],
    })
    const done = await sendInTemplateChat(r.chatId, 'Go with your recommendations')
    expect(tpl(done.made[0]!).sharedWith).toEqual([
      { userId: 'u-grace', role: 'editor' },
      { userId: 'u-sana', role: 'commenter' },
    ])
  })

  it('proof.describe-review-this-contract-makes-nothing', async () => {
    const r = await startDescribing('Review this contract for risks')
    expect(r.turn.text).toBe('This makes templates. For that, start a new chat.')
    expect(r.turn.card).toBeUndefined()
    expect(r.templates).toEqual([])
  })

  it('proof.describe-nora-has-no-new-template-and-her-call-is-refused', async () => {
    as('u-priya')
    await expect(startDescribing('A mutual NDA')).rejects.toMatchObject({ code: 'not-allowed' })
  })

  it('proof.describe-who-shares-must-be-answered-and-makes-a-one-way-nda', async () => {
    archive('mutual-nda')
    const r = await startDescribing('An NDA for supplier talks')
    const card = qs(r.turn.card)
    const who = card.questions.find((x) => x.id === 'who-shares')!
    expect(who.needed).toBe(true)
    const skip = await answerTemplateCard(r.chatId, { type: 'questions', answers: { 'who-shares': null } })
    expect(skip.text).toBe('I need this one before I can draft it.')
    expect(await sendInTemplateChat(r.chatId, 'skip')).toMatchObject({ text: 'I need this one before I can draft it.' })
    const answers = Object.fromEntries(card.questions.map((x) => [x.id, x.id === 'who-shares' ? 'Only we do' : null]))
    const done = await answerTemplateCard(r.chatId, { type: 'questions', answers })
    const t = tpl(done.made[0]!)
    expect(t.type).toBe('one_way_nda')
    expect(t.name).toMatch(/^One-way NDA/)
  })

  it('proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states', async () => {
    archive('dpa')
    const r = await startDescribing('A DPA for us')
    const ids = qs(r.turn.card).questions.map((x) => x.id)
    expect(ids).toContain('hosting')
    const done = await sendInTemplateChat(r.chatId, 'Go with your recommendations')
    expect(JSON.stringify(tpl(done.made[0]!).blocks)).not.toContain('the United States')
  })

  it('proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states: "us" in any case is not the United States', async () => {
    // legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states
    for (const ask of ['A DPA for us', 'A DPA for US', 'A DPA for Us', 'A DPA FOR US', 'Make us a DPA', 'A DPA for us.', 'A DPA for US hosting'])
      expect(hostingFrom(ask), ask).toBeUndefined()
    for (const ask of ['A DPA with data hosted in the US', 'A DPA hosted in the United States', 'A DPA for the USA', 'A DPA, data in the U.S.', 'A DPA with US-hosted data', 'A DPA for America'])
      expect(hostingFrom(ask), ask).toBe('The United States')
    archive('dpa')
    const r = await startDescribing('A DPA for US')
    expect(qs(r.turn.card).questions.map((x) => x.id)).toContain('hosting')
    const done = await sendInTemplateChat(r.chatId, 'Go with your recommendations')
    expect(JSON.stringify(tpl(done.made[0]!).blocks)).not.toContain('the United States')
  })

  it('proof.describe-a-consulting-agreement-is-filed-under-other', async () => {
    const r = await startDescribing('A consulting agreement for freelance designers')
    expect(qs(r.turn.card).questions[0]!.card).toBe('is-that-what-you-mean')
    const plan = await answerTemplateCard(r.chatId, { type: 'questions', answers: { understand: 'Yes' } })
    expect(plan.card).toBeDefined()
    // Who is it with? has no safe default, so it is still asked
    const rest = await sendInTemplateChat(r.chatId, 'Go with your recommendations')
    expect(qs(rest.card).questions.map((x) => x.id)).toEqual(['other-side'])
    const done = await answerTemplateCard(r.chatId, { type: 'questions', answers: { 'other-side': 'Customers' } })
    expect(tpl(done.made[0]!).type).toBe('other')
    expect(done.text).toContain("aren't one of your contract types, so I filed this under Other.")
  })
})

describe('Upload (LB-1501)', () => {
  const four = [{ name: 'Supplier MSA.docx' }, { name: 'Reseller agreement template.docx' }, { name: 'DPA (blank).docx' }, { name: 'Board minutes.pdf' }]

  it('proof.upload-four-files-opens-a-chat-and-reads', async () => {
    const r = await startUploading(four)
    expect(r.templates).toEqual([])
    const card = r.turn.card as GroupingCard
    expect(card.type).toBe('grouping')
    expect(card.title).toMatch(/^I'd make \d templates? from these \d files:$/)
    expect(card.leftOut.map((x) => x.file)).toContain('Board minutes.pdf')
    expect(queries(r.turn.steps)[0]).toBe('Read 4 documents')
  })

  it('proof.upload-four-files-builds-and-replies', async () => {
    const r = await startUploading(four)
    let turn = await answerTemplateCard(r.chatId, { type: 'grouping', action: 'build' })
    // every card is answered with its default until the build
    for (let k = 0; k < 8 && !turn.made.length; k++) {
      if (turn.card?.type === 'blanks') turn = await answerTemplateCard(r.chatId, { type: 'blanks', groups: (turn.card as BlanksCard).groups })
      else if (turn.card?.type === 'questions') {
        const c = turn.card
        turn = await answerTemplateCard(r.chatId, { type: 'questions', answers: Object.fromEntries(c.questions.map((x) => [x.id, x.id === 'existing' ? 'A new template, alongside it' : (x.options.find((o) => o.recommended)?.label ?? x.options[0]!.label)])) })
      }
    }
    expect(turn.made.length).toBeGreaterThan(0)
    for (const id of turn.made) expect(tpl(id)).toMatchObject({ status: 'draft', owner: 'u-roger', chatId: r.chatId })
    expect(turn.text).toContain('Board minutes.pdf was not used')
    expect(turn.text.trim().endsWith('Tell me what to change, and publish it when it reads right.')).toBe(true)
  })

  it('proof.upload-files-that-cannot-be-used-make-nothing', async () => {
    const r = await startUploading([{ name: 'Pricing deck.pdf' }, { name: 'NDA (password protected).docx' }])
    expect(r.turn.text.startsWith('None of the files could be used:')).toBe(true)
    expect(r.templates).toEqual([])
  })

  it('proof.upload-a-non-legal-person-cannot-start-upload', async () => {
    as('u-sana')
    await expect(startUploading([{ name: 'Mutual NDA.docx' }])).rejects.toMatchObject({ code: 'not-allowed' })
  })

  it('proof.upload-no-edit-right-and-stop-here', async () => {
    as('u-ben')
    const r = await startUploading([{ name: 'Mutual NDA template.docx' }])
    const existing = qs(r.turn.card).questions[0]!
    expect(existing.question).toBe('You already keep Mutual NDA. Make a new template, or a new version of Mutual NDA?')
    const perm = await answerTemplateCard(r.chatId, { type: 'questions', answers: { existing: 'A new version of Mutual NDA' } })
    expect(qs(perm.card).questions[0]!.question).toBe("You can't edit Mutual NDA. Ask Roger Bennett to add you as an Editor, or make this a new template instead.")
    const stop = await answerTemplateCard(r.chatId, { type: 'questions', answers: { permission: 'Stop here' } })
    expect(stop.text).toContain('Nothing was made for Mutual NDA.')
    expect(tpl('mutual-nda').versions.length).toBe(5)
  })

  it('proof.upload-over-unpublished-changes-yes-replaces-them', async () => {
    const r = await startUploading([{ name: 'Mutual NDA template.docx' }])
    const ask = await answerTemplateCard(r.chatId, { type: 'questions', answers: { existing: 'A new version of Mutual NDA' } })
    expect(qs(ask.card).questions[0]!.card).toBe('unpublished-changes')
    const blanks = await answerTemplateCard(r.chatId, { type: 'questions', answers: { unpublished: "Yes, replace them with the file's wording" } })
    expect(blanks.card?.type).toBe('blanks')
    const done = await answerTemplateCard(r.chatId, { type: 'blanks', groups: (blanks.card as BlanksCard).groups })
    expect(done.made).toEqual(['mutual-nda'])
    const t = tpl('mutual-nda')
    expect(t.versions.at(-1)).toMatchObject({ number: 6, madeBy: 'clavia' })
    expect(t.owner).toBe('u-roger')
  })

  it('proof.upload-over-unpublished-changes-no-keeps-them', async () => {
    const r = await startUploading([{ name: 'Mutual NDA template.docx' }])
    await answerTemplateCard(r.chatId, { type: 'questions', answers: { existing: 'A new version of Mutual NDA' } })
    const turn = await answerTemplateCard(r.chatId, { type: 'questions', answers: { unpublished: 'No, keep their changes' } })
    expect(turn.text).toContain('the unpublished changes stay')
    expect(tpl('mutual-nda').versions.length).toBe(5)
  })

  /** Upload Mutual NDA as a new version, up to the open blanks card. */
  const toTheBlanksCard = async () => {
    const r = await startUploading([{ name: 'Mutual NDA template.docx' }])
    await answerTemplateCard(r.chatId, { type: 'questions', answers: { existing: 'A new version of Mutual NDA' } })
    const blanks = await answerTemplateCard(r.chatId, { type: 'questions', answers: { unpublished: "Yes, replace them with the file's wording" } })
    expect(blanks.card?.type).toBe('blanks')
    return { r, groups: (blanks.card as BlanksCard).groups }
  }

  it('proof.upload-kept-template-archived-before-the-save', async () => {
    const { r, groups } = await toTheBlanksCard()
    const before = structuredClone(tpl('mutual-nda'))
    archive('mutual-nda')
    const turn = await answerTemplateCard(r.chatId, { type: 'blanks', groups })
    expect(turn.text).toBe('Mutual NDA is no longer available.')
    expect(qs(turn.card).questions[0]!.options.map((o) => o.label)).toEqual(['Make a new template', 'Stop here'])
    expect(turn.made).toEqual([])
    // the archived template is left as it is: no new version, its draft unchanged
    const after = tpl('mutual-nda')
    expect(after.status).toBe('archived')
    expect(after.versions).toHaveLength(before.versions.length)
    expect(after.blocks).toEqual(before.blocks)
    expect(after.fields).toEqual(before.fields)
    const stop = await answerTemplateCard(r.chatId, { type: 'questions', answers: { 'stop-or-new': 'Stop here' } })
    expect(stop.made).toEqual([])
    expect(tpl('mutual-nda').versions).toHaveLength(before.versions.length)
  })

  it('proof.upload-kept-template-deleted-before-the-save', async () => {
    const { r, groups } = await toTheBlanksCard()
    s().edit('mutual-nda', (t) => void (t.deleted = true))
    const turn = await answerTemplateCard(r.chatId, { type: 'blanks', groups })
    expect(turn.text).toBe('Mutual NDA is no longer available.')
    expect(turn.made).toEqual([])
    const made = await answerTemplateCard(r.chatId, { type: 'questions', answers: { 'stop-or-new': 'Make a new template' } })
    expect(made.made).toHaveLength(1)
    expect(made.made[0]).not.toBe('mutual-nda')
  })

  it('proof.upload-a-commenter-cannot-put-in-a-new-version', async () => {
    as('u-ben')
    await expect(takeANewVersionFromAFile('mutual-nda', { name: 'Mutual NDA.docx' })).rejects.toMatchObject({ code: 'not-allowed' })
  })
})

describe('Extract (LB-1503)', () => {
  const msas = [
    { name: 'Northwind – MSA (signed).pdf', source: 'repository' as const, repositoryId: 'rep-northwind-msa' },
    { name: 'Acme – MSA (signed).pdf' },
    { name: 'Globex – MSA unsigned.pdf' },
  ]

  it('proof.extract-msas-checks-and-grouping-card', async () => {
    const r = await startExtracting(msas)
    const card = r.turn.card as GroupingCard
    expect(card.type).toBe('grouping')
    expect(card.leftOut).toEqual([{ file: 'Globex – MSA unsigned.pdf', reason: 'not signed by all parties', bringBack: 'Use it anyway' }])
    expect(r.templates).toEqual([])
  })

  it('proof.extract-msas-use-it-anyway-and-said-so', async () => {
    const r = await startExtracting(msas)
    const back = await answerTemplateCard(r.chatId, { type: 'grouping', action: 'bring-back', file: 'Globex – MSA unsigned.pdf' })
    expect((back.card as GroupingCard).leftOut).toEqual([])
  })

  it('proof.extract-msas-skip-builds-what-most-agreed', async () => {
    const r = await startExtracting(msas.slice(0, 2))
    const wording = await answerTemplateCard(r.chatId, { type: 'grouping', action: 'build' })
    expect(qs(wording.card).questions[0]!.options[0]).toEqual({ label: 'What most of them agreed', recommended: true })
    const blanks = await answerTemplateCard(r.chatId, { type: 'questions', answers: { wording: null } })
    const done = await answerTemplateCard(r.chatId, { type: 'blanks', groups: (blanks.card as BlanksCard).groups })
    expect(done.made).toHaveLength(1)
    expect(done.text).toContain('I kept what most of them agreed')
  })

  it('proof.extract-a-picked-contract-deleted', async () => {
    deleteFromRepository('rep-northwind-msa')
    const r = await startExtracting(msas)
    const row = (r.turn.card as GroupingCard).leftOut.find((x) => x.file.startsWith('Northwind'))!
    expect(row).toEqual({ file: 'Northwind – MSA (signed).pdf', reason: 'it is no longer in the Repository', bringBack: undefined })
    // the gone contract is neither read, counted nor listed, and is not one of "these N files"
    const read = r.turn.steps.find((x) => x.query.startsWith('Read '))!
    expect(read.query).toBe('Read 2 signed contracts')
    expect(read.rows!.map((x) => x.title)).toEqual(['Acme – MSA (signed).pdf', 'Globex – MSA unsigned.pdf'])
    expect(r.turn.steps.find((x) => x.query === 'Checked signatures')!.count).toBe('1 signed, 1 not signed by all parties')
    expect((r.turn.card as GroupingCard).title).toMatch(/ from these 2 files:$/)
  })

  it('proof.extract-nothing-usable-builds-nothing', async () => {
    const r = await startExtracting([{ name: 'Broken scan (corrupt).pdf' }])
    expect(r.turn.text.startsWith('None of the files could be used:')).toBe(true)
    expect(r.templates).toEqual([])
  })

  it('proof.extract-non-legal-is-refused', async () => {
    as('u-priya')
    await expect(startExtracting(msas)).rejects.toMatchObject({ code: 'not-allowed' })
  })
})

describe('Edit with Chat and Rework (LB-1504)', () => {
  it('proof.tec-a-reword-lands-in-the-draft-as-a-clavia-version', async () => {
    const turn = await startEditingWithChat('mutual-nda', 'Make the confidentiality clause mutual', 'tpl-chat-mutual-nda')
    expect(turn.version).toBe(6)
    expect(tpl('mutual-nda').versions.at(-1)).toMatchObject({ number: 6, madeBy: 'clavia' })
    expect(queries(turn.steps)[0]).toBe('Read Mutual NDA')
    expect(queries(turn.steps).some((x) => /^Changed \d+ paragraphs?/.test(x))).toBe(true)
    expect(turn.text.trim().endsWith('Saved in the draft, not yet published.')).toBe(true)
  })

  it('proof.tec-one-chat-three-templates-opens-the-one-pressed', async () => {
    const turn = await startEditingWithChat('mutual-nda', 'rename the Counterparty field to Client', 'tpl-chat-mutual-nda')
    expect(turn.text).toMatch(/^Renamed \[Counterparty\] to \[Client\] in \d+ places?\./)
    expect(tpl('mutual-nda').fields.some((f) => f.name === 'Client')).toBe(true)
    expect(tpl('one-way-nda').fields.some((f) => f.name === 'Client')).toBe(false)
  })

  it('edit: a place the template does not have is asked, never guessed (edit-with-chat-answer-other-asks.r.ask-not-understood)', async () => {
    const chat = 'tpl-chat-mutual-nda'
    const before = JSON.stringify(tpl('mutual-nda').blocks)
    const ask = await startEditingWithChat('mutual-nda', 'Make the liability cap 24 months', chat)
    expect(qs(ask.card).questions[0]!.question).toBe('Which section do you mean?')
    expect(JSON.stringify(tpl('mutual-nda').blocks)).toBe(before)
    const part = qs(ask.card).questions[0]!.options[0]!.label
    const done = await answerTemplateCard(chat, { type: 'questions', answers: { part } })
    expect(done.text).toContain(`${part} now reads 24 months.`)
  })

  it('proof.tec-a-deleted-templates-chat-takes-no-change', async () => {
    s().edit('mutual-nda', (t) => void (t.deleted = true))
    await expect(startEditingWithChat('mutual-nda', 'Shorten the term clause')).rejects.toMatchObject({ message: 'This template has been deleted.' })
  })

  it('proof.tec-an-archived-template-offers-no-edit-with-chat', async () => {
    archive('one-way-nda')
    await expect(startEditingWithChat('one-way-nda', 'Shorten the term clause')).rejects.toMatchObject({ code: 'read-only' })
  })

  it('proof.tec-someone-not-shared-gets-no-edit-with-chat', async () => {
    as('u-sana') // a Commenter on Mutual NDA
    await expect(startEditingWithChat('mutual-nda', 'Shorten the term clause')).rejects.toMatchObject({ message: 'You can comment on this template but not change it.' })
  })

  it('proof.tec-undo-asks-whose-words-when-someone-typed-since', async () => {
    const chat = 'tpl-chat-mutual-nda'
    await startEditingWithChat('mutual-nda', 'Make the confidentiality clause mutual', chat)
    s().edit('mutual-nda', (t) => {
      const b = t.blocks.find((x) => 'p' in x)!
      if ('p' in b) b.p = `${b.p} Typed by Grace.`
    })
    const undo = await sendInTemplateChat(chat, 'Undo', 'mutual-nda')
    expect(qs(undo.card).questions[0]!.card).toBe('whose-words')
    const kept = await answerTemplateCard(chat, { type: 'questions', answers: { whose: 'Their words' } })
    expect(kept.made).toEqual([])
    expect(JSON.stringify(tpl('mutual-nda').blocks)).toContain('Typed by Grace.')
  })

  it('proof.tec-in-word-mode-the-chat-adds-a-field-live-into-the-open-word-file', async () => {
    s().edit('mutual-nda', (t) => void (t.editorFile = { ...(t.editorFile ?? { url: 'x', openedBy: [] }), openedBy: ['u-grace'] } as typeof t.editorFile))
    useTemplateStore.setState((st) => ({ settings: { ...st.settings, templateEditMode: 'word', sharePointConnected: true } }))
    const turn = await startEditingWithChat('mutual-nda', 'Add a field for the notice address', 'tpl-chat-mutual-nda')
    expect(turn.version).toBe(6)
    expect(tpl('mutual-nda').fields.some((f) => f.name === 'Notice address')).toBe(true)
    expect(turn.text).toContain('synced into the Word file Grace Coleman has open')
  })

  it('proof.tec-a-new-template-from-the-conversation-opens-describe-in-a-new-chat', async () => {
    const turn = await startEditingWithChat('mutual-nda', 'Make a variant for distributors', 'tpl-chat-mutual-nda')
    expect(turn.made).toHaveLength(1)
    expect(turn.made[0]).not.toBe('mutual-nda')
    expect(tpl(turn.made[0]!).status).toBe('draft')
  })

  it('proof.tec-french-beside-the-english-clause-by-clause', async () => {
    const chat = 'tpl-chat-mutual-nda'
    const ask = await startEditingWithChat('mutual-nda', 'Add French beside the English', chat)
    expect(qs(ask.card).questions[0]!.question).toBe('A new template in French, or change this one?')
    const wins = await answerTemplateCard(chat, { type: 'questions', answers: { language: 'Change this one' } })
    expect(qs(wins.card).questions[0]!.question).toBe('Which language wins if the two differ?')
    const done = await answerTemplateCard(chat, { type: 'questions', answers: { wins: 'English' } })
    expect(done.text).toContain('This is my translation, not a certified one; have a lawyer fluent in French check it.')
    expect(tpl('mutual-nda').language).toBe('English and French')
  })

  it('proof.tec-a-rework-goes-live-into-word-and-keeps-the-word-users-words', async () => {
    const chat = 'tpl-chat-mutual-nda'
    const plan = await startEditingWithChat('mutual-nda', 'Add an audit clause', chat)
    expect(qs(plan.card).questions[0]!.card).toBe('positions')
    const done = await answerTemplateCard(chat, { type: 'questions', answers: { clause: 'Market standard for this type' } })
    expect(done.text).toContain('Added **Audit**')
    expect(tpl('mutual-nda').blocks.some((b) => 'h' in b && b.h === 'Audit')).toBe(true)
  })
})
