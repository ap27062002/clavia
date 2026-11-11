import { describe, expect, it } from 'vitest'
import { isDeletePending, runPendingDeletes, scheduleDelete } from '@/clavia/playbooks/pendingDelete'
import { loginHref, sessionAlreadyOver } from './signOut'

describe('signing out (LB-573)', () => {
  it("lands on the app's own sign-in page at its domain and when path-hosted", () => {
    expect(loginHref('')).toBe('/login')
    expect(loginHref('/c/app1')).toBe('/c/app1/login')
  })

  it('counts only a 401 as a session already over', () => {
    expect(sessionAlreadyOver({ status: 401 })).toBe(true)
    expect(sessionAlreadyOver({ status: 500 })).toBe(false)
    expect(sessionAlreadyOver(new TypeError('Failed to fetch'))).toBe(false)
    expect(sessionAlreadyOver(undefined)).toBe(false)
  })
})

describe('a delete in its Undo window at sign-out (LB-573)', () => {
  it('has answered before runPendingDeletes settles', async () => {
    let answered = false
    scheduleDelete('pb-1', () => new Promise<void>((done) => setTimeout(() => ((answered = true), done()), 0)), 60000)
    await runPendingDeletes()
    expect(answered).toBe(true)
    expect(isDeletePending('pb-1')).toBe(false)
  })

  it('settles even when one delete throws before it starts, and still sends the others', async () => {
    let sent = false
    scheduleDelete('pb-bad', () => {
      throw new Error('no id')
    }, 60000)
    scheduleDelete('pb-good', async () => void (sent = true), 60000)
    const results = await runPendingDeletes()
    expect(results.map((r) => r.status).sort()).toEqual(['fulfilled', 'rejected'])
    expect(sent).toBe(true)
  })
})
