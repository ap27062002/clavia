// The editor's pure rules, testable without rendering it.
import { describe, expect, it } from 'vitest'

import { CLAUSE_FIELDS, MAX_FALLBACKS, toPayload, UNKNOWN_USER, personLabel } from '@/data'
import {
  canAddFallback,
  commentsBeside,
  isNarrowPlaybook,
  desiredClauseRows,
  editedSince,
  fallbackLabel,
  listedVersionNumber,
  parseSnapshot,
  positionCards,
  snapshotClauseCount,
  viewedVersionNumber,
  refusedClauseNames,
  refusalWords,
  snapshotClauseKeys,
  toClause,
  toPlaybook,
  toVersion,
  versionTimestamp,
  playbookIsGone,
  viewedVersionIndex,
  isReadOnlyDraftView,
} from '@/clavia/playbooks/playbookModel'

describe('editedSince', () => {
  const was = { clause_key: 'k', starting_position: 'A', fallback_1: 'B', clause_order: 1 }
  it('keeps only the fields edited here, so a change made elsewhere to the others stands', () => {
    expect(editedSince({ ...was, fallback_1: 'B2' }, was)).toEqual({ fallback_1: 'B2' })
  })
  it('is empty when nothing was edited here', () => {
    expect(editedSince({ ...was }, was)).toEqual({})
  })
  it('counts every field of a clause that is new here', () => {
    expect(editedSince(was, undefined)).toEqual(was)
  })
})

describe('who owns a playbook and who changed it last', () => {
  const names = new Map([['116306', 'hk']])
  const lookup = { names, loading: false }
  const userName = (id: string | undefined, stored?: string) => personLabel(lookup, id, stored)
  const row = {
    id: 'e_1',
    playbook_key: 'playbook-a',
    status: 'draft' as const,
    // a member key an older row still carries: never read
    owner: 'ana.ruiz',
    ownerUserId: '116306',
    lastModifiedBy: '116306',
  }

  it('names the platform user who created the row, not the stored member key', () => {
    expect(toPlaybook(row, [], [], userName).owner).toBe('hk')
  })

  it('names the platform user who saved it last', () => {
    expect(toPlaybook(row, [], [], userName).updatedBy).toBe('hk')
  })

  it('says Unknown user for an id the lookup gives no name, and falls back to nobody else (LB-291)', () => {
    const pb = toPlaybook({ ...row, ownerUserId: '109625', lastModifiedBy: '-1' }, [], [], userName)
    expect(pb.owner).toBe(UNKNOWN_USER)
    expect(pb.updatedBy).toBe(UNKNOWN_USER)
  })

  it('shows no name while the names load', () => {
    const loading = { names: new Map<string, string>(), loading: true }
    const pb = toPlaybook(row, [], [], (id, stored) => personLabel(loading, id, stored))
    expect(pb.owner).toBe('')
    expect(pb.updatedBy).toBe('')
  })

  it('reads a version written with the Unknown user placeholder as Unknown user, not as a name', () => {
    const v = { id: 'v', version_key: 'playbook-a-v1', playbook: 'playbook-a', number: 1, by_label: UNKNOWN_USER, ownerUserId: '109625' }
    expect(toVersion(v, 'A', userName).by).toBe(UNKNOWN_USER)
  })

  it('credits a version to the user whose run wrote it, over the stored label', () => {
    const v = { id: 'v', version_key: 'playbook-a-v1', playbook: 'playbook-a', number: 1, by: 'ana-ruiz', by_label: 'Ana Ruiz', ownerUserId: '116306' }
    expect(toVersion(v, 'A', userName).by).toBe('hk')
  })

  it('keeps the stored label only for a version written from outside the app', () => {
    const v = { id: 'v', version_key: 'playbook-a-v1', playbook: 'playbook-a', number: 1, by_label: 'Assistant', ownerUserId: '51870' }
    expect(toVersion(v, 'A', userName).by).toBe('Assistant')
  })
})

