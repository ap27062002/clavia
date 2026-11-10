// The Word selection reaching the Ask composer (LB-243): watchWordSelection hears Word's
// selection-changed event and hands on the selected text, which AskScreen turns into the
// copilot's reference chip (wordSelectionReference, tested in copilotSettings.test.ts).
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { watchWordSelection } from '@/word/office'
import { wordCopilotAddOns } from '../copilotSettings'

type Result = { status: 'succeeded' | 'failed'; value?: string }

/** A Word with one document whose selection the test sets. */
function fakeOffice() {
  const handlers = new Set<() => void>()
  const state: { selection: Result } = { selection: { status: 'succeeded', value: '' } }
  const office = {
    onReady: (callback?: (info: { host: string }) => void) => {
      callback?.({ host: 'Word' })
      return Promise.resolve()
    },
    EventType: { DocumentSelectionChanged: 'documentSelectionChanged' },
    CoercionType: { Text: 'text' },
    context: {
      document: {
        addHandlerAsync: (_type: string, handler: () => void) => handlers.add(handler),
        removeHandlerAsync: (_type: string, options: { handler: () => void }) => handlers.delete(options.handler),
        getSelectedDataAsync: (_coercion: string, callback: (result: Result) => void) => callback(state.selection),
      },
    },
  }
  return {
    office,
    handlers,
    select(value: string) {
      state.selection = { status: 'succeeded', value }
      handlers.forEach((handler) => handler())
    },
    fail() {
      state.selection = { status: 'failed' }
      handlers.forEach((handler) => handler())
    },
  }
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 0))

describe('watchWordSelection', () => {
  let word: ReturnType<typeof fakeOffice>
  const g = globalThis as Record<string, unknown>

  beforeEach(() => {
    word = fakeOffice()
    g.Office = word.office
    g.window = globalThis
  })
  afterEach(() => {
    delete g.Office
    delete g.window
  })

  it('reads the selection at once, then on every change, trimmed', async () => {
    const seen: string[] = []
    const stop = watchWordSelection((text) => seen.push(text))
    await settle()
    expect(seen).toEqual([''])

    word.select('  Confidential Information \n')
    expect(seen.at(-1)).toBe('Confidential Information')
    // ...which the composer shows as its chip and sends with the next message
    expect(wordCopilotAddOns(seen.at(-1)!)?.reference).toMatchObject({
      fieldKey: 'selection',
      fieldValue: 'Confidential Information',
      name: 'Confidential Information',
    })

    word.select('')
    expect(seen.at(-1)).toBe('')
    stop()
  })

  it('hands on nothing selected when Word cannot read the selection', async () => {
    const seen: string[] = []
    const stop = watchWordSelection((text) => seen.push(text))
    await settle()
    word.select('Term')
    word.fail()
    expect(seen.at(-1)).toBe('')
    stop()
  })

  it('stops listening when stopped', async () => {
    const stop = watchWordSelection(() => {})
    await settle()
    expect(word.handlers.size).toBe(1)
    stop()
    expect(word.handlers.size).toBe(0)
  })
})
