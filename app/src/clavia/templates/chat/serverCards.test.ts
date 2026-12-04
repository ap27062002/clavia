// LB-1556: the cards a template flow's server posts (Legal Template | Card, uacode 6b0c847b91f33f70ab72970d) read back
// from the conversation and turned into the props of the cards the app draws. The messages below are shaped as the
// card automation's `previewDetails` (canvas legal_template, props {fileName, pageInputs}).
import { describe, expect, it } from 'vitest'
import { ANSWERING_MS, ANSWERING_TRIES, SETTLE_MS, anchorOf, appliedCountsOf, appliedLine, appliedMessage, appliedOf, applyRowsOf, countsOf, foldsOf, isApplyWords, applyTargetOf, blanksGroupOf, chatTemplatesOf, groupingAnswer, groupingCardOf, MADE_CARD_SUB, madeCardsOf, mergeMessages, OLDER_PAGES, readAgainIn, readOlderPages, serverCardsOf, toOpenBeside, waitingOf, type ReadMessage } from '@/clavia/templates/chat/serverCards'
import { chatOfRoute, editServerChatId, filesToSend, firstText, runtimeContextOf, serverChatId } from '@/clavia/templates/chat/serverChat'

const card = (at: number, fileName: string, pageInputs: Record<string, unknown>, id = `m${at}`): ReadMessage => ({
  messageId: id,
  messageType: 'Bot',
  createdTime: at,
  previewDetails: {
    canvas: { type: 'legal_template', props: { fileName, pageInputs } },
    thumbnail: { type: 'card', display: 'inline', props: { title: fileName, description: '', pageInputs } },
  },
})
const person = (at: number): ReadMessage => ({ messageId: `p${at}`, messageType: 'Fan', createdTime: at })

const ROWS = [
  { name: 'Counterparty', key: '', example: 'e.g. Northwind Ltd', find: ['Acme Holdings Ltd', 'Acme'], on: true, group: 'A', marked: false, count: 3, also: ['Globex plc'] },
  { name: 'Notice period', key: '', example: 'e.g. 30 days', find: ['30 days'], on: false, group: 'B', marked: false, count: 1, also: [] },
  { name: 'Effective Date', key: '', example: '', find: [], on: true, marked: true },
]
const placeholders = (at: number, artifactId = 'doc_1') =>
  card(at, 'Mutual NDA', { kind: 'placeholders', templateId: '', templateKey: '', artifactId, version: 0, rows: ROWS, target: { mode: 'new', draftName: 'Mutual NDA', how: { file: 'Acme NDA.docx' } } })

describe('serverCardsOf: the template cards in a conversation', () => {
  it('reads each kind and leaves every other message out, oldest first', () => {
    const msgs: ReadMessage[] = [
      card(30, 'Mutual NDA', { kind: 'template', templateKey: 'tpl-abc', artifactId: 'doc_1', version: 1 }),
      person(5),
      { messageId: 'x', createdTime: 6, previewDetails: { canvas: { type: 'playbook_viewer', props: {} } } },
      placeholders(20),
      card(10, 'Build these', { kind: 'grouping', groups: [], leftOut: [], mode: 'extract', message: "I'd make 1 template from these 2 files:" }),
    ]
    const got = serverCardsOf(msgs)
    expect(got.map((c) => c.kind)).toEqual(['grouping', 'placeholders', 'template'])
    expect(got[2]).toMatchObject({ kind: 'template', templateKey: 'tpl-abc', version: 1, title: 'Mutual NDA' })
    expect(got[1]).toMatchObject({ kind: 'placeholders', artifactId: 'doc_1', target: { mode: 'new' } })
  })
})

