import { describe, expect, it } from 'vitest'
import { whoHasIt } from './whoHasIt'
import { adaptRequest } from '@/data/intakeRecords'

describe('whoHasIt — the requester view names who has the request (LB-343)', () => {
  it('a named assignee has it', () => {
    expect(whoHasIt({ assignee_name: 'Grace Coleman' })).toEqual({ kind: 'person', name: 'Grace Coleman' })
  })
  it('a person beats a first pass: the lawyer has it', () => {
    expect(whoHasIt({ assignee_name: 'Grace Coleman', delegated_to: 'clavia_first_pass' })).toEqual({
      kind: 'person',
      name: 'Grace Coleman',
    })
  })
  it('a request a rule handed to Clavia end to end is Clavia’s', () => {
    expect(whoHasIt({ delegated_to: 'clavia' })).toEqual({ kind: 'clavia', name: 'Clavia' })
  })
  it('a first pass with no lawyer yet is Clavia’s', () => {
    expect(whoHasIt({ assignee_name: '  ', delegated_to: 'clavia_first_pass' })).toEqual({ kind: 'clavia', name: 'Clavia' })
  })
  it('nobody named and nothing delegated: nobody has it yet', () => {
    expect(whoHasIt({})).toBeNull()
    expect(whoHasIt({ assignee_name: null, delegated_to: null })).toBeNull()
  })
  it('reads delegatedTo off the stored request', () => {
    const r = adaptRequest({ id: 'x', number: 'RQ-1', delegatedTo: 'clavia', handling: 'ai' } as Parameters<typeof adaptRequest>[0])
    expect(r.delegated_to).toBe('clavia')
    expect(whoHasIt(r)).toEqual({ kind: 'clavia', name: 'Clavia' })
  })
})
