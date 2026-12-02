// Area F — the question card's logic and the template chat's Try again, as the book's chat-turn rules say.
import { beforeEach, describe, expect, it } from 'vitest'
import { useChatStore } from '@/clavia/chat/chatStore'
import type { QuestionsCard } from '@/clavia/templates/api/chat'
import { answersOf, firstPicks, typedOnCard } from '@/clavia/templates/chat/cardLogic'
import { answerLines } from '@/clavia/templates/chat/QuestionCard'
import { FAILED_WORDS, TRY_AGAIN, hasFailedTurn, retryTurn, runTurn, seedTemplateChat, setStepMs } from '@/clavia/templates/chat/templateChat'

const CARD: QuestionsCard = {
  type: 'questions',
  lastWord: 'Draft It',
  questions: [
    { id: 'basis', question: 'What should I base it on?', needed: true, options: [{ label: 'Mutual NDA v4', recommended: true }, { label: 'Market standard' }] },
    { id: 'governing-law', question: 'Which law governs it?', options: [{ label: 'England and Wales' }, { label: 'Delaware' }] },
    { id: 'who-shares', question: 'Who shares?', fixed: true, options: [{ label: 'Both sides', recommended: true }, { label: 'Only we do' }] },
  ],
}

describe('question card (chat-turn.r.question-card-*)', () => {
  it('starts on the recommended option, and on none where there is none (option-rows)', () => {
    expect(firstPicks(CARD).map((p) => p.option)).toEqual([0, null, 0])
  })

  it('posts every answer as one message, "<Short>: <answer>", Skipped where none (answers-post-as-one-message)', () => {
    const picks = firstPicks(CARD)
    expect(answerLines(CARD, answersOf(CARD, picks))).toBe('Basis: Mutual NDA v4\nGoverning law: Skipped\nWho shares: Both sides')
  })

  it('typed words are the Something else answer of the question on show, kept as typed, and move on (typing-answers-the-current-question)', () => {
    const r = typedOnCard(CARD, 1, firstPicks(CARD), '  Scotland  ')
    expect(r).toMatchObject({ kind: 'move', at: 2 })
    expect(answersOf(CARD, r.picks)['governing-law']).toBe('Scotland')
  })

  it('on a fixed choice, typed words pick the option they name, or nothing with "Pick one of the options above." (fixed-choice-typed-words)', () => {
    const ok = typedOnCard(CARD, 2, firstPicks(CARD), 'only we do')
    expect(ok.kind).toBe('submit')
    expect(answersOf(CARD, ok.picks)['who-shares']).toBe('Only we do')
    const no = typedOnCard(CARD, 2, firstPicks(CARD), 'neither')
    expect(no).toMatchObject({ kind: 'say', text: 'Pick one of the options above.', at: 2 })
  })

  it('typed skip words skip only what may be skipped; a needed question stays (typed-skip-skips-only-skippable)', () => {
    const r = typedOnCard(CARD, 0, firstPicks(CARD), 'draft it')
    expect(r).toMatchObject({ kind: 'say', text: 'I need this one before I can draft it.', at: 0 })
    // the questions after the needed one that may be skipped are skipped
    expect(r.picks[1]!.option).toBeNull()
    const past = typedOnCard(CARD, 1, firstPicks(CARD), 'skip')
    expect(past.kind).toBe('submit')
    expect(answersOf(CARD, past.picks)).toEqual({ basis: 'Mutual NDA v4', 'governing-law': null, 'who-shares': null })
    const build = typedOnCard({ ...CARD, lastWord: 'Build' }, 0, firstPicks(CARD), 'go ahead')
    expect(build).toMatchObject({ text: 'I need this one before I can build it.' })
  })
})

describe('a step that breaks offers Try again (chat-turn.r.a-failed-step-offers-try-again)', () => {
  beforeEach(() => {
    setStepMs(0)
    useChatStore.setState({ threads: [] })
  })

  it('says the reason with Try again, and Try again runs the same work again in place of the failed reply', async () => {
    seedTemplateChat('tpl-chat-try', 'New template', { role: 'user', text: 'Mutual NDA' })
    let calls = 0
    const call = async () => {
      calls++
      if (calls === 1) throw new Error('network')
      return { steps: [], text: 'Drafted it.', made: [] }
    }
    await runTurn('tpl-chat-try', call)
    const after = () => useChatStore.getState().threads.find((t) => t.id === 'tpl-chat-try')!.messages
    const failed = after().at(-1)!
    expect(failed).toMatchObject({ role: 'bot', text: FAILED_WORDS, suggest: [TRY_AGAIN] })
    expect(hasFailedTurn('tpl-chat-try')).toBe(true)
    expect(retryTurn('tpl-chat-try')).toBe(true)
    await new Promise((r) => setTimeout(r, 0))
    expect(after().map((m) => m.text)).toEqual(['Mutual NDA', 'Drafted it.'])
    expect(hasFailedTurn('tpl-chat-try')).toBe(false)
  })

  it('a later turn makes the failed one stale: Try again no longer runs it', async () => {
    seedTemplateChat('tpl-chat-stale', 'New template', { role: 'user', text: 'Mutual NDA' })
    await runTurn('tpl-chat-stale', async () => {
      throw new Error('network')
    })
    expect(hasFailedTurn('tpl-chat-stale')).toBe(true)
    await runTurn('tpl-chat-stale', async () => ({ steps: [], text: 'Done.', made: [] }))
    expect(hasFailedTurn('tpl-chat-stale')).toBe(false)
    expect(retryTurn('tpl-chat-stale')).toBe(false)
  })
})
