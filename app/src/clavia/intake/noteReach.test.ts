import { describe, expect, it } from 'vitest'
import { notePostedToast, noteReaches } from './noteReach'

// legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names (LB-318)
const request = {
  submitter_user_id: '101',
  deal_team: [{ user_id: '202' }, { user_id: '303' }],
}

describe('who a note reaches outside legal', () => {
  it('names the person who asked when the note mentions them', () => {
    expect(noteReaches([{ userId: '101', name: 'Roger Lee' }], request)).toEqual(['Roger Lee'])
  })
  it('names a stakeholder on the request when the note mentions them', () => {
    expect(noteReaches([{ userId: '202', name: 'Priya Shah' }], request)).toEqual(['Priya Shah'])
  })
  it('names nobody for a colleague who is neither the requester nor on the deal team', () => {
    expect(noteReaches([{ userId: '999', name: 'Ana Ortiz' }], request)).toEqual([])
  })
  it('names nobody for a note that mentions no one', () => {
    expect(noteReaches([], request)).toEqual([])
  })
  it('names each person once, in the order named', () => {
    expect(
      noteReaches(
        [
          { userId: '303', name: 'Tom Hale' },
          { userId: '101', name: 'Roger Lee' },
          { userId: '303', name: 'Tom Hale' },
        ],
        request,
      ),
    ).toEqual(['Tom Hale', 'Roger Lee'])
  })
})

describe('the toast after legal posts a note', () => {
  it('says it stays inside legal when it reaches nobody outside legal', () => {
    expect(notePostedToast([])).toBe('Posted. This stays inside legal.')
  })
  it('names the one person it reaches', () => {
    expect(notePostedToast(['Roger Lee'])).toBe('Posted. Roger Lee can see this.')
  })
  it('names everyone it reaches', () => {
    expect(notePostedToast(['Roger Lee', 'Priya Shah', 'Tom Hale'])).toBe('Posted. Roger Lee, Priya Shah and Tom Hale can see this.')
  })
})
