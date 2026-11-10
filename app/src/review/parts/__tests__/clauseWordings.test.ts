// The Word add-in's playbook clause sheet lists a clause's wordings as the playbook page does (LB-494).
import { describe, expect, it } from 'vitest'

import { clauseWordings } from '../PlaybookClauseSheet'

const clause = (fallbacks: string[]) => ({ id: 'c', title: 'Scope', startingPosition: 'S', notAcceptable: ['N'], fallbacks })

describe('the wordings of a playbook clause', () => {
  it('run Starting position, Not acceptable, then a lone Fallback', () => {
    expect(clauseWordings(clause(['F'])).map((w) => w.label)).toEqual(['Starting position', 'Not acceptable', 'Fallback'])
  })
  it('number every fallback once there are two, skipping blank ones', () => {
    expect(clauseWordings(clause(['F1', ' ', 'F2'])).map((w) => [w.label, w.text])).toEqual([
      ['Starting position', 'S'],
      ['Not acceptable', 'N'],
      ['Fallback 1', 'F1'],
      ['Fallback 2', 'F2'],
    ])
  })
})
