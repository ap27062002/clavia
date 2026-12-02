// @vitest-environment happy-dom
// LB-1302: the Playbook tab runs a playbook from its row, at once, with no step before Run. The rule
// was wrong: it asked for a step between picking a playbook and running it (the chosen playbook's
// clauses with the line "These are the playbook's clauses. Run it to check your document against
// them." and Run). The code puts Run on each row and starts that playbook's run on the press
// (legal-document.run-playbook.r.the-pane-shows-words-states,
// legal-document.run-playbook.x.before-the-first-run,
// screen.request-doc-playbook.choose-playbook, screen.request-doc-playbook.run).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import LibraryList, { PlaybookPicker } from '../LibraryList'

const playbooks = [
  { id: 'nda', name: 'Mutual NDA', isReviewed: false },
  { id: 'msa', name: 'Vendor MSA', isReviewed: false },
] as never
const noop = () => undefined

let host: HTMLDivElement
let root: Root
beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

const rows = () => [...host.querySelectorAll('.word-rv-pb-row')]
const runButtons = () => [...host.querySelectorAll<HTMLButtonElement>('button[data-kind="run"]')]

const library = (onRun: (playbookId: string) => void = noop) =>
  createElement(LibraryList, {
    playbooks,
    isLoading: false,
    onReload: noop,
    onOpen: noop,
    onRun,
    canRun: true,
  })

describe('the Playbook tab runs a playbook from its row, with no step before Run (LB-1302)', () => {
  it('lists the playbooks this person may see, each row with Run and no step before it', () => {
    act(() => root.render(library()))
    expect(rows()).toHaveLength(2)
    expect(runButtons().map((button) => button.getAttribute('aria-label'))).toEqual([
      'Run Mutual NDA',
      'Run Vendor MSA',
    ])
    // no step between the pick and the run: no clause list, no clause position and no line asking
    // the person to run it
    expect(host.querySelector('.word-rv-list')).toBeNull()
    expect(host.textContent).not.toContain('Run it to check your document against them')
  })

  it('writes nothing until a row’s Run is pressed, then starts that playbook’s run at once', () => {
    const started: string[] = []
    act(() => root.render(library((playbookId) => { started.push(playbookId) })))
    expect(started).toEqual([])
    act(() => { runButtons()[1]!.click() })
    expect(started).toEqual(['msa'])
  })

  it('a search with nothing in it says so, with a way back to all clauses', () => {
    act(() => root.render(createElement(PlaybookPicker, { playbooks, onRun: noop, onOpen: noop })))
    const search = host.querySelector<HTMLInputElement>('input[aria-label="Search playbook"]')!
    act(() => {
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
      set.call(search, 'zzqx')
      search.dispatchEvent(new Event('input', { bubbles: true }))
    })
    expect(runButtons()).toHaveLength(0)
    expect(host.textContent).toContain('No playbooks match your search')
    const back = [...host.querySelectorAll('button')].find((button) => button.textContent?.includes('Clear search'))!
    act(() => { back.click() })
    expect(runButtons().map((button) => button.getAttribute('aria-label'))).toEqual([
      'Run Mutual NDA',
      'Run Vendor MSA',
    ])
  })

  it('the sheet’s picker carries Run on each row too, and Re-run on the playbook on show', () => {
    act(() =>
      root.render(
        createElement(PlaybookPicker, {
          playbooks,
          currentPlaybookId: 'nda',
          onRun: noop,
          onOpen: noop,
          onRerun: noop,
        }),
      ),
    )
    expect(runButtons().map((button) => button.getAttribute('aria-label'))).toEqual(['Run Vendor MSA'])
    expect(host.querySelector('button[data-kind="rerun"]')?.getAttribute('aria-label')).toBe('Re-run Mutual NDA')
  })
})
