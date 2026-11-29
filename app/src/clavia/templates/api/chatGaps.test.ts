// Area F gaps: a file's wording in Edit with Chat, Which file to follow in Describe, a template ask in New Chat and
// "Turn it into a template" after a redline. Each test is named after its proof.
import { beforeEach, describe, expect, it } from 'vitest'
import { useChatStore } from '@/clavia/chat/chatStore'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { textOf } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import {
  answerTemplateCard,
  isTemplateAsk,
  resetChatRuns,
  sendInTemplateChat,
  startDescribing,
  startEditingWithChat,
  turnItIntoATemplate,
  TURN_IT_INTO_A_TEMPLATE,
  type ChatTurn,
  type QuestionsCard,
} from '@/clavia/templates/api/chat'
import { describeFromNewChat, setStepMs, useTplChat } from '@/clavia/templates/chat/templateChat'

const s = () => useTemplateStore.getState()
const tpl = (id: string) => s().templates.find((t) => t.id === id)!
const qs = (c: unknown) => c as QuestionsCard
const archive = (id: string) => s().edit(id, (t) => void (t.status = 'archived'))
const allText = (id: string) => tpl(id).blocks.map(textOf).join('\n')
const DAY = 86_400_000

/** Answers each card with its Recommended option, Skip where none is marked, or the first option on a needed one. */
async function answerAll(chatId: string, turn: ChatTurn): Promise<ChatTurn> {
  for (let k = 0; k < 8 && !turn.made.length && turn.card; k++) {
    if (turn.card.type === 'blanks') turn = await answerTemplateCard(chatId, { type: 'blanks', groups: turn.card.groups })
    else if (turn.card.type === 'questions') {
      const answers = Object.fromEntries(turn.card.questions.map((q) => [q.id, q.options.find((o) => o.recommended)?.label ?? (q.needed ? q.options[0]!.label : null)]))
      turn = await answerTemplateCard(chatId, { type: 'questions', answers })
    } else turn = await answerTemplateCard(chatId, { type: 'grouping', action: 'build' })
  }
  return turn
}

beforeEach(() => {
  setLatency(0)
  setStepMs(0)
  s().reset()
  resetChatRuns()
})