describe('waitingOf: what waits for the person', () => {
  it('a placeholders card waits until a template card names its doc', () => {
    expect(waitingOf([placeholders(10)]).blanks).toHaveLength(1)
    const applied = waitingOf([placeholders(10), card(20, 'Mutual NDA', { kind: 'template', templateKey: 'tpl-abc', artifactId: 'doc_1', version: 1 })])
    expect(applied.blanks).toHaveLength(0)
    expect(applied.made?.templateKey).toBe('tpl-abc')
  })
  it('a card this screen applied stops waiting before the conversation is read again', () => {
    expect(waitingOf([placeholders(10)], new Set(['doc_1'])).blanks).toHaveLength(0)
  })
  it('several templates: one card each, all waiting', () => {
    expect(waitingOf([placeholders(10, 'doc_1'), placeholders(11, 'doc_2')]).blanks.map((c) => c.artifactId)).toEqual(['doc_1', 'doc_2'])
  })
  it('the grouping card waits until the person answers anything after it, and only the newest', () => {
    const g1 = card(10, 'Build these', { kind: 'grouping', groups: [], leftOut: [], message: 'first' })
    const g2 = card(30, 'Build these', { kind: 'grouping', groups: [], leftOut: [], message: 'second' })
    expect(waitingOf([g1]).grouping?.message).toBe('first')
    expect(waitingOf([g1, person(20)]).grouping).toBeUndefined()
    expect(waitingOf([g1, person(20), g2]).grouping?.message).toBe('second')
  })
})

describe('readAgainIn: when the conversation is read again', () => {
  const t0 = { answering: 0, settle: 0 }
  const words = { messageId: 'b', messageType: 'Bot', createdTime: 5 }
  it('while Clavia answers, the newest message is the person’s, or the read answered none', () => {
    expect(readAgainIn({ messages: [words], generating: true }, 0, t0)).toEqual({ ms: ANSWERING_MS, answering: true })
    expect(readAgainIn({ messages: [words, person(9)] }, 0, t0)).toEqual({ ms: ANSWERING_MS, answering: true })
    expect(readAgainIn({ messages: [] }, 0, t0)).toEqual({ ms: ANSWERING_MS, answering: true })
    expect(readAgainIn({ messages: [] }, 0, { answering: ANSWERING_TRIES, settle: 0 })).toBeUndefined()
  })
  it('an answer with no new card is read a couple more times; a new card stops it', () => {
    expect(readAgainIn({ messages: [person(1), words] }, 0, t0)).toEqual({ ms: SETTLE_MS[0], answering: false })
    expect(readAgainIn({ messages: [person(1), words] }, 0, { answering: 0, settle: 1 })).toEqual({ ms: SETTLE_MS[1], answering: false })
    expect(readAgainIn({ messages: [person(1), words] }, 0, { answering: 0, settle: 2 })).toBeUndefined()
    expect(readAgainIn({ messages: [person(1), words, placeholders(6)] }, 0, t0)).toBeUndefined()
    // a card that was there before the turn ended is not a new one
    expect(readAgainIn({ messages: [placeholders(0), person(1), words] }, 1, t0)).toEqual({ ms: SETTLE_MS[0], answering: false })
  })
})

describe('blanksGroupOf: a placeholders card as the blanks card draws it', () => {
  it('shows the file’s own text, the name, the tick, N× and +N; a marked blank reads as its name', () => {
    const c = serverCardsOf([placeholders(10)])[0]!
    if (c.kind !== 'placeholders') throw new Error('kind')
    const g = blanksGroupOf(c)
    expect(g).toMatchObject({ id: 'doc_1', template: 'Mutual NDA' })
    expect(g.rows).toEqual([
      { id: 'r0', value: 'Acme Holdings Ltd', name: 'Counterparty', ticked: true, count: 3, more: ['Globex plc'] },
      { id: 'r1', value: '30 days', name: 'Notice period', ticked: false },
      { id: 'r2', value: 'Effective Date', name: 'Effective Date', ticked: true, marked: true },
    ])
    // the example is made up and never shown as a value (legal-template-field.r.an-example-is-never-a-deal-value)
    expect(JSON.stringify(g.rows)).not.toContain('Northwind')
  })
})

describe('blanksGroupOf: a value reads as the document does', () => {
  it('drops the markdown escapes the server keeps in find, and Apply still sends find as given', () => {
    const c = serverCardsOf([placeholders(10)])[0]!
    if (c.kind !== 'placeholders') throw new Error('kind')
    const card = { ...c, rows: [{ ...c.rows[0]!, find: ['\\[Effective date\\]'], also: ['\\[Start date\\]'] }] }
    const g = blanksGroupOf(card)
    expect(g.rows[0]).toMatchObject({ value: '[Effective date]', more: ['[Start date]'] })
    expect(applyRowsOf(card, g)[0]!.find).toEqual(['\\[Effective date\\]'])
  })
})