describe("a version's title and when it was taken, as the version menu shows them", () => {
  const userName = () => ''
  const base = { id: 'v', version_key: 'playbook-a-v2', playbook: 'playbook-a', number: 2 }

  it('reads the Enterprise Brain import\'s version as its number, as every version is named (LB-288)', () => {
    const imported = { ...base, number: 1, name: 'Imported from Enterprise Brain', snapshot: JSON.stringify({ name: 'NDA', clauses: [] }) }
    expect(toVersion(imported, 'A', userName).name).toBe('Version 1')
  })

  it('is titled by its own name, else the name its snapshot was taken under', () => {
    expect(toVersion({ ...base, name: 'Tighter caps' }, 'A', userName).name).toBe('Tighter caps')
    expect(toVersion({ ...base, snapshot: JSON.stringify({ name: 'Old name', clauses: [] }) }, 'A', userName).name).toBe('Old name')
    expect(toVersion(base, 'A', userName).name).toBe('v2')
    expect(toVersion({ ...base, snapshot: '{not json' }, 'A', userName).name).toBe('v2')
  })

  it('cannot be opened when its snapshot cannot be read', () => {
    expect(toVersion({ ...base, snapshot: '{not json' }, 'A', userName).snap.unreadable).toBe(true)
    expect(toVersion({ ...base, snapshot: JSON.stringify({ clauses: [] }) }, 'A', userName).snap.unreadable).toBeUndefined()
  })

  const now = new Date(2026, 9, 31, 15, 0)
  const at = (y: number, m: number, d: number) => new Date(y, m, d, 9, 5).getTime()
  it('says Today, Yesterday, and N days ago inside a week, with the 24-hour time', () => {
    expect(versionTimestamp(at(2026, 9, 31), now)).toEqual({ date: 'Today', time: '09:05' })
    expect(versionTimestamp(at(2026, 9, 30), now).date).toBe('Yesterday')
    expect(versionTimestamp(at(2026, 9, 25), now).date).toBe('6 days ago')
  })
  it('then the date, with the year once it is another year', () => {
    expect(versionTimestamp(at(2026, 9, 24), now).date).toBe('Oct 24')
    expect(versionTimestamp(at(2025, 2, 3), now).date).toBe('3 Mar 2025')
  })
})