describe('Edit with Chat: use a file’s wording (LB-1504)', () => {
  // the row's Customer MSA: Services, Fees, Termination (no named party) and Governing law
  const W0 = { services: 'We provide the services in each order form.', fees: 'The fees are {{fees}}.', law: 'This Agreement is governed by the laws of {{governing_law}}.' }
  const seedMsa = () =>
    s().edit('mutual-nda', (t) => {
      t.name = 'Customer MSA tag'
      t.status = 'draft'
      t.blocks = [
        { id: 'h1', h: 'Services' },
        { id: 'p1', p: W0.services },
        { id: 'h2', h: 'Fees' },
        { id: 'p2', p: W0.fees },
        { id: 'h3', h: 'Termination' },
        { id: 'p3', p: 'This Agreement may be ended on 30 days’ notice.' },
        { id: 'h4', h: 'Governing law' },
        { id: 'p4', p: W0.law },
      ]
      t.fields = [
        { key: 'customer', name: 'Customer', example: '' },
        { key: 'fees', name: 'Fees', example: '' },
        { key: 'governing_law', name: 'Governing law', example: '' },
      ]
    })

  it('proof.tec-use-a-files-wording-takes-only-what-is-asked', async () => {
    seedMsa()
    const chat = 'tpl-chat-mutual-nda'
    const before = tpl('mutual-nda').versions.length
    const turn = await sendInTemplateChat(chat, 'use the termination clause from this', 'mutual-nda', [{ name: 'Harbor MSA – signed tag.pdf' }])
    // the reply reads as for a reword
    expect(turn.text.startsWith('Changed **Termination**:')).toBe(true)
    expect(turn.text.trim().endsWith('Saved in the draft, not yet published.')).toBe(true)
    // the file's termination wording, its party a field, and no Harbor anywhere
    const t = tpl('mutual-nda')
    const term = textOf(t.blocks[t.blocks.findIndex((b) => 'h' in b && b.h === 'Termination') + 1]!)
    expect(term).toContain('60 days')
    expect(term).toContain('{{customer}}')
    expect(allText('mutual-nda')).not.toMatch(/Harbor/)
    expect(t.fields.map((f) => f.name)).not.toContain('Harbor')
    // every other section reads W0
    expect(allText('mutual-nda')).toContain(W0.services)
    expect(allText('mutual-nda')).toContain(W0.fees)
    expect(allText('mutual-nda')).toContain(W0.law)
    // a new version made by Clavia, lit and open beside
    expect(t.versions.length).toBe(before + 1)
    expect(t.versions.at(-1)!.madeBy).toBe('clavia')
    expect(turn.open).toBe('mutual-nda')
    expect(turn.lit).toBe('p3')
  })

  it('use a file’s wording: a clause the template lacks is added, as for an added clause', async () => {
    seedMsa()
    const turn = await startEditingWithChat('mutual-nda', 'use the liability clause from this', 'tpl-chat-mutual-nda', [{ name: 'Harbor MSA – signed.pdf' }])
    expect(turn.text).toMatch(/^Added \*\*Liability\*\*, from Harbor MSA – signed\.pdf\./)
    const hs = tpl('mutual-nda').blocks.flatMap((b) => ('h' in b ? [b.h] : []))
    expect(hs).toEqual(['Services', 'Fees', 'Termination', 'Liability', 'Governing law'])
    expect(allText('mutual-nda')).not.toMatch(/Harbor/)
  })

  it('use a file’s wording: no clause named asks which section, never guessed', async () => {
    seedMsa()
    const chat = 'tpl-chat-mutual-nda'
    const before = allText('mutual-nda')
    const ask = await sendInTemplateChat(chat, 'use the wording from this', 'mutual-nda', [{ name: 'Harbor MSA – signed.pdf' }])
    expect(qs(ask.card).questions[0]!.question).toBe('Which section do you mean?')
    expect(allText('mutual-nda')).toBe(before)
    const done = await answerTemplateCard(chat, { type: 'questions', answers: { part: 'Termination' } })
    expect(done.text.startsWith('Changed **Termination**:')).toBe(true)
  })

  it('use a file’s wording: only PDF, DOC or DOCX, and an unreadable file changes nothing', async () => {
    seedMsa()
    await expect(startEditingWithChat('mutual-nda', 'use the termination clause from this', 'tpl-chat-mutual-nda', [{ name: 'terms.xlsx' }])).rejects.toMatchObject({ message: 'Only PDF, DOC or DOCX files can be added' })
    const before = allText('mutual-nda')
    const turn = await startEditingWithChat('mutual-nda', 'use the termination clause from this', 'tpl-chat-mutual-nda', [{ name: 'Harbor MSA corrupt.pdf' }])
    expect(turn.text).toBe('Harbor MSA corrupt.pdf could not be read. Nothing was changed.')
    expect(allText('mutual-nda')).toBe(before)
  })

  it('use a file’s wording: a Commenter is refused', async () => {
    seedMsa()
    s().edit('mutual-nda', (t) => {
      t.owner = 'u-lena'
      t.sharedWith = [{ userId: 'u-grace', role: 'commenter' }]
    })
    s().signInAs('u-grace')
    await expect(startEditingWithChat('mutual-nda', 'use the termination clause from this', 'tpl-chat-mutual-nda', [{ name: 'Harbor MSA – signed.pdf' }])).rejects.toMatchObject({ code: 'not-allowed' })
  })
})

describe('Describe: several files (LB-1502)', () => {
  const blankOld = { name: 'NDA 2024 blank run.docx', modified: Date.UTC(2024, 2, 1) }
  const signed = { name: 'Northwind NDA signed run.pdf', modified: Date.UTC(2026, 10, 1) }
  const blankNew = { name: 'NDA new blank run.docx', modified: Date.UTC(2026, 9, 1) }

  it('proof.describe-two-files-of-different-kinds-asks-which-to-follow', async () => {
    // chat 1: a signed contract and an older blank: Which file to follow, the newest Recommended, no Skip
    const one = await startDescribing('make our NDA template from these', [signed, blankOld])
    const q = qs(one.turn.card).questions[0]!
    expect(q.question).toBe('These files differ. Which should I follow?')
    expect(q.card).toBe('which-file')
    expect(q.needed).toBe(true)
    expect(q.options.map((o) => o.label)).toEqual([signed.name, blankOld.name])
    expect(q.options.filter((o) => o.recommended).map((o) => o.label)).toEqual([signed.name])
    expect(one.templates).toEqual([])
    // chat 2: two blanks of one kind: no card, the newest is followed and the reply names it
    const two = await startDescribing('make our NDA template from these', [blankNew, blankOld])
    expect(qs(two.turn.card).questions.some((x) => x.card === 'which-file')).toBe(false)
    expect(two.turn.steps.map((x) => x.query)).toContain('Read 2 files')
    const done = await answerAll(two.chatId, two.turn)
    expect(done.made).toHaveLength(1)
    expect(done.text).toContain(`I followed ${blankNew.name}.`)
    expect(done.text).not.toContain(`I followed ${blankOld.name}`)
  })

  it('which file: the picked file is followed (a signed one goes through the blanks card), and the card cannot be skipped', async () => {
    const r = await startDescribing('make our NDA template from these', [{ ...blankOld, modified: Date.now() - DAY }, signed])
    const skip = await answerTemplateCard(r.chatId, { type: 'questions', answers: { 'which-file': null } })
    expect(skip.text).toBe('I need this one before I can draft it.')
    const plan = await answerTemplateCard(r.chatId, { type: 'questions', answers: { 'which-file': signed.name } })
    expect(plan.steps[0]!.count).toBe(`following ${signed.name}`)
    expect(plan.card?.type).toBe('questions')
    // the questions, then the signed file's blanks card before drafting
    const c = qs(plan.card)
    const blanks = await answerTemplateCard(r.chatId, { type: 'questions', answers: Object.fromEntries(c.questions.map((q) => [q.id, q.options.find((o) => o.recommended)?.label ?? (q.needed ? q.options[0]!.label : null)])) })
    expect(blanks.card?.type).toBe('blanks')
    const turn = await answerAll(r.chatId, blanks)
    expect(turn.made).toHaveLength(1)
    expect(turn.text).toContain(`I followed ${signed.name}.`)
  })
})

