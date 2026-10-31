import { describe, expect, it } from 'vitest';

import { findPlaybookClause, playbookClauses, readStoredPlaybook } from '../storedPlaybook'

describe('reading a stored playbook', () => {
  it('reads sections and their clauses, with every field defaulted', () => {
    const playbook = readStoredPlaybook({
      name: 'NDA',
      sections: [{ id: 'sec_1', title: 'Basics', clauses: [{ id: 'cl_1', title: 'Term', fallbacks: ['One year', 3] }] }],
    })
    expect(playbook).toEqual({
      name: 'NDA',
      sections: [
        {
          id: 'sec_1',
          title: 'Basics',
          clauses: [{ id: 'cl_1', title: 'Term', startingPosition: '', notAcceptable: [], fallbacks: ['One year'] }],
        },
      ],
    })
  })

  it('wraps an old flat rules list into one section', () => {
    expect(playbookClauses({ name: 'Old', rules: [{ title: 'Venue' }] }).map((clause) => clause.id)).toEqual([
      'sec_default_cl_0',
    ])
  })

  it('reads an empty sections list as an empty playbook, even with old rules beside it', () => {
    expect(playbookClauses({ sections: [], rules: [{ title: 'Venue' }] })).toEqual([])
  })

  it('gives a repeated id a new one, so two clauses never share an id', () => {
    const ids = playbookClauses({
      sections: [{ id: 's', clauses: [{ id: 'a', title: 'One' }, { id: 'a', title: 'Two' }] }],
    }).map((clause) => clause.id)
    expect(new Set(ids).size).toBe(2)
  })

  it('is nothing for a record of neither shape', () => {
    expect(readStoredPlaybook({ name: 'x' })).toBeNull()
    expect(readStoredPlaybook(null)).toBeNull()
  })

  it('finds a clause by title, case and spaces ignored', () => {
    const row = { sections: [{ id: 's', clauses: [{ id: 'c', title: 'Governing Law' }] }] }
    expect(findPlaybookClause(row, '  governing law ')?.id).toBe('c')
    expect(findPlaybookClause(row, 'Venue')).toBeUndefined()
  })
})