describe('the fourth fallback', () => {
  const row = {
    id: 'e_c',
    clause_key: 'pb-c1',
    playbook: 'pb',
    section: 'General',
    section_order: 1,
    clause_order: 1,
    title: 'Liability',
    fallback_1: 'One',
    fallback_2: 'Two',
    fallback_3: 'Three',
    fallback_4: 'Four',
    fallback_4_drafting: 'Four, drafted.',
  }

  it('is read from the stored row, after the other three', () => {
    expect(toClause(row).fallbacks.map((f) => f.text)).toEqual(['One', 'Two', 'Three', 'Four'])
    expect(toClause(row).fallbacks[3]).toEqual({ text: 'Four', language: 'Four, drafted.' })
  })

  it('keeps an empty third in place under a filled fourth, so saving does not renumber it', () => {
    expect(toClause({ ...row, fallback_3: '' }).fallbacks.map((f) => f.text)).toEqual(['One', 'Two', '', 'Four'])
  })

  it('is written back to fallback_4, and a clause with three blanks it', () => {
    const [written] = desiredClauseRows('pb', [toClause(row)])
    expect(written).toMatchObject({ fallback_4: 'Four', fallback_4_drafting: 'Four, drafted.' })
    const [three] = desiredClauseRows('pb', [{ ...toClause(row), fallbacks: toClause(row).fallbacks.slice(0, 3) }])
    expect(three).toMatchObject({ fallback_3: 'Three', fallback_4: '', fallback_4_drafting: '' })
  })

  // LB | playbook.edit may write fallback_4 after this sheet read the clause with three. A later
  // save here of another field writes only what was edited, on top of the stored row (the merge
  // persistOnce makes: `{ ...toPayload(have), ...editedSince(want, was) }`), so the fourth stays.
  it('is kept when another field is saved after it was written elsewhere', () => {
    const three = { ...toClause(row), fallbacks: toClause(row).fallbacks.slice(0, 3) }
    const [was] = desiredClauseRows('pb', [three])
    const [want] = desiredClauseRows('pb', [{ ...three, topic: 'Liability cap' }])
    const edited = editedSince(want, was)
    expect(edited).toEqual({ title: 'Liability cap' })
    expect({ ...toPayload(row), ...edited }).toMatchObject({ title: 'Liability cap', fallback_4: 'Four', fallback_4_drafting: 'Four, drafted.' })
  })

  it('is every write field, so an update that replaces the properties keeps it', () => {
    expect(CLAUSE_FIELDS).toContain('fallback_4')
    expect(CLAUSE_FIELDS).toContain('fallback_4_drafting')
  })

  it('is room the editor offers, and the last of it', () => {
    expect(MAX_FALLBACKS).toBe(4)
    const clause = toClause(row)
    expect(canAddFallback({ ...clause, fallbacks: clause.fallbacks.slice(0, 3) })).toBe(true)
    expect(canAddFallback(clause)).toBe(false)
  })

  it('survives a published snapshot in either shape', () => {
    const asRow = { id: 'v', version_key: 'pb-v1', playbook: 'pb', number: 1, snapshot: JSON.stringify({ name: 'P', clauses: [row] }) }
    expect(parseSnapshot(asRow, 'P').clauses[0]!.fallbacks).toHaveLength(4)
    const fallbacks = ['a', 'b', 'c', 'd', 'e'].map((text) => ({ text, language: '' }))
    const asModel = { ...asRow, snapshot: JSON.stringify({ name: 'P', clauses: [{ id: 'c1', topic: 'Liability', fallbacks }] }) }
    // a fifth is more than the object holds, so it is not shown as if it would save
    expect(parseSnapshot(asModel, 'P').clauses[0]!.fallbacks.map((f) => f.text)).toEqual(['a', 'b', 'c', 'd'])
  })
})

describe('a clause of a published version', () => {
  // PB-23: the publish automation writes `id` (the clause key without `<playbook_key>-`), and
  // the snapshot was read as `snap-<n>`, which matched no stored clause: a comment on a
  // published clause's words was never saved
  const snap = {
    id: 'v',
    version_key: 'pb-v1',
    playbook: 'pb',
    number: 1,
    snapshot: JSON.stringify({
      name: 'P',
      clauses: [
        { id: 'term', section: 'General', section_order: 1, clause_order: 1, title: 'Term', starting_position: '5 years.' },
        { id: 'blank', section: 'General', section_order: 1, clause_order: 2 },
      ],
    }),
  }
  it('keeps the key the snapshot gives it, even with no wording', () => {
    expect(parseSnapshot(snap, 'P').clauses.map((c) => c.id)).toEqual(['term', 'blank'])
    expect(parseSnapshot(snap, 'P').clauses[0]).toMatchObject({ topic: 'Term', preferred: '5 years.' })
  })
  it('is found among the stored clauses with the playbook key put back in front', () => {
    expect(snapshotClauseKeys('term', 'pb')).toEqual(['term', 'pb-term'])
    expect(snapshotClauseKeys('pb-term', 'pb')).toEqual(['pb-term'])
  })
})