// LB-2139 (conv.template-drafting.r.how-the-name-is-set): a new template is named by its type's short name and
// "Template"; a taken name gets its number on the server (uniqueName). Other, an unknown type and a new version keep the
// name the server gave.
const typed = (at: number, artifactId: string, target: Record<string, unknown>) =>
  card(at, 'Acme MSA v3', { kind: 'placeholders', artifactId, rows: ROWS, target: { mode: 'new', draftName: 'Acme MSA v3', ...target } })

describe('a new template is named by its type (LB-2139)', () => {
  const one = (m: ReadMessage) => {
    const c = serverCardsOf([m])[0]!
    if (c.kind !== 'placeholders') throw new Error('kind')
    return c
  }
  it('the blanks card heads its group with the type and "Template", and Apply sends that name', () => {
    const c = one(typed(10, 'doc_1', { type: 'msa' }))
    expect(blanksGroupOf(c).template).toBe('MSA Template')
    expect(applyTargetOf(c)).toEqual({ mode: 'new', draftName: 'MSA Template', type: 'msa' })
  })
  it('every known type has its short name', () => {
    const names = ['mutual_nda', 'one_way_nda', 'msa', 'dpa', 'sow', 'order_form', 'notice_of_non_renewal'].map((type) => applyTargetOf(one(typed(10, 'doc_1', { type }))).draftName)
    expect(names).toEqual(['Mutual NDA Template', 'One-way NDA Template', 'MSA Template', 'DPA Template', 'SoW Template', 'Order Form Template', 'Notice of Non-renewal Template'])
  })
  it('Other, an unknown type or no type keeps the name the server gave', () => {
    for (const type of ['other', 'tenancy', undefined]) {
      const c = one(typed(10, 'doc_1', type ? { type } : {}))
      expect(blanksGroupOf(c).template).toBe('Acme MSA v3')
      expect(applyTargetOf(c).draftName).toBe('Acme MSA v3')
    }
  })
  it('a new version of a kept template keeps its name, and its card keeps its own heading', () => {
    const c = one(typed(10, 'doc_1', { mode: 'version', type: 'msa', templateKey: 'tpl-k', templateName: 'Services MSA', draftName: 'Services MSA draft' }))
    // Apply sends the target back as the server gave it: no type name over a kept template's
    expect(applyTargetOf(c)).toEqual({ mode: 'version', type: 'msa', templateKey: 'tpl-k', templateName: 'Services MSA', draftName: 'Services MSA draft' })
    // the blanks card is headed by the card's title, as before LB-2139, not by the target's draftName
    expect(blanksGroupOf(c).template).toBe('Acme MSA v3')
  })
  it('Other heads the card with its title, and Apply sends the draftName the server gave', () => {
    const c = one(typed(10, 'doc_1', { type: 'other', draftName: 'Reseller Agreement' }))
    expect(blanksGroupOf(c).template).toBe('Acme MSA v3')
    expect(applyTargetOf(c).draftName).toBe('Reseller Agreement')
  })
  it('the grouping card names each template by its type; an Other one keeps its name', () => {
    const [c] = serverCardsOf([
      card(10, 'Build these', {
        kind: 'grouping',
        mode: 'upload',
        message: "I'd make 3 templates from these 3 files:",
        groups: [
          { name: 'Acme MSA (US)', type: 'msa', typeLabel: 'MSA', files: ['Acme MSA (US).docx'] },
          { name: 'Acme MSA (UK)', type: 'msa', typeLabel: 'MSA', files: ['Acme MSA (UK).docx'] },
          { name: 'Reseller Agreement', type: 'other', typeLabel: 'Other', files: ['Reseller Agreement.docx'] },
        ],
        leftOut: [],
      }),
    ])
    if (c?.kind !== 'grouping') throw new Error('kind')
    expect(groupingCardOf(c).groups.map((g) => g.name)).toEqual(['MSA Template', 'MSA Template', 'Reseller Agreement'])
  })
})

