import { describe, expect, it } from 'vitest'
import { oneAtATime } from './oneAtATime'

describe('oneAtATime (dec.2026-10-29.one-call-at-a-time-per-control)', () => {
  it('drops a second press while the first call runs', async () => {
    const gate = oneAtATime()
    let calls = 0
    let release!: () => void
    const work = () =>
      new Promise<string>((resolve) => {
        calls++
        release = () => resolve('done')
      })
    const first = gate.run(work)
    const second = await gate.run(work)
    expect(second).toBeUndefined()
    expect(calls).toBe(1)
    release()
    expect(await first).toBe('done')
  })

  it('lets the next press through once the call has ended, also after a failure', async () => {
    const gate = oneAtATime()
    await expect(gate.run(() => Promise.reject(new Error('refused')))).rejects.toThrow('refused')
    expect(gate.running).toBe(false)
    expect(await gate.run(async () => 2)).toBe(2)
  })
})