describe('the position cards of a clause', () => {
  const fb = (text: string) => ({ text, language: '' })
  // LB-494: as the reference app — Starting Position, Not acceptable, then the fallbacks
  it('run Starting Position, Not acceptable, then the fallbacks', () => {
    expect(positionCards({ fallbacks: [fb('a'), fb('b'), fb('c')] }).map((p) => p.label)).toEqual([
      'Starting Position',
      'Not acceptable',
      'Fallback 1',
      'Fallback 2',
      'Fallback 3',
    ])
    expect(positionCards({ fallbacks: [] }).map((p) => p.label)).toEqual(['Starting Position', 'Not acceptable'])
  })
  it('name a lone fallback just Fallback', () => {
    expect(positionCards({ fallbacks: [fb('a')] }).map((p) => p.label)).toEqual(['Starting Position', 'Not acceptable', 'Fallback'])
  })
  // QA on LB-494: "in case 2 fallbacks, first fallback should say fallback 1"
  it('number every fallback once there are two', () => {
    expect(positionCards({ fallbacks: [fb('a'), fb('b')] }).map((p) => p.label)).toEqual([
      'Starting Position',
      'Not acceptable',
      'Fallback 1',
      'Fallback 2',
    ])
  })
  it('keeps each fallback card on its own fallback, and puts one added last', () => {
    const cards = positionCards({ fallbacks: [fb('a'), fb('')] })
    expect(cards.filter((p) => p.kind === 'fallback').map((p) => (p.kind === 'fallback' ? p.index : -1))).toEqual([0, 1])
    expect(cards.at(-1)).toEqual({ kind: 'fallback', label: 'Fallback 2', index: 1 })
  })
})

describe('the name of a fallback', () => {
  it('is Fallback alone, and numbered from 1 among two or more', () => {
    expect(fallbackLabel(0, 1)).toBe('Fallback')
    expect(fallbackLabel(0, 2)).toBe('Fallback 1')
    expect(fallbackLabel(1, 2)).toBe('Fallback 2')
    expect(fallbackLabel(3, 4)).toBe('Fallback 4')
  })
})

describe('the clause list in a narrow playbook', () => {
  // LB-290: narrow (comments open, or docked beside the chat), the list stays beside the sheet
  // (slimmer, in CSS); only the width decides "narrow"
  it('is narrow below 720px wide, and not before it is measured', () => {
    expect(isNarrowPlaybook(1000)).toBe(false)
    expect(isNarrowPlaybook(560)).toBe(true)
    expect(isNarrowPlaybook(0)).toBe(false)
  })
  it('lays the comments over the sheet when both cannot fit side by side', () => {
    expect(commentsBeside(1200)).toBe('beside')
    expect(commentsBeside(640)).toBe('over')
    expect(commentsBeside(300)).toBe('over')
    expect(commentsBeside(0)).toBe('beside')
  })
})

describe('refusedClauseNames', () => {
  it('names each refused clause by its title, never its key', () => {
    expect(
      refusedClauseNames([
        { clause_key: 'pb-1-a', clause_title: 'Audit', missing: ['starting_position'] },
        { clause_key: 'pb-1-b', clause_title: '  Notices ', missing: ['starting_position'] },
      ]),
    ).toEqual(['Audit', 'Notices'])
  })
  it('says Untitled clause for a clause with no title, or a title of only spaces', () => {
    expect(refusedClauseNames([{ clause_title: '' }, { clause_title: '   ' }, {}])).toEqual([
      'Untitled clause',
      'Untitled clause',
      'Untitled clause',
    ])
  })
})

describe('playbookIsGone', () => {
  it('is still opening while a read is out', () => {
    expect(playbookIsGone({ loading: true, row: undefined })).toBe(false)
  })

  it('is still opening once the row is read and the draft is not seeded yet', () => {
    expect(playbookIsGone({ loading: false, row: { playbook_key: 'p1' } })).toBe(false)
  })

  it('is gone only when the reads have answered with no row', () => {
    expect(playbookIsGone({ loading: false, row: undefined })).toBe(true)
  })
})

describe('viewedVersionIndex (LB-913 round 3)', () => {
  it('the version switcher always wins, for owner and non-owner alike', () => {
    expect(viewedVersionIndex({ requested: 0, owner: true, published: 2, last: 3 })).toBe(0)
    expect(viewedVersionIndex({ requested: 1, owner: false, published: 2, last: 3 })).toBe(1)
  })

  it('the owner, with no version requested, opens on the newest', () => {
    expect(viewedVersionIndex({ requested: null, owner: true, published: 2, last: 3 })).toBe(3)
    // even with no version at all (a brand-new draft): the owner's own live draft, not -1
    expect(viewedVersionIndex({ requested: null, owner: true, published: null, last: -1 })).toBe(-1)
  })

  it('a non-editor opens on the published version, when one exists', () => {
    expect(viewedVersionIndex({ requested: null, owner: false, published: 2, last: 3 })).toBe(2)
  })

  it('a non-editor on a playbook that has never been published opens the live draft (null), never the empty "last" index of a versions array that does not exist', () => {
    expect(viewedVersionIndex({ requested: null, owner: false, published: null, last: -1 })).toBeNull()
  })
})