describe('applyRowsOf: what Apply sends back', () => {
  it('each proposed row as proposed, with the person’s name and tick; an added row finds the words typed', () => {
    const c = serverCardsOf([placeholders(10)])[0]!
    if (c.kind !== 'placeholders') throw new Error('kind')
    const g = blanksGroupOf(c)
    const edited = {
      ...g,
      rows: [{ ...g.rows[0]!, name: 'Other party ' }, { ...g.rows[1]!, ticked: true }, g.rows[2]!, { id: 'add-1', value: 'London', name: 'City', ticked: true }],
    }
    const rows = applyRowsOf(c, edited)
    expect(rows[0]).toEqual({ ...ROWS[0], name: 'Other party' })
    expect(rows[1]).toEqual({ ...ROWS[1], on: true })
    expect(rows[2]).toEqual(ROWS[2])
    expect(rows[3]).toEqual({ name: 'City', example: '', find: ['London'], on: true })
  })
  it('an emptied name keeps the proposed one', () => {
    const c = serverCardsOf([placeholders(10)])[0]!
    if (c.kind !== 'placeholders') throw new Error('kind')
    const g = blanksGroupOf(c)
    expect(applyRowsOf(c, { ...g, rows: [{ ...g.rows[0]!, name: '  ' }] })[0]!.name).toBe('Counterparty')
  })
})

describe('groupingCardOf: the grouping card', () => {
  it('names each template with its files and note, and each left-out file with its reason and its way back', () => {
    const [c] = serverCardsOf([
      card(10, 'Build these', {
        kind: 'grouping',
        mode: 'extract',
        message: "I'd make 2 templates from these 4 files:",
        groups: [
          { name: 'Mutual NDA', typeLabel: 'Mutual NDA', files: ['a.pdf', 'b.pdf'], note: 'b.pdf is the same as a.pdf', sources: [{ name: 'a.pdf' }] },
          { name: '', typeLabel: 'MSA', files: ['c.docx · Agreement 2'] },
        ],
        leftOut: [
          { file: 'd.pdf', reason: 'it is not signed by every party', bringBack: 'use-it-anyway' },
          { file: 'e.pdf', reason: 'it is not a contract', bringBack: 'none' },
          { file: 'f.pdf', part: 'Amendment 1', reason: "I couldn't tell which contract it changes", bringBack: 'choose-contract' },
        ],
      }),
    ])
    if (c?.kind !== 'grouping') throw new Error('kind')
    expect(groupingCardOf(c)).toEqual({
      type: 'grouping',
      title: "I'd make 2 templates from these 4 files:",
      groups: [
        { id: 'g0', name: 'Mutual NDA', files: ['a.pdf', 'b.pdf'], note: 'b.pdf is the same as a.pdf' },
        { id: 'g1', name: 'MSA', files: ['c.docx · Agreement 2'] },
      ],
      leftOut: [
        { file: 'd.pdf', reason: 'it is not signed by every party', bringBack: 'Use it anyway' },
        { file: 'e.pdf', reason: 'it is not a contract' },
        { file: 'f.pdf · Amendment 1', reason: "I couldn't tell which contract it changes", bringBack: 'Choose contract' },
      ],
    })
  })
  it('its buttons are the person’s answers', () => {
    expect(groupingAnswer({ build: true })).toBe('Build these')
    expect(groupingAnswer({ bringBack: 'Use it anyway', file: 'd.pdf' })).toBe('Use it anyway: d.pdf')
  })
})

