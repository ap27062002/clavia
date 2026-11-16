// B4.1: while a run goes in the pane, Run and Re-run are off, with the reason; View stays on
// (legal-document.run-playbook.r.one-run-at-a-time). A second Run used to start a new run and drop
// the first, which went on on the server.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { RUN_GOING } from '../../session/useReviewSession'
import LibraryList, { PlaybookPicker } from '../LibraryList'

const playbooks = [
  { id: 'pilatus', name: 'QA Cority - Pilatus', isReviewed: true },
  { id: 'nda', name: 'Cority - Mutual NDA', isReviewed: false },
  { id: 'tyson', name: 'QA Cority - Tyson', isReviewed: true },
] as never
const noop = () => undefined

const sheet = (runOffWhy?: string) =>
  renderToStaticMarkup(
    createElement(PlaybookPicker, { playbooks, currentPlaybookId: 'pilatus', onRun: noop, onOpen: noop, onRerun: noop, ...(runOffWhy ? { runOffWhy } : {}) }),
  )
const buttonOf = (html: string, label: string) => html.match(new RegExp(`<button[^>]*aria-label="${label}[^"]*"[^>]*>`))?.[0] ?? ''

describe('the Run a playbook sheet while a run goes (B4.1)', () => {
  it('Re-run and Run are off, with the reason; View on another playbook stays on', () => {
    const html = sheet(RUN_GOING)
    expect(buttonOf(html, 'Re-run')).toContain('disabled')
    expect(buttonOf(html, 'Re-run')).toContain(`title="${RUN_GOING}"`)
    expect(buttonOf(html, 'Run Cority')).toContain('disabled')
    expect(buttonOf(html, 'View the review against QA Cority - Tyson')).not.toContain('disabled')
  })

  it('with no run going, every button is on', () => {
    const html = sheet()
    expect(html).not.toContain('disabled')
  })
})

describe('the library while a run goes (B4.1)', () => {
  it('says why, and its Run buttons are off', () => {
    const html = renderToStaticMarkup(
      createElement(LibraryList, { playbooks, isLoading: false, onReload: noop, onRun: noop, onOpen: noop, canRun: false, cannotRunWhy: RUN_GOING }),
    )
    expect(html).toContain(RUN_GOING)
    expect(buttonOf(html, 'Run Cority')).toContain('disabled')
  })
})

describe('the review head while another playbook runs (B4.1)', () => {
  it('its Re-run is off, with the reason', async () => {
    const { default: ReviewHead } = await import('../ReviewHead')
    const html = renderToStaticMarkup(
      createElement(ReviewHead, {
        counts: {},
        isRunning: false,
        isScrolled: false,
        onPositionChange: noop,
        onQueryChange: noop,
        onRerun: noop,
        others: {},
        query: '',
        title: 'QA Cority - Tyson',
        runOffWhy: RUN_GOING,
      } as never),
    )
    const rerun = html.match(/<button[^>]*aria-label="Re-run playbook"[^>]*>/)?.[0] ?? ''
    expect(rerun).toContain('disabled')
    expect(rerun).toContain(`title="${RUN_GOING}"`)
  })
})
