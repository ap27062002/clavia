import { describe, expect, it } from 'vitest'
import { submittedTo } from './submittedTo'

describe('submittedTo (LB-867)', () => {
  it('names the owner routing picked', () => {
    expect(submittedTo({ route: { assigneeName: 'Ada Park' } })).toBe('Ada Park')
  })

  it('names the raiser stored on the row when no rule ran (a request legal raised)', () => {
    expect(submittedTo({ route: { assigneeName: '' }, request: { assigneeName: 'Grace Lee' } })).toBe('Grace Lee')
    expect(submittedTo({ request: { assigneeName: ' Grace Lee ' } })).toBe('Grace Lee')
  })

  it('prefers the routed owner over the row', () => {
    expect(submittedTo({ route: { assigneeName: 'Ada Park' }, request: { assigneeName: 'Grace Lee' } })).toBe('Ada Park')
  })

  it('is nobody when neither names an owner, so the request waits in Unassigned', () => {
    expect(submittedTo({})).toBeUndefined()
    expect(submittedTo({ route: { fell: true, assigneeName: '  ' }, request: { assigneeName: null } })).toBeUndefined()
    expect(submittedTo({ request: { assigneeName: 42 } })).toBeUndefined()
  })
})
