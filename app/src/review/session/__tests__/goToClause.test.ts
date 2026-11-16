import { describe, expect, it, vi } from 'vitest'

import { goToClauseIn } from '../goToClause'

// LB-895: opening a missing clause's card marked the wrong text, because Go to looked for the
// clause's title. A missing clause has no words in the document: it goes to where it would be added.

const located = { ok: true, error: null, data: null }
const hostWith = () => ({ goto: vi.fn(async () => located), gotoAddPoint: vi.fn(async () => located) })

describe('Go to on a review card (LB-895)', () => {
  it('finds a clause in the document by its words', async () => {
    const host = hostWith()
    await goToClauseIn(host, { position: 'fallback' }, 'The Supplier shall deliver within thirty days.')
    expect(host.goto).toHaveBeenCalledWith('The Supplier shall deliver within thirty days.')
    expect(host.gotoAddPoint).not.toHaveBeenCalled()
  })

  it('takes a missing clause to where it would be added, never looking for its title', async () => {
    const host = hostWith()
    await goToClauseIn(host, { position: 'missing', addAt: { number: '3', title: 'Confidentiality' } }, 'Definition of Confidential Information')
    expect(host.gotoAddPoint).toHaveBeenCalledWith({ number: '3', title: 'Confidentiality' })
    expect(host.goto).not.toHaveBeenCalled()
  })

  it('takes a missing clause with no place named to the end of the document', async () => {
    const host = hostWith()
    await goToClauseIn(host, { position: 'missing', addAt: {} }, 'Definition of Confidential Information')
    expect(host.gotoAddPoint).toHaveBeenCalledWith({})
    expect(host.goto).not.toHaveBeenCalled()
  })

  it('goes nowhere for a missing clause the playbook wants left out, or a host with no add point', async () => {
    const host = hostWith()
    expect((await goToClauseIn(host, { position: 'missing' }, 'Non-compete')).ok).toBe(false)
    const web = { goto: vi.fn(async () => located) }
    expect((await goToClauseIn(web, { position: 'missing', addAt: {} }, 'Non-compete')).ok).toBe(false)
    expect(host.goto).not.toHaveBeenCalled()
    expect(web.goto).not.toHaveBeenCalled()
  })
})