describe('serverChat: the route, the runtime context and the first message', () => {
  it('a flow chat says its flow, an edit chat its template', () => {
    expect(chatOfRoute(serverChatId('upload'))).toEqual({ flow: 'upload' })
    expect(chatOfRoute(editServerChatId('tpl-abc'))).toEqual({ templateKey: 'tpl-abc' })
    expect(chatOfRoute('tpl-ses-nope')).toBeUndefined()
    expect(chatOfRoute('tpl-chat-1')).toBeUndefined()
    expect(runtimeContextOf({ flow: 'extract' })).toEqual({ templateChat: 'extract' })
    expect(runtimeContextOf({ templateKey: 'tpl-abc' })).toEqual({ templateKey: 'tpl-abc' })
  })
  it('the first message is the note, else the flow’s own words', () => {
    expect(firstText('upload', '  Keep governing law as a field ', 2)).toBe('Keep governing law as a field')
    expect(firstText('upload', '', 1)).toBe('Turn this into a template.')
    expect(firstText('upload', '', 3)).toBe('Turn these 3 documents into templates.')
    expect(firstText('extract', '', 1)).toBe('Build a template from this signed contract.')
    expect(firstText('extract', '', 2)).toBe('Build templates from these 2 signed contracts.')
  })
  it('only the computer’s files go up; an Upload rename names the file, an Extract rename does not', () => {
    const f = new File(['x'], 'Acme NDA.docx', { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' })
    const picked = [{ name: f.name, source: 'computer' as const, file: f, label: 'Mutual NDA' }, { name: 'Repo.pdf', source: 'repository' as const, repositoryId: 'r1' }]
    expect(filesToSend('upload', picked).map((x) => x.name)).toEqual(['Mutual_NDA.docx'])
    expect(filesToSend('extract', picked).map((x) => x.name)).toEqual(['Acme_NDA.docx'])
  })
})

// LB-2019, LB-1994: the template cards drawn in the thread, and which one opens beside the chat
describe('template cards and the one beside the chat', () => {
  const made = (at: number, key: string) => card(at, key.toUpperCase(), { kind: 'template', templateKey: key, artifactId: `doc-${key}`, version: 1 })
  const none = new Set<string>()

  it('lists one card per template made, oldest first, with the book\'s second line', () => {
    expect(madeCardsOf([made(21, 'b'), person(1), made(20, 'a'), card(5, 'x', { kind: 'grouping', groups: [], leftOut: [] })]).map((c) => c.templateKey)).toEqual(['a', 'b'])
    expect(MADE_CARD_SUB).toBe('Template · Draft')
  })

  it('a reply of this visit that made several templates opens the first of them', () => {
    expect(toOpenBeside([person(1), made(20, 'a'), made(21, 'b'), made(22, 'c')], none, none)).toBe('a')
  })

  it('cards of the history never open', () => {
    const msgs = [person(1), made(20, 'a'), made(21, 'b')]
    expect(toOpenBeside(msgs, new Set(['m20', 'm21']), none)).toBeUndefined()
  })

  it('a later reply\'s template opens, not the history\'s', () => {
    const msgs = [person(1), made(20, 'a'), made(21, 'b'), person(30), made(31, 'n')]
    expect(toOpenBeside(msgs, new Set(['m20', 'm21']), none)).toBe('n')
  })

  it('a reply whose template already opened opens nothing more, even when its second card lands in a later read', () => {
    expect(toOpenBeside([person(1), made(20, 'a')], none, none)).toBe('a')
    expect(toOpenBeside([person(1), made(20, 'a'), made(21, 'b')], none, new Set(['a']))).toBeUndefined()
  })
})

// LB-1993: which templates a template chat's header names (canvas.open-template.k.edit-chat-with-siblings)
describe('chatTemplatesOf', () => {
  const made = [
    { templateKey: 'tpl-a', title: 'Vendor MSA' },
    { templateKey: 'tpl-b', title: 'Order Form' },
    { templateKey: 'tpl-a', title: 'Vendor MSA' },
  ] as unknown as Parameters<typeof chatTemplatesOf>[1]
  it('an Edit with Chat chat names only the template it edits, even when the chat made siblings', () => {
    expect(chatTemplatesOf('tpl-b', made)).toEqual([{ key: 'tpl-b' }])
  })
  it('a Describe, Upload or Extract chat names every template it made, once each, in order', () => {
    expect(chatTemplatesOf(undefined, made).map((t) => t.key)).toEqual(['tpl-a', 'tpl-b'])
  })
})

// LB-1993, canvas.open-template.k.header-reads-50-messages: the header reads the pages before the latest one
describe('readOlderPages: the pages before the latest one, for the header', () => {
  const msgs = (from: number, to: number): ReadMessage[] => Array.from({ length: to - from + 1 }, (_, i) => ({ messageId: `m${from + i}`, createdTime: from + i }))
  const conversation = (n: number) => {
    const all = msgs(1, n)
    const untils: number[] = []
    const readBefore = async (until: number) => {
      untils.push(until)
      return all.filter((m) => m.createdTime! <= until).slice(-10)
    }
    return { all, untils, readBefore }
  }

  it('reads until a page is not full, oldest first, nothing twice', async () => {
    const c = conversation(35)
    const older = await readOlderPages(c.readBefore, c.all.slice(-10), 10)
    expect(older.map((m) => m.createdTime)).toEqual(c.all.slice(0, 25).map((m) => m.createdTime))
    expect(c.untils).toEqual([25, 15, 5])
  })

  it('a latest page that is not full reads nothing', async () => {
    const c = conversation(8)
    expect(await readOlderPages(c.readBefore, c.all, 10)).toEqual([])
    expect(c.untils).toEqual([])
  })

  it('stops at the bound: a very long chat reads at most `max` pages', async () => {
    const c = conversation(10_000)
    const older = await readOlderPages(c.readBefore, c.all.slice(-10), 10, 3)
    expect(c.untils).toHaveLength(3)
    expect(older).toHaveLength(30)
    expect(OLDER_PAGES).toBe(20)
    const d = conversation(10_000)
    await readOlderPages(d.readBefore, d.all.slice(-10), 10)
    expect(d.untils).toHaveLength(OLDER_PAGES)
  })

  it('stops when a read fails, answers nothing, or is no older than the page before', async () => {
    const latest = msgs(91, 100)
    const failed = await readOlderPages(async () => Promise.reject(new Error('no')), latest, 10)
    expect([...failed]).toEqual([])
    expect(failed.failed).toBe(true)
    expect(await readOlderPages(async () => [], latest, 10)).toEqual([])
    let n = 0
    // a server that ignores `until` answers the latest page again
    expect(await readOlderPages(async () => (n++, latest), latest, 10)).toEqual([])
    expect(n).toBe(1)
  })

  it('a failed read says so and keeps the pages read before it, so the header can read again', async () => {
    const latest = msgs(91, 100)
    let calls = 0
    const older = await readOlderPages(async (until) => {
      calls++
      if (calls === 2) throw new Error('timeout')
      return msgs(Math.max(1, until - 9), until)
    }, latest, 10)
    expect(older.failed).toBe(true)
    expect(older.map((m) => m.messageId)).toEqual(msgs(81, 90).map((m) => m.messageId))
    const whole = await readOlderPages(async (until) => msgs(Math.max(1, until - 9), until), msgs(21, 30), 10)
    expect(whole.failed).toBeUndefined()
  })

  it('mergeMessages keeps each message once, the later read’s copy, oldest first', () => {
    const merged = mergeMessages([{ messageId: 'a', createdTime: 2 }, { messageId: 'b', createdTime: 3, messageType: 'old' }], [{ messageId: 'b', createdTime: 3, messageType: 'new' }, { messageId: 'c', createdTime: 1 }])
    expect(merged.map((m) => [m.messageId, m.messageType])).toEqual([['c', undefined], ['a', undefined], ['b', 'new']])
  })
})

/* conv.template-drafting.r.after-apply-the-card-folds: the person's message, the folded line, and the
   fold read back from the server's `applied` or from the chat */
describe('after Apply: the message and the folded card', () => {
  const blanksCard = (at: number, artifactId: string, extra: Record<string, unknown> = {}): ReadMessage => ({
    messageId: `m${at}`,
    messageType: 'Bot',
    createdTime: at,
    previewDetails: {
      canvas: {
        type: 'legal_template',
        props: {
          fileName: 'Acme NDA',
          pageInputs: {
            kind: 'placeholders',
            artifactId,
            rows: [
              { name: 'Counterparty', find: ['Acme Ltd'], on: true },
              { name: 'Term', find: ['2 years'], on: false },
            ],
            target: { mode: 'new' },
            ...extra,
          },
        },
      },
    },
  })
  const made = (at: number, artifactId: string): ReadMessage => ({
    messageId: `t${at}`,
    messageType: 'Bot',
    createdTime: at,
    previewDetails: { canvas: { type: 'legal_template', props: { fileName: 'NDA', pageInputs: { kind: 'template', templateKey: `tpl-${artifactId}`, artifactId, version: 1 } } } },
  })
  const fan = (at: number, text: string): ReadMessage => ({ messageId: `p${at}`, messageType: 'Fan', createdTime: at, text })

  it('the message names the kept rows only when there are some', () => {
    expect(appliedMessage(7, 2)).toBe('Placeholders: 7 applied, 2 kept as written')
    expect(appliedMessage(3, 0)).toBe('Placeholders: 3 applied')
    expect(appliedCountsOf('Placeholders: 7 applied, 2 kept as written')).toEqual({ on: 7, kept: 2 })
    expect(appliedCountsOf('Placeholders: 3 applied')).toEqual({ on: 3, kept: 0 })
    expect(appliedCountsOf('looks good')).toBeUndefined()
  })

  it('the line says placeholder for one, and leaves out the kept part at 0', () => {
    expect(appliedLine(1, 1)).toEqual({ applied: 'Applied 1 placeholder', kept: ' · 1 kept as written' })
    expect(appliedLine(4, 0)).toEqual({ applied: 'Applied 4 placeholders' })
  })

  it('typed apply words are the book’s, any other words are not', () => {
    for (const w of ['apply', 'Go ahead', 'build it', 'make it', 'looks good', 'yes', 'ok', 'okay please']) expect(isApplyWords(w)).toBe(true)
    for (const w of ['use Client instead', 'yesterday', 'okayish', 'not yet']) expect(isApplyWords(w)).toBe(false)
  })

  it('appliedOf reads the server’s applied defensively', () => {
    expect(
      appliedOf({
        on: 1,
        kept: 1,
        rows: [
          { name: 'Client', value: 'Acme Ltd', on: true },
          { name: 'Term', find: ['2 years'], on: false },
        ],
        at: '2026-12-04T10:00:00Z',
      }),
    ).toEqual({
      on: 1,
      kept: 1,
      rows: [
        { name: 'Client', value: 'Acme Ltd', on: true },
        { name: 'Term', value: '2 years', on: false },
      ],
      at: '2026-12-04T10:00:00Z',
    })
    // counts the server left out are counted from the rows
    expect(appliedOf({ rows: [{ name: 'A', on: true }, { name: 'B', on: false }, { name: 'C' }] })).toMatchObject({ on: 2, kept: 1 })
    for (const bad of [undefined, null, 'yes', [], {}, { rows: [] }]) expect(appliedOf(bad)).toBeUndefined()
  })

  it('a card with the server’s applied no longer waits, and folds with its rows, also after a reload', () => {
    const applied = {
      on: 1,
      kept: 1,
      rows: [
        { name: 'Client', value: 'Acme Ltd', on: true },
        { name: 'Term', value: '2 years', on: false },
      ],
    }
    const messages = [fan(1, 'Turn this into a template.'), blanksCard(10, 'doc_1', { applied }), fan(20, 'Placeholders: 1 applied, 1 kept as written')]
    expect(waitingOf(messages).blanks).toEqual([])
    const folds = foldsOf(messages)
    expect(folds).toHaveLength(1)
    expect(folds[0]).toMatchObject({ id: 'm10', on: 1, kept: 1 })
    expect(folds[0]!.groups[0]!.rows.map((r) => [r.value, r.name, r.ticked])).toEqual([
      ['Acme Ltd', 'Client', true],
      ['2 years', 'Term', false],
    ])
  })

  it('an old card with no applied folds from the person’s message, with the rows proposed', () => {
    const messages = [fan(1, 'Turn this into a template.'), blanksCard(10, 'doc_1'), made(15, 'doc_1'), fan(20, 'Placeholders: 1 applied, 1 kept as written')]
    const folds = foldsOf(messages)
    expect(folds).toEqual([{ id: 'm10', on: 1, kept: 1, groups: [expect.objectContaining({ id: 'doc_1' })] }])
    expect(folds[0]!.groups[0]!.rows.map((r) => r.name)).toEqual(['Counterparty', 'Term'])
  })

  it('a card applied while no message was sent (LB-2138) shows no line; a card that waits shows none', () => {
    expect(foldsOf([fan(1, 'Go'), blanksCard(10, 'doc_1'), made(15, 'doc_1')])).toEqual([])
    expect(foldsOf([fan(1, 'Go'), blanksCard(10, 'doc_1')])).toEqual([])
  })

  it('the cards of one reply fold into one line in the newest card, the counts summed', () => {
    const one = { on: 2, kept: 1, rows: [] }
    const two = { on: 3, kept: 0, rows: [] }
    const folds = foldsOf([fan(1, 'Go'), blanksCard(10, 'doc_1', { applied: one }), blanksCard(11, 'doc_2', { applied: two })])
    expect(folds).toEqual([expect.objectContaining({ id: 'm11', on: 5, kept: 1 })])
    expect(folds[0]!.groups.map((g) => g.id)).toEqual(['doc_1', 'doc_2'])
  })

  it('in this visit the rows the person left are folded at once', () => {
    const group = {
      id: 'doc_1',
      template: 'NDA',
      rows: [
        { id: 'r0', value: 'Acme Ltd', name: 'Client', ticked: true },
        { id: 'r1', value: '2 years', name: 'Term', ticked: true },
      ],
    }
    expect(foldsOf([fan(1, 'Go'), blanksCard(10, 'doc_1')], new Map([['doc_1', group]]))).toEqual([expect.objectContaining({ id: 'm10', on: 2, kept: 0 })])
    expect(countsOf([group])).toEqual({ on: 2, kept: 0 })
  })
})

describe('madeCardsOf: one card per template made (show_made_template)', () => {
  const made = (at: number, version = 1, key = 'tpl-a'): ReadMessage => ({
    messageId: `t${at}`,
    messageType: 'Bot',
    createdTime: at,
    previewDetails: { canvas: { type: 'legal_template', props: { fileName: 'NDA', pageInputs: { kind: 'template', templateKey: key, artifactId: 'doc_1', templateId: 'e_1', version } } } },
  })
  it('the card Apply posted gives way to the same one in Clavia’s reply', () => {
    expect(madeCardsOf([made(9)]).map((c) => c.id)).toEqual(['t9'])
    expect(madeCardsOf([made(9), made(12)]).map((c) => c.id)).toEqual(['t12'])
  })
  it('another version or another template keeps its own card', () => {
    expect(madeCardsOf([made(9, 1), made(12, 2)]).map((c) => c.id)).toEqual(['t9', 't12'])
    expect(madeCardsOf([made(9, 1, 'tpl-a'), made(12, 1, 'tpl-b')]).map((c) => c.id)).toEqual(['t9', 't12'])
  })
})

describe('anchorOf: a card sits under the words of its reply', () => {
  const at = (id: string, createdTime: number, extra: Partial<ReadMessage> = {}): ReadMessage => ({ messageId: id, messageType: 'Bot', createdTime, ...extra })
  const cardMsg = at('c', 10, { previewDetails: { canvas: { type: 'legal_template', props: { pageInputs: { kind: 'placeholders' } } } } })
  it('the last message with words after the card, before the person’s next one', () => {
    const messages = [at('p', 1, { messageType: 'Fan', text: 'Go' }), cardMsg, at('w1', 11, { text: 'Here is what I’d turn into placeholders' }), at('empty', 12), at('p2', 20, { messageType: 'Fan', text: 'yes' }), at('w2', 21, { text: 'Made it' })]
    expect(anchorOf(messages, 'c')).toBe('w1')
  })
  it('the reply’s words made before the card still count (the reply’s message is made when it starts)', () => {
    const messages = [at('p', 1, { messageType: 'Fan', text: 'Go' }), at('w0', 5, { text: 'Here is what I’d turn into placeholders' }), cardMsg, at('p2', 20, { messageType: 'Fan', text: 'yes' })]
    expect(anchorOf(messages, 'c')).toBe('w0')
  })
  it('the card’s own message when its reply has no words, or when it is not read', () => {
    expect(anchorOf([cardMsg], 'c')).toBe('c')
    expect(anchorOf([], 'c')).toBe('c')
  })
})
