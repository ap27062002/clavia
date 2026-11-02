// The Intake list sorted on the server by a column's head (asked 2026-11-02).
//
// A wrong field here still builds and still draws a list, just in the wrong order, and a
// click that never turns round reads as the header being broken.
import { describe, expect, it } from 'vitest'
import { REQUEST_SORT_FIELD, requestSortBinding } from '@/data/intakeRecords'
import { nextSort } from '@/clavia/shared/ListPage'

describe('requestSortBinding', () => {
  it('is newest first, ties by id, when no column is pressed', () => {
    expect(requestSortBinding(null)).toEqual([
      { field: 'createdTime', order: 'DESC' },
      { field: 'id', order: 'DESC' },
    ])
  })
  it('sorts by the stored field of the pressed column, ties by id the same way', () => {
    expect(requestSortBinding({ key: 'due', dir: 1 })).toEqual([
      { field: 'properties.due', order: 'ASC' },
      { field: 'id', order: 'ASC' },
    ])
    expect(requestSortBinding({ key: 'assignee', dir: -1 })).toEqual([
      { field: 'properties.assigneeName', order: 'DESC' },
      { field: 'id', order: 'DESC' },
    ])
  })
  it('has a stored field for every column the Intake list draws', () => {
    expect(Object.keys(REQUEST_SORT_FIELD).sort()).toEqual(
      ['assignee', 'created', 'due', 'id', 'source', 'status', 'submitter', 'title'],
    )
  })
})

describe('nextSort', () => {
  it('sorts a new column A to Z first', () => {
    expect(nextSort(null, 'due')).toEqual({ key: 'due', dir: 1 })
    expect(nextSort({ key: 'title', dir: -1 }, 'due')).toEqual({ key: 'due', dir: 1 })
  })
  it('turns the same column round, and never goes back to unsorted', () => {
    expect(nextSort({ key: 'due', dir: 1 }, 'due')).toEqual({ key: 'due', dir: -1 })
    expect(nextSort({ key: 'due', dir: -1 }, 'due')).toEqual({ key: 'due', dir: 1 })
  })
})