describe('Describe from New Chat and after a redline (LB-1502)', () => {
  it('isTemplateAsk: a template asked for, not one used or found', () => {
    expect(isTemplateAsk('make a template for a mutual NDA')).toBe(true)
    expect(isTemplateAsk('We need an MSA template for suppliers')).toBe(true)
    expect(isTemplateAsk('Draft a DPA template')).toBe(true)
    expect(isTemplateAsk('Use our NDA template for Acme')).toBe(false)
    expect(isTemplateAsk('Which template should I use for a supplier?')).toBe(false)
    expect(isTemplateAsk('Redline this DPA for us')).toBe(false)
    expect(isTemplateAsk('Summarise the Acme MSA')).toBe(false)
    expect(isTemplateAsk(TURN_IT_INTO_A_TEMPLATE)).toBe(false)
  })

  it('proof.describe-a-template-asked-for-in-new-chat-and-a-second-one-is-refused', async () => {
    archive('mutual-nda')
    const routes: string[] = []
    expect(describeFromNewChat('make a template for a mutual NDA', [], (to) => routes.push(to))).toBe(true)
    const chatId = routes[0]!.replace('/chat/', '')
    // the chat is in History, its first message the person's words
    const thread = () => useChatStore.getState().threads.find((t) => t.id === chatId)!
    expect(thread().messages[0]).toMatchObject({ role: 'user', text: 'make a template for a mutual NDA' })
    await waitFor(() => !useTplChat.getState().busy[chatId] && !!useTplChat.getState().cards[chatId])
    const card = useTplChat.getState().cards[chatId]!
    const done = await answerAll(chatId, { steps: [], text: '', card, made: [] })
    expect(done.made).toHaveLength(1)
    expect(done.open).toBe(done.made[0])
    expect(tpl(done.made[0]!).chatId).toBe(chatId)
    const second = await sendInTemplateChat(chatId, 'now make a supplier MSA')
    expect(second.text).toBe('For another template, please start a new chat.')
    expect(second.made).toEqual([])
    expect(s().templates.filter((t) => t.chatId === chatId)).toHaveLength(1)
  })

  it('New Chat: no template ask, or a person who may not describe, goes to the ordinary chat', () => {
    const go: string[] = []
    expect(describeFromNewChat('Summarise the Acme MSA', [], (to) => go.push(to))).toBe(false)
    s().signInAs('u-priya')
    expect(describeFromNewChat('make a template for a mutual NDA', [], (to) => go.push(to))).toBe(false)
    expect(go).toEqual([])
  })

  it('proof.describe-turn-a-redline-into-a-template-runs-in-that-chat', async () => {
    const chatId = 'tpl-chat-redline-1'
    const r = await turnItIntoATemplate(chatId, { name: 'Supplier DPA run.docx' })
    // Describe runs in that same chat
    expect(r.chatId).toBe(chatId)
    expect(r.turn.steps.map((x) => x.query)).toContain('Read Supplier DPA run.docx')
    const done = await answerAll(chatId, r.turn)
    expect(done.made).toHaveLength(1)
    // the template opens beside that chat, and that chat is its conversation
    expect(done.open).toBe(done.made[0])
    expect(tpl(done.made[0]!)).toMatchObject({ chatId, type: 'dpa', status: 'draft' })
    // a second press makes nothing
    const again = await turnItIntoATemplate(chatId, { name: 'Supplier DPA run.docx' })
    expect(again.turn.text).toBe('For another template, please start a new chat.')
    expect(s().templates.filter((t) => t.chatId === chatId)).toHaveLength(1)
  })
})

async function waitFor(ok: () => boolean) {
  for (let k = 0; k < 50 && !ok(); k++) await new Promise((r) => setTimeout(r, 5))
  expect(ok()).toBe(true)
}
