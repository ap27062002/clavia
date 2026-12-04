// Removing one of a table's instructions from its chat (LB-1868), each against the book row that
// decides it:
//   - legal-review-instruction.remove.r.answers-already-in-the-table-dont-change: removed at once, by
//     its number or its words, with no card and no Undo, every answer kept, the rest renumbered;
//   - legal-review-instruction.remove.r.an-instruction-it-cannot-find: nothing removed, the
//     couldn't-find line;
//   - legal-review-instruction.save.r.owner-edit-and-legal-admin-only: a Review person is refused;
//   - legal-review-instruction.history.none: no record is written, so no table history row appears.
import { beforeEach, describe, expect, it } from 'vitest'
import {
  answerInChat,
  archiveReviewTable,
  chatAnswerIdFor,
  instructionFor,
  listAnswers,
  listHistory,
  listInstructions,
  removeInstruction,
  resetReviewTables,
  setReviewTablesLatency,
} from './reviewTables'

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

const said = (reply: Awaited<ReturnType<typeof answerInChat>>) =>
  reply?.answer.body.map((p) => p.join('')).join(' ') ?? ''

describe('which message removes an instruction', () => {
  it('reads a remove by number and by words as one, and leaves a column change alone', () => {
    expect(chatAnswerIdFor('remove instruction 2')).toBe('remove-instruction')
    expect(chatAnswerIdFor('stop following the date rule')).toBe('remove-instruction')
    expect(chatAnswerIdFor('remove the Termination for convenience column')).toBe('add-column')
  })

  it('names the instruction by its number, counting from 1 in saved order', async () => {
    const instructions = await listInstructions('rt-supplier')
    expect(instructions).toHaveLength(3)
    expect(instructionFor(instructions, 'remove instruction 2')?.text).toBe('Write dates as 30/06/2027')
    expect(instructionFor(instructions, 'remove instruction 3')?.text).toBe('Name our side as the Customer')
    expect(instructionFor(instructions, 'remove instruction 7')).toBe(null)
  })

  it('names the instruction by its words, matching a plural to its singular', async () => {
    const instructions = await listInstructions('rt-supplier')
    expect(instructionFor(instructions, 'stop following the date rule')?.text).toBe(
      'Write dates as 30/06/2027',
    )
    expect(instructionFor(instructions, 'remove the currency rule')).toBe(null)
  })
})

describe('a remove', () => {
  it('takes the instruction away at once and numbers the rest again, 1, 2, 3', async () => {
    const removed = await removeInstruction('rt-supplier', 'stop following the date rule')
    expect(removed?.kind).toBe('removed')
    const left = await listInstructions('rt-supplier')
    expect(left.map((i) => i.text)).toEqual([
      'Treat a 12-month renewal as standard',
      'Name our side as the Customer',
    ])
    // the old instruction 3 is now instruction 2
    expect(instructionFor(left, 'remove instruction 2')?.text).toBe('Name our side as the Customer')
  })

  it('leaves every answer already in the table as it is', async () => {
    const before = await listAnswers('rt-supplier')
    await removeInstruction('rt-supplier', 'remove instruction 2')
    expect(await listAnswers('rt-supplier')).toEqual(before)
  })

  it('writes no history row: it shows only in the chat', async () => {
    // legal-review-instruction.history.none: no record is written for an instruction
    const before = await listHistory('rt-supplier')
    await removeInstruction('rt-supplier', 'remove instruction 2')
    expect(await listHistory('rt-supplier')).toEqual(before)
  })

  it('answers in the chat with the rule it removed, and no card and no Undo', async () => {
    const reply = await answerInChat('rt-supplier', 'remove instruction 2')
    expect(said(reply)).toBe(
      'Removed the instruction Write dates as 30/06/2027. Answers already in the table don’t change.',
    )
    expect(reply?.answer.card).toBeUndefined()
    expect(reply?.done).toBe(null)
  })

  it('removes nothing and says so when the number or the words name no instruction', async () => {
    const before = await listInstructions('rt-supplier')
    const reply = await answerInChat('rt-supplier', 'remove the currency rule')
    expect(said(reply)).toBe(
      'I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered.',
    )
    expect(await listInstructions('rt-supplier')).toEqual(before)
  })

  it('changes nothing on an archived table and says to restore it first', async () => {
    await archiveReviewTable('rt-supplier')
    const before = await listInstructions('rt-supplier')
    expect(before).toHaveLength(3)
    // the store refuses it too, not only the chat line
    expect((await removeInstruction('rt-supplier', 'remove instruction 2'))?.kind).toBe('archived')
    const reply = await answerInChat('rt-supplier', 'remove instruction 2')
    expect(said(reply)).toBe('This table is archived. Restore it to change it.')
    expect(await listInstructions('rt-supplier')).toEqual(before)
  })

  it('is refused for a Review person, removing nothing', async () => {
    const before = await listInstructions('rt-supplier')
    const refused = await removeInstruction('rt-supplier', 'remove instruction 2', 'grace')
    expect(refused?.kind).toBe('not-allowed')
    expect(await listInstructions('rt-supplier')).toEqual(before)
    // a View person just the same
    expect((await removeInstruction('rt-supplier', 'remove instruction 2', 'priya'))?.kind).toBe(
      'not-allowed',
    )
    expect(await listInstructions('rt-supplier')).toEqual(before)
  })
})
