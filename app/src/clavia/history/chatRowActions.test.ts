import { describe, expect, it } from 'vitest'
import { rowRight } from './chatRowActions'

const known = { loading: false }
const commenter = { ...known, canEdit: false, canDelete: false }
const contributor = { ...known, canEdit: true, canDelete: false }
const owner = { ...known, canEdit: true, canDelete: true }

describe('rowRight (LB-1260)', () => {
  // the list's rights carry the app-wide role every user holds: EDIT on every chat
  const listed = { permissions: ['VIEW', 'CREATE', 'EDIT', 'COMMENT'] }

  it('offers a Commenter neither Rename nor Delete, though the list says EDIT', () => {
    expect(rowRight(listed, 'EDIT', commenter)).toBe('no')
    expect(rowRight(listed, 'DELETE', commenter)).toBe('no')
  })

  it('offers a Contributor Rename but not Delete', () => {
    expect(rowRight({ permissions: ['ALL'] }, 'EDIT', contributor)).toBe('yes')
    expect(rowRight({ permissions: ['ALL'] }, 'DELETE', contributor)).toBe('no')
  })

  it('offers the owner both', () => {
    expect(rowRight({}, 'EDIT', owner)).toBe('yes')
    expect(rowRight({}, 'DELETE', owner)).toBe('yes')
  })

  it('holds the item while the grant is read, and never draws what the list refuses', () => {
    expect(rowRight({}, 'EDIT', { ...owner, loading: true })).toBe('wait')
    expect(rowRight(listed, 'DELETE', { ...owner, loading: true })).toBe('no')
  })
})
