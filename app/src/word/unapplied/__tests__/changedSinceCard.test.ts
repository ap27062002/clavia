// B1.11: an apply refused because the clause changed since the run says so, and offers Re-run in
// place of Try again (legal-document.apply-suggestion.r.a-changed-clause-is-refused).
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { UnappliedCard } from '../UnappliedCard'
import { applyCardStateFor, applyOutcomeMessage } from '../unapplied'

const noop = () => undefined
const render = (code: string, withRerun: boolean) =>
  renderToStaticMarkup(
    createElement(UnappliedCard, {
      title: 'Notices',
      state: applyCardStateFor(code)!,
      message: applyOutcomeMessage(code),
      onRetry: noop,
      onDismiss: noop,
      ...(withRerun ? { onRerun: noop } : {}),
    }),
  )

describe('a clause that changed since the run', () => {
  it('fails, says the clause changed since, and offers Re-run, not Try again', () => {
    expect(applyCardStateFor('changed-since')).toBe('failed')
    const html = render('changed-since', true)
    expect(html).toContain('changed in the document since the playbook ran')
    expect(html).toContain('Re-run')
    expect(html).not.toContain('Try again')
    expect(html).toContain('Dismiss')
  })

  it('any other failure keeps Try again', () => {
    const html = render('not-found', false)
    expect(html).toContain('Try again')
    expect(html).not.toContain('Re-run')
  })
})
