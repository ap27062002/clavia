import { describe, expect, it } from 'vitest'

import type { PlaybookComment } from '@/data/playbookComments'

import { onVersion, openCount } from './PlaybookComments'

// LB-602 (Apoorva Ankit, A on the ticket): a playbook's Comments pane and its badge hold only the
// threads of the version on view; no other version's thread is shown.
const thread = (id: string, version: number | undefined, status = 'open') => ({ id, version, status }) as unknown as PlaybookComment
const threads = [thread('v2-open', 2), thread('v4-open', 4), thread('v4-done', 4, 'resolved'), thread('old', undefined)]
const on = (version: number | undefined, newest: boolean) => threads.filter((t) => onVersion(t, version, newest)).map((t) => t.id)

describe('the threads a playbook shows for the version on view', () => {
  it('are that version’s alone when an older version is on view', () => {
    expect(on(2, false)).toEqual(['v2-open'])
  })

  it('on the newest, are its own and the threads that name no version', () => {
    expect(on(4, true)).toEqual(['v4-open', 'v4-done', 'old'])
  })

  it('are every thread while the version on view is not known', () => {
    expect(on(undefined, true)).toHaveLength(4)
  })

  it('give the badge the open threads of that version only', () => {
    expect(openCount(threads.filter((t) => onVersion(t, 2, false)))).toBe(1)
    expect(openCount(threads.filter((t) => onVersion(t, 4, true)))).toBe(2)
  })
})