describe('the version number the list and a read-only canvas both name (LB-1277)', () => {
  it('reads the published version for a live playbook, and the playbook\'s own number otherwise', () => {
    expect(listedVersionNumber({ status: 'live', published_version: 3, version: 5 })).toBe(3)
    expect(listedVersionNumber({ status: 'draft', published_version: 3, version: 5 })).toBe(5)
    expect(listedVersionNumber({ status: 'live', published_version: undefined, version: 5 })).toBe(5)
    expect(listedVersionNumber({ status: 'draft', published_version: undefined, version: undefined })).toBe(1)
  })
  it("the canvas mark reads the version on screen's own number", () => {
    const versions = [{ number: 1, name: 'v1', when: '', by: '', snap: { name: '', description: '', clauses: [] } },
                      { number: 2, name: 'v2', when: '', by: '', snap: { name: '', description: '', clauses: [] } }]
    expect(viewedVersionNumber({ index: 0, versions, fallback: 2 })).toBe(1)
    expect(viewedVersionNumber({ index: 1, versions, fallback: 2 })).toBe(2)
  })
  it("and falls back to the list's own number when the version row states none, so the two screens agree", () => {
    const versions = [{ name: 'v1', when: '', by: '', snap: { name: '', description: '', clauses: [] } }]
    expect(viewedVersionNumber({ index: 0, versions, fallback: 3 })).toBe(3)
    // the never-published draft: no version row at all, so the playbook's own number
    expect(viewedVersionNumber({ index: null, versions: [], fallback: 1 })).toBe(1)
  })
})

describe('snapshotClauseCount (LB-1277): how many clauses a version holds, when that is known', () => {
  const version = (snapshot?: string) => ({ id: 'v', version_key: 'p-v1', playbook: 'p', number: 1, snapshot })
  it('counts the clauses the saved text holds, in either shape the snapshots come in', () => {
    expect(snapshotClauseCount(version(JSON.stringify({ clauses: [{ id: 'a' }, { id: 'b' }] })))).toBe(2)
    expect(snapshotClauseCount(version(JSON.stringify({ clauses: [{ clause_key: 'a', title: 'A' }] })))).toBe(1)
  })
  it('says nothing when there is no saved text, or it cannot be read', () => {
    expect(snapshotClauseCount(version(undefined))).toBeUndefined()
    expect(snapshotClauseCount(version('  '))).toBeUndefined()
    expect(snapshotClauseCount(version('{not json'))).toBeUndefined()
  })
})

describe('isReadOnlyDraftView (LB-913 round 3): whose empty state a draft with no clauses shows', () => {
  it('a non-editor viewing a never-published draft: the draft empty state, not "published"', () => {
    expect(isReadOnlyDraftView(null, true)).toBe(true)
  })
  it('the owner, editing the live draft: not a read-only draft view at all', () => {
    expect(isReadOnlyDraftView(null, false)).toBe(false)
  })
  it('a real, numbered version (published, or an older one) is never a read-only DRAFT view, whatever readOnly is', () => {
    expect(isReadOnlyDraftView(0, true)).toBe(false)
    expect(isReadOnlyDraftView(2, false)).toBe(false)
  })
})

describe('refusalWords', () => {
  it('shows a refused publish in its own words, without the automation tag', () => {
    expect(refusalWords('Refused: No playbook found with key playbook-st3d88.')).toBe('No playbook found with key playbook-st3d88.')
    expect(refusalWords('Add at least one clause before you publish. This playbook has no clauses, so nothing was written.')).toBe(
      'Add at least one clause before you publish. This playbook has no clauses, so nothing was written.',
    )
  })
})
