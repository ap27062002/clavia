// The JSON columns and the status vocabulary bridge.
//
// Both of these have already produced real bugs that a type checker cannot see, because
// both are about the SHAPE of text the platform stores and the automations also write:
//   * `request_details_json` was read as a bare `{type: [labels]}` map when the real column
//     is `{details: {...}, options: [...]}`. The reader looked right and returned nothing.
//   * `readChannels` was not matching the `ackText` key. It was masked because the default
//     text happened to equal the stored text, so the screen looked correct — and a save
//     would have added a SECOND key beside the live one, leaving the automations reading the
//     old sentence while the screen showed the new.
// Both writers share one rule worth guarding above all: the intake automations write these
// same columns, so a save that serialises only the fields this app reads DELETES whatever
// else lives there — silently, on a successful write.

import { describe, expect, it } from 'vitest'
import {
  doneLabel,
  statusLabel,
  statusRefusalInWords,
  toIso,
  adaptActivity,
  REQUEST_STATUS_LABEL,
  documentVersionsOf,
  stagePath,
  fromLegalStatus,
  legalStatusesFor,
  parseJsonColumn,
  readChannels,
  readRequestDetailOptions,
  readRequestDetails,
  dueEdit,
  followerId,
  maySeeRequesterView,
  requestTypeCode,
  requestTypeLabel,
  movesBack,
  followingWhere,
  typeEdit,
  urgentEdit,
  waitingOnEdit,
  toLegalStatus,
  writeChannels,
  writeRequestDetails,
  OPEN_STATUSES,
  adaptRequest,
  personName,
  counterpartyEdit,
  counterpartyNameEdit,
  dealEdit,
  dealNameEdit,
  dealOwnerEdit,
  expectedCloseEdit,
  governingLawEdit,
  proposedInEdit,
  DEAL_STAGE_LABEL,
  readMentions,
  mayAnswerLine,
  namesUser,
  reachesViewer,
  mergeSharingConfig,
  DUE_OPTIONS,
  DUE_OPTION_LABEL,
  DUE_WINDOWS,
  NO_DUE_DATE,
  dueWhere,
  requestSearch,
  requestReadWhere,
  NOBODY_HAS_IT,
  UNASSIGNED,
  type LegalActivityRow,
  requestWhere,
} from '@/data/intakeRecords'
import { SHARING } from '@/data/sharingConfig'

describe('parseJsonColumn', () => {
  it('reads valid json', () => {
    expect(parseJsonColumn<{ a: number }>('{"a":1}').value).toEqual({ a: 1 })
  })

  it('reports bad json rather than throwing', () => {
    const read = parseJsonColumn('{not json')
    expect(read.value).toBeUndefined()
    expect(read.error).toBeTruthy()
  })

  it('treats empty and absent as nothing stored, not as an error', () => {
    expect(parseJsonColumn('').value).toBeUndefined()
    expect(parseJsonColumn(null).value).toBeUndefined()
    expect(parseJsonColumn(undefined).value).toBeUndefined()
  })
})

describe('readRequestDetails', () => {
  // The real shape on this tenant.
  it('reads the details wrapper', () => {
    const parsed = { details: { NDA: ['Counterparty', 'Mutual or one-way'] }, options: ['x'] }
    expect(readRequestDetails(parsed)).toEqual([
      { type: 'NDA', fields: ['Counterparty', 'Mutual or one-way'] },
    ])
  })

  it('still reads the older bare map', () => {
    expect(readRequestDetails({ NDA: ['Counterparty'] })).toEqual([
      { type: 'NDA', fields: ['Counterparty'] },
    ])
  })

  it('still reads the older list of rows', () => {
    expect(readRequestDetails([{ type: 'NDA', fields: ['Counterparty'] }])).toEqual([
      { type: 'NDA', fields: ['Counterparty'] },
    ])
  })

  // `LB | intake.check_details` matches on these exact strings and puts them in
  // `missing_details`, so a tidied apostrophe would stop a request page recognising what
  // came back. The curly apostrophe below is the real character in the real label.
  it('hands every label back byte-for-byte', () => {
    const label = 'What it’s for'
    expect(readRequestDetails({ details: { Advice: [label] } })[0]?.fields[0]).toBe(label)
  })

  it('is empty for nothing, not undefined', () => {
    expect(readRequestDetails(undefined)).toEqual([])
    expect(readRequestDetails('a string')).toEqual([])
  })
})

describe('readRequestDetailOptions', () => {
  it('prefers the stored catalogue', () => {
    const parsed = { details: { NDA: ['Counterparty'] }, options: ['Counterparty', 'Deal value'] }
    expect(readRequestDetailOptions(parsed)).toEqual(['Counterparty', 'Deal value'])
  })

  it('falls back to the labels already in use, deduplicated', () => {
    const parsed = { details: { NDA: ['Counterparty'], Advice: ['Counterparty', 'The question'] } }
    expect(readRequestDetailOptions(parsed)).toEqual(['Counterparty', 'The question'])
  })
})

describe('writeRequestDetails', () => {
  // The headline guard. `options` is the catalogue that makes an edit safe, nothing in this
  // app edits it, and a `{details}`-only save would delete it on a successful write.
  it('keeps options, and every other key it does not read', () => {
    const original = { details: { NDA: ['Counterparty'] }, options: ['Counterparty'], who: 'legal' }
    const written = JSON.parse(writeRequestDetails(original, [{ type: 'NDA', fields: ['Deal value'] }]))
    expect(written.details).toEqual({ NDA: ['Deal value'] })
    expect(written.options).toEqual(['Counterparty'])
    expect(written.who).toBe('legal')
  })

  it('writes an array original back as an array', () => {
    const written = JSON.parse(
      writeRequestDetails([{ type: 'NDA', fields: ['a'] }], [{ type: 'NDA', fields: ['b'] }]),
    )
    expect(written).toEqual([{ type: 'NDA', fields: ['b'] }])
  })

  it('keeps a bare map bare rather than wrapping it', () => {
    const written = JSON.parse(writeRequestDetails({ NDA: ['a'] }, [{ type: 'NDA', fields: ['b'] }]))
    expect(written).toEqual({ NDA: ['b'] })
  })

  it('writes the wrapper shape when there was nothing stored', () => {
    const written = JSON.parse(writeRequestDetails(null, [{ type: 'NDA', fields: ['a'] }]))
    expect(written).toEqual({ details: { NDA: ['a'] } })
  })
})

describe('readChannels', () => {
  it('falls back to defaults when nothing is stored', () => {
    const read = readChannels(null)
    expect(read.acknowledge).toBe(true)
    expect(read.acknowledgeText).toContain('{first}')
  })

  it('reads ackText, the key the column really holds', () => {
    expect(readChannels({ ack: false, ackText: 'Got it, {first}.' })).toMatchObject({
      acknowledge: false,
      acknowledgeText: 'Got it, {first}.',
    })
  })

  it('still reads the older spellings', () => {
    expect(readChannels({ acknowledge_text: 'old' }).acknowledgeText).toBe('old')
    expect(readChannels({ acknowledgement: 'older' }).acknowledgeText).toBe('older')
  })

  it('reads the update flags nested under updates, or flat', () => {
    expect(readChannels({ updates: { picked: false, waiting: true, done: false } })).toMatchObject({
      updatePicked: false,
      updateWaiting: true,
      updateDone: false,
    })
    expect(readChannels({ picked: false })).toMatchObject({ updatePicked: false })
  })

  it('ignores a non-boolean where a boolean belongs', () => {
    expect(readChannels({ ack: 'yes' }).acknowledge).toBe(true)
  })
})

describe('writeChannels', () => {
  const next = {
    acknowledge: false,
    acknowledgeText: 'New sentence',
    updatePicked: false,
    updateWaiting: false,
    updateDone: false,
  }

  // The bug this file exists for. Writing `ackText` beside a live `acknowledge_text` would
  // leave the automations on the old sentence while the screen showed the new one.
  it('puts the text back under the key it found, never beside it', () => {
    const written = JSON.parse(writeChannels({ acknowledge_text: 'old', acknowledge: true }, next))
    expect(written.acknowledge_text).toBe('New sentence')
    expect(written.ackText).toBeUndefined()
    expect(written.acknowledge).toBe(false)
  })

  it('uses ackText and ack when there was no key to find', () => {
    const written = JSON.parse(writeChannels({}, next))
    expect(written.ackText).toBe('New sentence')
    expect(written.ack).toBe(false)
  })

  // This column is written by the intake automations too.
  it('keeps the keys this app never reads', () => {
    const original = { ackText: 'old', split: true, ignore: ['noreply@x.com'], ask: false, who: 'legal' }
    const written = JSON.parse(writeChannels(original, next))
    expect(written.split).toBe(true)
    expect(written.ignore).toEqual(['noreply@x.com'])
    expect(written.ask).toBe(false)
    expect(written.who).toBe('legal')
  })

  it('keeps the update flags nested when they were nested', () => {
    const written = JSON.parse(writeChannels({ updates: { picked: true, extra: 1 } }, next))
    expect(written.updates).toMatchObject({ picked: false, waiting: false, done: false, extra: 1 })
    expect(written.picked).toBeUndefined()
  })

  it('keeps them flat when they were flat', () => {
    const written = JSON.parse(writeChannels({ picked: true }, next))
    expect(written.picked).toBe(false)
    expect(written.updates).toBeUndefined()
  })
})

describe('the status vocabulary', () => {
  // The screens speak the stored vocabulary: one word per stored value, no collapsing. These
  // used to be four words over seven stored values, with drafting, negotiation and signature all
  // showing as an invented `progress` the store has never held.
  it('offers the book\'s seven, in the order the status menu draws them', () => {
    // legal-request.s.new, .drafting, .negotiation, .waiting, .signature, .done, .cancelled
    expect(Object.keys(REQUEST_STATUS_LABEL)).toEqual([
      'new',
      'drafting',
      'negotiation',
      'waiting',
      'signature',
      'done',
      'cancelled',
      'draft',
    ])
    expect(Object.values(REQUEST_STATUS_LABEL).slice(0, 7)).toEqual([
      'New',
      'Drafting',
      'Negotiation',
      'Waiting',
      'Out for signature',
      'Signed',
      'Cancelled',
    ])
  })

  // legal-request.s.done: "The store calls it Signed". It read "Done" while the UI had one word
  // for three working statuses and needed a word for the end of all of them.
  it('calls the finished status Signed, as the store does', () => {
    expect(REQUEST_STATUS_LABEL.done).toBe('Signed')
  })

  // The three waiting-side values (legal-request.s.waiting-on-*) are a different field,
  // `waitingOn`. They are not statuses and the menu never offers them.
  it('keeps the waiting sides out of the statuses', () => {
    for (const side of ['waiting-on-requester', 'waiting-on-counterparty', 'waiting-on-legal', 'requester', 'counterparty', 'legal']) {
      expect(REQUEST_STATUS_LABEL).not.toHaveProperty(side)
    }
  })

  it('reads and writes a status unchanged, there being nothing to bridge', () => {
    for (const status of ['new', 'drafting', 'negotiation', 'waiting', 'signature', 'done', 'cancelled', 'draft']) {
      expect(fromLegalStatus(status)).toBe(status)
      expect(toLegalStatus(status)).toBe(status)
    }
  })

  it('is undefined for nothing, so a missing status is not rendered as a word', () => {
    expect(fromLegalStatus(undefined)).toBeUndefined()
  })

  // A value this build has never heard of is carried through, not turned into something else:
  // the store may grow past this map, and hiding that hides the fact.
  it('carries a status it does not know straight through', () => {
    expect(fromLegalStatus('mediation')).toBe('mediation')
    expect(toLegalStatus('mediation')).toBe('mediation')
  })

  it('covers one stored status per menu choice, for the list filter', () => {
    expect(legalStatusesFor('signature')).toEqual(['signature'])
    expect(legalStatusesFor('done')).toEqual(['done'])
  })

  // The list's "Open" tab filters on this server-side. If a working status were missing
  // here, a request in it would vanish from Open while still being live.
  it('counts every working status as open, and neither end nor a draft', () => {
    for (const status of ['new', 'drafting', 'negotiation', 'waiting', 'signature']) {
      expect(OPEN_STATUSES).toContain(status)
    }
    expect(OPEN_STATUSES).not.toContain('done')
    expect(OPEN_STATUSES).not.toContain('cancelled')
    expect(OPEN_STATUSES).not.toContain('draft')
  })
})

describe('the request type bridge', () => {
  // Legal stores the LABEL; our UI and routing rules use the CODE.
  it('reads a code as its label and leaves a label alone', () => {
    expect(requestTypeLabel('contract_review')).toBe('Contract review')
    expect(requestTypeLabel('Contract review')).toBe('Contract review')
  })

  it('finds the code for a label whatever its case', () => {
    expect(requestTypeCode('Contract review')).toBe('contract_review')
    expect(requestTypeCode('contract review')).toBe('contract_review')
    expect(requestTypeCode('nda')).toBe('nda')
  })

  it('hands back an unknown value rather than losing it', () => {
    expect(requestTypeCode('Something new')).toBe('Something new')
  })
})

describe('requestSearch (feat.intake-list.scope.search, LB-899)', () => {
  // the words a two-word search over "Master Services Agreement Acme" comes to: each word
  // matched on its own, so the order and the words between them do not matter
  const titleHas = (w: string) => ({ property: 'properties.title', filter: { operator: 'ICONTAINS', value: w } })

  it('sends nothing for an empty box', () => {
    expect(requestSearch(undefined)).toEqual({ where: [] })
    expect(requestSearch('   ')).toEqual({ where: [] })
  })

  it('sends one word as the server search over title, number and detail, as before', () => {
    expect(requestSearch('  Acme ')).toEqual({
      search: { fields: ['properties.title', 'properties.number', 'properties.detail'], expression: 'Acme' },
      where: [],
    })
  })

  it('sends a request number on its own as the server search, as before', () => {
    expect(requestSearch('RQ-1107').search?.expression).toBe('RQ-1107')
    expect(requestSearch('RQ-1107').where).toEqual([])
  })

  it('finds a request by two words that are not next to each other: each word must be in the title', () => {
    expect(requestSearch('Master Acme')).toEqual({ where: [titleHas('Master'), titleHas('Acme')] })
  })

  it('matches the words in any order, with any space between them', () => {
    expect(requestSearch('  Acme \t  Master ')).toEqual({ where: [titleHas('Acme'), titleHas('Master')] })
  })

  it('takes the quotes and punctuation off each word, and keeps a hyphen inside it', () => {
    expect(requestSearch('"Master", (Acme)')).toEqual({ where: [titleHas('Master'), titleHas('Acme')] })
    expect(requestSearch('"RQ-1107"').search?.expression).toBe('RQ-1107')
    expect(requestSearch('Acme "RQ-1107".').where[1]).toEqual({ property: 'properties.number', filter: { operator: 'ICONTAINS', value: 'RQ-1107' } })
  })

  it('drops a word that was only punctuation', () => {
    expect(requestSearch('Master - Acme')).toEqual({ where: [titleHas('Master'), titleHas('Acme')] })
    expect(requestSearch(' -- " ')).toEqual({ where: [] })
    expect(requestSearch('Acme --').search?.expression).toBe('Acme')
  })

  it('sends at most 8 words', () => {
    const where = requestSearch('a b c d e f g h i j').where
    expect(where.map((l) => l.filter.value)).toEqual(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'])
  })

  it('looks for a bare number in the title only: the read takes no OR group', () => {
    expect(requestSearch('Acme 1107')).toEqual({ where: [titleHas('Acme'), titleHas('1107')] })
  })

  it('sends a two-word search ANDed after the view in the read itself', () => {
    const me = { userId: 'u1' }
    const where = requestReadWhere({ view: 'all' }, me, 'Master Acme')
    expect(where).toEqual([
      { property: 'properties.removed', filter: { operator: 'NOT_EQUAL', value: true } },
      { property: 'properties.status', filter: { operator: 'NOT_EQUAL', value: 'draft' } },
      titleHas('Master'),
      titleHas('Acme'),
    ])
    expect(requestReadWhere({ view: 'all' }, me, 'Acme')).toEqual(where.slice(0, 2))
  })

  it('looks for a request number among the words in the number, the rest in the title', () => {
    expect(requestSearch('Acme rq-1107')).toEqual({
      where: [titleHas('Acme'), { property: 'properties.number', filter: { operator: 'ICONTAINS', value: 'rq-1107' } }],
    })
  })
})

describe('followingWhere', () => {
  // pm:answers.md:89: the Following view is the requests where you are on the deal team and
  // are not the owner. `dealTeam[].userId` and `assignee` both hold platform user ids.
  it('is on the deal team and not the assignee', () => {
    expect(followingWhere('109625')).toEqual([
      { property: 'properties.dealTeam.userId', filter: { operator: 'IN', value: ['109625'] } },
      { property: 'properties.assignee', filter: { operator: 'NOT_EQUAL', value: '109625' } },
    ])
  })

  // A session that names nobody is on no deal team, so the view must narrow to NOTHING,
  // never widen to everyone — and must not drop the unassigned rows a NOT_EQUAL '' would.
  it('matches no row for a session that names nobody', () => {
    expect(followingWhere('')).toEqual([
      { property: 'properties.dealTeam.userId', filter: { operator: 'IN', value: [''] } },
    ])
  })
})

describe('followerId', () => {
  it('is the signed-in user’s platform id', () => {
    expect(followerId({ userId: '116306' })).toBe('116306')
    expect(followerId({ userId: ' 116306 ' })).toBe('116306')
  })

  // It must never become `''` (or the platform's "nobody" ids), which an `IN` filter would
  // compare against every row.
  it('is undefined for a session that names nobody', () => {
    expect(followerId({})).toBeUndefined()
    expect(followerId({ userId: '' })).toBeUndefined()
    expect(followerId({ userId: '   ' })).toBeUndefined()
    expect(followerId({ userId: '0' })).toBeUndefined()
    expect(followerId({ userId: '-1' })).toBeUndefined()
  })
})

describe('maySeeRequesterView', () => {
  // The requester view used to have no authority check at all — the address was the only
  // key, which is what `actor.link-guesser` names in the book. Everything here is about who
  // gets in, so a false pass is an exposure and worth guarding tightly.
  const req = { submitter_user_id: '116065', submitter_email: 'clavia.requester@lumen.io' }

  // There are no roles yet: the caller says `legal` for every signed-in user of the app
  // (dec.2026-10-31.intake-people-are-platform-users). The guard still honours it.
  it('lets someone who works requests for legal see any request', () => {
    expect(maySeeRequesterView({ userId: '999', legal: true }, req)).toBe(true)
  })

  it('lets the submitter see their own request, by id', () => {
    expect(maySeeRequesterView({ userId: '116065', legal: false }, req)).toBe(true)
  })

  // The reason this does not reuse `samePerson`: one human legitimately has two ids on this
  // tenant, and id-exclusive matching would refuse the actual requester their own request.
  it('lets the submitter in by email when their id is a different one', () => {
    expect(
      maySeeRequesterView(
        { userId: '87133', email: 'Clavia.Requester@LUMEN.io', legal: false },
        req,
      ),
    ).toBe(true)
  })

  // THE HEADLINE. A stranger with the link is exactly what this guard exists to stop.
  it('refuses a requester who did not submit it', () => {
    expect(
      maySeeRequesterView({ userId: '116052', email: 'clavia.uitest@lumen.io', legal: false }, req),
    ).toBe(false)
  })

  // The decided rule `…r.a-stakeholder-takes-part-and-does-not-own`, on a PM answer, says a
  // stakeholder reads the requester's side "as freely as the person who asked". The first
  // version of this guard admitted only the submitter and refused them.
  it('lets a stakeholder on the deal team see it, by id or by email', () => {
    const withTeam = {
      ...req,
      deal_team: [{ user_id: '116052', email: 'clavia.uitest@lumen.io' }],
    }
    expect(maySeeRequesterView({ userId: '116052', legal: false }, withTeam)).toBe(true)
    expect(
      maySeeRequesterView({ userId: '87133', email: 'Clavia.UITest@LUMEN.io', legal: false }, withTeam),
    ).toBe(true)
    // and the same person is still refused when they are NOT on the team
    expect(maySeeRequesterView({ userId: '116052', legal: false }, req)).toBe(false)
  })

  it('does not let an empty or unidentifiable deal-team row admit anybody', () => {
    expect(maySeeRequesterView({ userId: '116052' }, { ...req, deal_team: [] })).toBe(false)
    expect(maySeeRequesterView({ userId: '116052' }, { ...req, deal_team: [{}] })).toBe(false)
    expect(maySeeRequesterView({}, { ...req, deal_team: [{}] })).toBe(false)
  })

  it('refuses a session it cannot identify at all', () => {
    expect(maySeeRequesterView({}, req)).toBe(false)
    expect(maySeeRequesterView({ userId: undefined, email: undefined, legal: undefined }, req)).toBe(false)
  })

  // A request with no submitter recorded must not become readable by anyone who also has
  // nothing recorded — two absent values are not a match.
  it('does not match absence against absence', () => {
    expect(maySeeRequesterView({ userId: '', email: '' }, { })).toBe(false)
    expect(maySeeRequesterView({ userId: '116065' }, {})).toBe(false)
    expect(maySeeRequesterView({}, req)).toBe(false)
  })
})

describe('movesBack (legal-activity.legal-intake-update-field.r.a-move-backwards-warns-first)', () => {
  it('any move to New from another status is back', () => {
    expect(movesBack({ legal_status: 'drafting', stage_index: 1 }, 'new')).toBe(true)
    expect(movesBack({ legal_status: 'waiting', stage_index: 0 }, 'new')).toBe(true)
    expect(movesBack({ legal_status: 'new', stage_index: 0 }, 'new')).toBe(false)
  })
  it('Drafting is back only from a later rung than Drafting', () => {
    expect(movesBack({ legal_status: 'negotiation', stage_index: 2 }, 'drafting')).toBe(true)
    expect(movesBack({ legal_status: 'waiting', stage_index: 3 }, 'drafting')).toBe(true)
    expect(movesBack({ legal_status: 'new', stage_index: 0 }, 'drafting')).toBe(false)
    expect(movesBack({ legal_status: 'waiting', stage_index: 1 }, 'drafting')).toBe(false)
  })
  // The statuses now have a rung each, so a move the collapsed `progress` could not tell apart
  // is told apart: Negotiation is rung 2 and Out for signature rung 3 of the drafting ladder.
  it('Negotiation is back from Signing but not from Drafting', () => {
    expect(movesBack({ legal_status: 'signature', stage_index: 3 }, 'negotiation')).toBe(true)
    expect(movesBack({ legal_status: 'drafting', stage_index: 1 }, 'negotiation')).toBe(false)
  })
  it('Out for signature is back only from the last rung', () => {
    expect(movesBack({ legal_status: 'done', stage_index: 4 }, 'signature')).toBe(true)
    expect(movesBack({ legal_status: 'negotiation', stage_index: 2 }, 'signature')).toBe(false)
  })
  // The rung is read off the request's OWN ladder (stagePath), not a fixed one: Signing is rung 3
  // of the drafting ladder and rung 1 of the signing one.
  it('reads the rung off the ladder the request is on', () => {
    expect(movesBack({ legal_status: 'done', stage_index: 2, pipeline: 'sign' }, 'signature')).toBe(true)
    expect(movesBack({ legal_status: 'done', stage_index: 2, pipeline: 'advice' }, 'signature')).toBe(false)
  })
  it('Waiting, Signed and Cancelled are never back', () => {
    for (const to of ['waiting', 'done', 'cancelled']) {
      expect(movesBack({ legal_status: 'signature', stage_index: 3 }, to)).toBe(false)
    }
  })
})

describe('the Details edits', () => {
  // Three ways a Details edit goes wrong, none of them visible on screen: the wrong TYPE (a
  // boolean sent as a string reaches the field as text and fails inside the run — a 500 that
  // builds green), a LABEL where a CODE belongs, and the wrong FIELD NAME (the row reads back
  // snake_case through the adapter, which is not the shape the automation takes).
  it('sends the type as the LABEL the legal object stores, not our code', () => {
    expect(typeEdit('contract_review')).toEqual({
      field: 'type',
      value: 'Contract review',
      said: 'Type is Contract review',
    })
    expect(typeEdit('nda').value).toBe('NDA')
  })

  it('hands an unknown type straight through rather than losing it', () => {
    expect(typeEdit('something_new').value).toBe('something_new')
  })

  it('sends urgent as a BOOLEAN, never a string', () => {
    expect(urgentEdit(true)).toEqual({ field: 'urgent', value: true, said: 'Marked urgent' })
    expect(typeof urgentEdit(true).value).toBe('boolean')
    expect(typeof urgentEdit(false).value).toBe('boolean')
  })

  it('sends the due date as a NUMBER, not an ISO string', () => {
    const ms = new Date(2026, 10, 2, 17, 0, 0, 0).getTime()
    expect(dueEdit(ms).value).toBe(ms)
    expect(typeof dueEdit(ms).value).toBe('number')
  })

  // `waitingOn`, not `waiting_on`. Copying the field name off the row would send a name the
  // automation does not have.
  it('uses the automation’s field name, not the adapter’s', () => {
    expect(waitingOnEdit('requester').field).toBe('waitingOn')
    expect(typeEdit('nda').field).toBe('type')
    expect(urgentEdit(true).field).toBe('urgent')
    expect(dueEdit(1).field).toBe('due')
  })

  it('says who is being waited on, and says the opposite when cleared', () => {
    expect(waitingOnEdit('requester').said).toBe('Waiting on the requester')
    // clearing is a real state, and must not read as "Waiting on "
    expect(waitingOnEdit('')).toEqual({
      field: 'waitingOn',
      value: '',
      said: 'No longer waiting on anyone',
    })
  })
})

describe('documentVersionsOf', () => {
  it('carries the text a version keeps when no editable doc holds it', () => {
    const [v] = documentVersionsOf(
      [{ id: 'doc-1', document_key: 'doc-1', versions: [{ n: 1, name: 'v1', text: 'Mutual NDA\n\n1.1 Terms' }] }],
    )
    expect(v.content).toBe('Mutual NDA\n\n1.1 Terms')
  })

  it('takes the markdown marks off the stored text', () => {
    const [v] = documentVersionsOf(
      [
        {
          id: 'doc-1',
          document_key: 'doc-1',
          versions: [{ n: 1, text: '# Mutual NDA\n\n## Purpose\n\n**Lumen Inc.** and *Acme*\n\n- public\n- known' }],
        },
      ],
    )
    expect(v.content).toBe('Mutual NDA\n\nPurpose\n\nLumen Inc. and Acme\n\n• public\n• known')
  })

  it('leaves the text empty for a version whose text lives in its doc', () => {
    const [v] = documentVersionsOf([{ id: 'doc-1', document_key: 'doc-1', versions: [{ n: 1, name: 'v1' }] }])
    expect(v.content).toBeUndefined()
  })

  // LB-837: a comparison whose differences are tracked changes in its doc (`docMarks`, LB-492 B1):
  // Word and Download make its Word file from that doc, so the pane must know it too
  it('carries docMarks, set only when the stored version says true', () => {
    const rows = documentVersionsOf([
      {
        id: 'doc-1',
        document_key: 'doc-1',
        versions: [
          { n: 1, name: 'cmp', redline: [{ t: 'p', v: 'x' }], docMarks: true },
          { n: 2, name: 'old cmp', redline: [{ t: 'p', v: 'x' }] },
          { n: 3, name: 'odd', docMarks: 'true' as never },
        ],
      },
    ])
    expect(rows.map((r) => r.doc_marks)).toEqual([true, undefined, undefined])
  })
})

describe('stagePath (feat.intake-requester-view.scope.progress-tracker)', () => {
  it("draws the request's own path", () => {
    expect(stagePath('draft')).toEqual(['Intake', 'Drafting', 'Negotiation', 'Signing', 'Signed'])
    expect(stagePath('advice')).toEqual(['Intake', 'Research', 'Answered'])
  })

  it('falls back to the drafting path when the request names none or an unknown one', () => {
    expect(stagePath(undefined)).toEqual(stagePath('draft'))
    expect(stagePath('nope')).toEqual(stagePath('draft'))
  })
})

// Who a stored person is called (LB-137, dec.2026-10-31.intake-people-are-platform-users).
//
// The bug LB-137 guarded is still live data: `legal_request.submitter.userId` holds the id of
// whoever's session wrote the row, so twenty seeded requests share one submitter id while
// naming twenty different people. The NAME the row stored is therefore shown first, and the
// app's user list only fills in when the row stored none.
describe('personName', () => {
  const people = { byId: new Map([['109625', { id: '109625', name: 'Sujal Aggarwal' }]]) }

  it('shows the name the row stored, even when the id is somebody else', () => {
    expect(personName(people, '109625', 'Priya Shah')).toBe('Priya Shah')
  })

  it('names the user from the app when the row stored no name', () => {
    expect(personName(people, '109625')).toBe('Sujal Aggarwal')
    expect(personName(people, '109625', '  ')).toBe('Sujal Aggarwal')
  })

  it('is null rather than a raw id when nobody knows the name', () => {
    expect(personName(people, '999999')).toBeNull()
    expect(personName(people, undefined)).toBeNull()
  })

  // dec 2026-11-02: member keys were migrated to user ids, and unknown keys cleared to "".
  // A cleared value, or an old member key left behind, names nobody — never the raw key.
  it('names nobody for a cleared value or a leftover member key', () => {
    expect(personName(people, '')).toBeNull()
    expect(personName(people, '  ')).toBeNull()
    expect(personName(people, 'roger-bennett')).toBeNull()
  })
})

describe('adaptRequest people', () => {
  it('keeps people as platform users: ids and the names stored beside them', () => {
    const r = adaptRequest({
      id: 'e_1',
      number: 'RQ-1',
      submitter: { userId: '109625', name: 'Priya Shah', email: 'priya.shah@lumen.io' },
      assignee: '106758',
      assigneeName: 'Vinay Khatri',
    })
    expect(r.submitter_user_id).toBe('109625')
    expect(r.submitter_name).toBe('Priya Shah')
    expect(r.assignee_user_id).toBe('106758')
    expect(r.assignee_name).toBe('Vinay Khatri')
    // no member row id rides along any more
    expect(r).not.toHaveProperty('submitter')
    expect(r).not.toHaveProperty('assignee')
  })
})

// The counterparty and deal edit builders (LB-135).
//
// The bug these guard against is not a crash. Every one of these writes a key into a stored
// object, and the object's keys are camelCase while the row a screen reads is snake_case —
// the adapter renames them. Sending `company_type` instead of `kind` is accepted by the
// automation, writes a second ignored key beside the real one, and LOOKS like it worked. So
// each test asserts the stored key by name.
describe('counterparty and deal edits', () => {
  it('writes the STORED key, not the adapted one', () => {
    expect(counterpartyEdit({ kind: 'Ltd' }, 'x').value).toEqual({ kind: 'Ltd' })
    expect(counterpartyEdit({ registeredIn: 'England' }, 'x').value).toEqual({ registeredIn: 'England' })
    expect(counterpartyEdit({ number: '09876543' }, 'x').value).toEqual({ number: '09876543' })
    expect(counterpartyEdit({ address: '1 Fetter Lane' }, 'x').value).toEqual({ address: '1 Fetter Lane' })
    // not company_type, not registered_in, not registration_no, not registered_office
    for (const e of [counterpartyEdit({ kind: 'Ltd' }, 'x')]) {
      expect(Object.keys(e.value as object)).not.toContain('company_type')
    }
  })

  it('sends ONE key, so a merge cannot drop what it did not read', () => {
    // the automation merges `asMap(pr.counterparty) + asMap(value)`, so a patch of one key is
    // the whole point — a read-modify-write here would race the CRM sync
    expect(Object.keys(counterpartyEdit({ kind: 'Ltd' }, 'x').value as object)).toHaveLength(1)
    expect(Object.keys(dealEdit({ stage: 'Pilot' }, 'x').value as object)).toHaveLength(1)
  })

  it('names the right field on the automation', () => {
    expect(counterpartyNameEdit('Acme').field).toBe('counterpartyName')
    expect(governingLawEdit('English law').field).toBe('governingLaw')
    expect(proposedInEdit('their_paper').field).toBe('proposedIn')
    expect(dealNameEdit('Acme renewal').field).toBe('dealName')
    expect(counterpartyEdit({ kind: 'Ltd' }, 'x').field).toBe('counterparty')
    expect(dealEdit({ stage: 'Pilot' }, 'x').field).toBe('deal')
    expect(expectedCloseEdit(1_800_000_000_000).field).toBe('deal')
    expect(dealOwnerEdit('106758', 'Vinay').field).toBe('deal')
  })

  it('keeps expectedClose a NUMBER, never a formatted string', () => {
    const e = expectedCloseEdit(1_800_000_000_000)
    expect((e.value as { expectedClose: unknown }).expectedClose).toBe(1_800_000_000_000)
    expect(typeof (e.value as { expectedClose: unknown }).expectedClose).toBe('number')
  })

  it('clears the deal owner with an empty string, keeping the key', () => {
    // dropping the key would leave the previous owner in place, because the automation merges
    const e = dealOwnerEdit('', '')
    expect(e.value).toEqual({ ownerUserId: '' })
    expect(e.said).toBe('Deal owner cleared')
  })

  it('says something a person can read on the thread', () => {
    expect(counterpartyNameEdit('Acme').said).toBe('Counterparty is Acme')
    expect(governingLawEdit('English law').said).toBe('Governing law is English law')
    expect(proposedInEdit('their_paper').said).toBe('Proposed in is Their paper')
    expect(dealOwnerEdit('106758', 'Vinay').said).toBe('Deal owner is Vinay')
  })

  it('offers the prototype\'s eight deal stages', () => {
    expect(Object.keys(DEAL_STAGE_LABEL)).toEqual([
      'Discovery', 'Pilot', 'Proposal', 'Negotiation', 'Closing', 'Renewal', 'Closed won', 'Closed lost',
    ])
  })
})

/*
 * `toIso` is what stands between a bad timestamp and a white screen.
 *
 * The Overview's gist attribution (LB-174) renders `pbWhen(toIso(gist_at))` during a draw.
 * `gist_at` is DECLARED a number, but it is read straight off a stored row that automations
 * also write, and the declared type is only a claim about that column. `new Date(x)` on a
 * string or a null throws a RangeError out of `toISOString()`, and a throw inside a render
 * takes the whole request page down — over a line of small print. So the contract is: give
 * back '' for anything that is not a finite number, and let the caller show nothing.
 */
describe('toIso', () => {
  it('turns an epoch stamp into an ISO string', () => {
    expect(toIso(1_700_000_000_000)).toBe('2023-11-14T22:13:20.000Z')
  })

  it('answers empty for nothing at all', () => {
    expect(toIso(undefined)).toBe('')
    expect(toIso(null)).toBe('')
  })

  // THE WHITE-SCREEN CASES. Each of these reaches `new Date()` happily and only blows up at
  // `toISOString()`, which is why a type check never catches them.
  it('answers empty rather than throwing on a stamp that is not a finite number', () => {
    for (const bad of ['1700000000000', '', 'nonsense', NaN, Infinity, -Infinity]) {
      expect(() => toIso(bad as unknown as number)).not.toThrow()
      expect(toIso(bad as unknown as number)).toBe('')
    }
  })

  // 0 IS A REAL STAMP, not a missing one: it is the epoch. A `!epoch` guard would have
  // dropped it, which is the easy mistake here.
  it('treats 0 as the epoch and not as absent', () => {
    expect(toIso(0)).toBe('1970-01-01T00:00:00.000Z')
  })
})

describe('a status move on the thread, word for word', () => {
  // LB-124 used to REWRITE this text: Update Field writes "moved this to <its own label>", and
  // the three working statuses all showed as "In progress" on the badge, so the thread was made
  // to agree with the badge. With the badge saying the stored label, the stored line is already
  // right, and rewriting it would now put words on the thread that nobody wrote.
  const line = (what: string) =>
    adaptActivity({ id: 'a1', requestId: 'r1', ev: 'status', what, at: 0 }).what

  it('keeps every status move as Update Field wrote it', () => {
    for (const label of ['Drafting', 'Negotiation', 'Out for signature', 'Waiting', 'Signed', 'Cancelled', 'New']) {
      expect(line(`moved this to ${label}`)).toBe(`moved this to ${label}`)
    }
  })

  it('keeps a stage move and any other wording as written', () => {
    expect(line('moved this to Signing')).toBe('moved this to Signing')
    expect(line('moved this to Review')).toBe('moved this to Review')
    expect(line('Drafting started')).toBe('Drafting started')
  })

  it('still keeps a reply\'s text out of `what`, where Add Note puts it', () => {
    expect(adaptActivity({ id: 'a2', ev: 'reply', what: 'said something', at: 0 }).what).toBe('')
    expect(adaptActivity({ id: 'a3', ev: 'note', what: 'an internal note', at: 0 }).what).toBe('')
  })
})

// The shape of what comes back is the whole point here. `legal_activity` declares `mentions` as a
// list of plain STRINGS while Add Note writes OBJECTS, so the platform stringifies each one on the
// way in and hands back text. Reading `.name` off that gives undefined, silently, and the mention
// would vanish from the screen with nothing to show it ever happened — exactly the class of bug
// this file was started for. Proved on orbit UAT, row e_6ae5d3c87a5baa53a9a028d5 (LB-96).
describe('readMentions (LB-96)', () => {
  it('reads the object shape the record is meant to declare', () => {
    expect(readMentions([{ userId: '116065', name: 'Zoe Park' }])).toEqual([
      { user_id: '116065', name: 'Zoe Park' },
    ])
  })

  it('reads the JSON string the store really hands back today', () => {
    expect(readMentions(['{"userId":"116065","name":"Zoe Park"}'])).toEqual([
      { user_id: '116065', name: 'Zoe Park' },
    ])
  })

  it('reads a row holding one of each, which a part-migrated field would', () => {
    expect(
      readMentions(['{"userId":"1","name":"Ana Beltran"}', { userId: '2', name: 'Dev Anand' }]),
    ).toEqual([
      { user_id: '1', name: 'Ana Beltran' },
      { user_id: '2', name: 'Dev Anand' },
    ])
  })

  it('keeps an entry with only one half, the way both automations do', () => {
    expect(readMentions([{ userId: '7' }, { name: 'Zoe Park' }])).toEqual([
      { user_id: '7', name: undefined },
      { user_id: undefined, name: 'Zoe Park' },
    ])
  })

  it('drops an entry that names nobody', () => {
    expect(readMentions([{}, { userId: '', name: '' }, '{}'])).toEqual([])
  })

  it('drops text that is not a person, rather than throwing on it', () => {
    expect(readMentions(['Zoe Park', '', 'not json at all', '{broken'])).toEqual([])
  })

  it('gives an empty list for the empty list every existing row holds', () => {
    expect(readMentions([])).toEqual([])
    expect(readMentions(undefined)).toEqual([])
  })
})

describe('adaptActivity carries the mentions (LB-96)', () => {
  it('puts them on the row the thread draws, out of the stringified shape', () => {
    const row = adaptActivity({
      id: 'a4',
      ev: 'note',
      what: '@Zoe Park can you look at clause 7',
      at: 0,
      mentions: ['{"userId":"116065","name":"Zoe Park"}'],
    })
    expect(row.mentions).toEqual([{ user_id: '116065', name: 'Zoe Park' }])
    // and the words still go to the body, not to `what`
    expect(row.what).toBe('')
    expect(row.message_body).toBe('@Zoe Park can you look at clause 7')
  })

  it('leaves an empty list on a line that names nobody', () => {
    expect(adaptActivity({ id: 'a5', ev: 'note', what: 'nobody named', at: 0 }).mentions).toEqual([])
  })
})

// LB-324: Mark as Completed names the finished status in the request's own ladder's word, and the
// refusal over unsigned documents is said in plain words with the way forward
// (legal-activity.legal-intake-update-field.r.done-with-unsigned-documents-is-refused).
describe("the finished status, in the word of the request's own ladder (LB-324)", () => {
  it('reads Answered on an advice ask, Sent on a notice and Signed on everything else', () => {
    expect(statusLabel('done', 'advice')).toBe('Answered')
    expect(statusLabel('done', 'notice')).toBe('Sent')
    expect(statusLabel('done', 'draft')).toBe('Signed')
    expect(statusLabel('done', 'review')).toBe('Signed')
    expect(statusLabel('done', 'sign')).toBe('Signed')
    expect(statusLabel('done', undefined)).toBe('Signed')
  })

  it('leaves every other status as the status map names it', () => {
    expect(statusLabel('signature', 'advice')).toBe('Out for signature')
    expect(statusLabel('new', 'notice')).toBe('New')
    expect(statusLabel(undefined, 'advice')).toBe('')
  })

  it('never names an advice ask Signed', () => {
    expect(doneLabel('advice')).not.toBe('Signed')
  })
})

describe('a refusal over unsigned documents, in plain words (LB-324)', () => {
  const raw = 'unsigned documents; pass force=true to mark it signed anyway'

  it('says the papers are not all signed and what to do, with no programmer words', () => {
    const said = statusRefusalInWords(raw, { request_key: 'RQ-1052', pipeline: 'draft' })
    expect(said).toBe(
      'RQ-1052 cannot be marked signed yet: fewer of its documents are signed than are needed. Get the rest signed, then mark it signed.',
    )
    expect(said).not.toMatch(/force|=true/)
  })

  it("names the ladder's own word on a notice", () => {
    expect(
      statusRefusalInWords('unsigned documents; pass force=true to mark it sent anyway', { request_key: 'RQ-7', pipeline: 'notice' }),
    ).toContain('cannot be marked sent yet')
  })

  it('keeps any other refusal word for word', () => {
    const other = 'the status moved under you: it is now Waiting. Nothing was changed; look again before you move it'
    expect(statusRefusalInWords(other, { request_key: 'RQ-1', pipeline: 'draft' })).toBe(other)
  })

  it('turns the ask before cancelling over signature requests into the way forward', () => {
    const raw =
      'A signature request is out. Cancelling voids it with the reason “Request cancelled”, and the signers are told. Confirm to go ahead (confirmed=true).'
    const said = statusRefusalInWords(raw, { request_key: 'RQ-9', pipeline: 'draft' })
    expect(said).toBe('RQ-9 has a signature request out, so it was not cancelled. Pick Cancelled again to void it and cancel.')
    expect(said).not.toMatch(/confirmed=true/)
  })
})

// legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names (LB-318): what reaches
// Messages in the requester view
describe('the requester view messages a person is shown', () => {
  const ROGER = '101'
  const TOM = '303'
  const note = (over: Partial<LegalActivityRow> = {}) =>
    adaptActivity({ id: 'n1', requestId: 'r1', ev: 'note', internal: true, what: 'can you send the signed copy?', who: { userId: '900', name: 'Ana' }, at: 1, ...over })

  it('shows a note that names them, in either stored shape of a mention', () => {
    expect(reachesViewer(note({ mentions: [{ userId: ROGER, name: 'Roger' }] }), ROGER)).toBe(true)
    expect(reachesViewer(note({ mentions: [JSON.stringify({ userId: ROGER, name: 'Roger' })] }), ROGER)).toBe(true)
  })
  it('never shows a note that does not name them', () => {
    expect(reachesViewer(note({ mentions: [{ userId: ROGER, name: 'Roger' }] }), TOM)).toBe(false)
    expect(reachesViewer(note(), ROGER)).toBe(false)
  })
  it('shows nothing internal when nobody is signed in', () => {
    expect(reachesViewer(note({ mentions: [{ userId: ROGER, name: 'Roger' }] }), undefined)).toBe(false)
  })
  it('still shows a reply marked for the requester', () => {
    expect(reachesViewer(adaptActivity({ id: 'p1', ev: 'reply', internal: false, what: 'thanks', at: 1 }), TOM)).toBe(true)
  })
  it('shows their own answer to a note that named them, which stays internal', () => {
    const answer = adaptActivity({ id: 'a1', ev: 'reply', internal: true, replyTo: 'n1', what: 'attached', who: { userId: ROGER }, at: 2 })
    expect(answer.reply_to).toBe('n1')
    expect(reachesViewer(answer, ROGER)).toBe(true)
    expect(reachesViewer(answer, TOM)).toBe(false)
  })
  it('shows the answer Clavia wrote for them to a note that named them (LB-326)', () => {
    const answer = adaptActivity({ id: 'a2', ev: 'reply', internal: true, replyTo: 'n1', what: 'attached', who: { name: 'Clavia', agent: true, onBehalfOf: { userId: ROGER } }, at: 2 })
    expect(reachesViewer(answer, ROGER)).toBe(true)
    expect(reachesViewer(answer, TOM)).toBe(false)
  })
  it('does not show their own internal line that answers nothing', () => {
    expect(reachesViewer(note({ who: { userId: ROGER } }), ROGER)).toBe(false)
  })
  it('never shows an internal line of another kind, even one that names them', () => {
    expect(reachesViewer(adaptActivity({ id: 'e1', ev: 'event', internal: true, mentions: [{ userId: ROGER }], at: 1 }), ROGER)).toBe(false)
  })
  it('matches a person by their user id, and nobody without one', () => {
    expect(namesUser({ mentions: [{ user_id: ROGER }] }, ROGER)).toBe(true)
    expect(namesUser({ mentions: [{ user_id: ROGER }] }, undefined)).toBe(false)
  })
})

// legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message (LB-523):
// who gets a Reply under a line in the requester view, exactly as Add Note v7 takes one
describe('mayAnswerLine', () => {
  const ROGER = '101' // the person who asked
  const MEI = '202' // a stakeholder
  const ANA = '900' // legal
  const message = (over: Partial<LegalActivityRow> = {}) =>
    adaptActivity({ id: 'm1', requestId: 'r1', ev: 'reply', internal: false, what: 'hi', who: { userId: ANA, name: 'Ana' }, at: 1, ...over })

  it("gives the person who asked a Reply on legal's message to them, which names nobody", () => {
    expect(mayAnswerLine(message(), ROGER, ROGER)).toBe(true)
  })
  it('gives a stakeholder no Reply on that message', () => {
    expect(mayAnswerLine(message(), MEI, ROGER)).toBe(false)
  })
  it('gives no Reply on a message they wrote themselves, or Clavia wrote for them', () => {
    expect(mayAnswerLine(message({ who: { userId: ROGER } }), ROGER, ROGER)).toBe(false)
    expect(mayAnswerLine(message({ who: { name: 'Clavia', agent: true, onBehalfOf: { userId: ROGER } } }), ROGER, ROGER)).toBe(false)
  })
  it('gives no Reply on an answer, or on an internal note that does not name them', () => {
    expect(mayAnswerLine(message({ replyTo: 'm0' }), ROGER, ROGER)).toBe(false)
    expect(mayAnswerLine(message({ ev: 'note', internal: true }), ROGER, ROGER)).toBe(false)
  })
  it('still gives a Reply to anyone a line names, as before', () => {
    expect(mayAnswerLine(message({ ev: 'note', internal: true, mentions: [{ userId: MEI, name: 'Mei' }] }), MEI, ROGER)).toBe(true)
  })
  it('gives nobody a Reply when nobody is signed in', () => {
    expect(mayAnswerLine(message(), undefined, undefined)).toBe(false)
  })
})

// LB-768: the screens read the sharing switch from Settings (`legal_intake_settings.playbookSharing`)
// instead of the fixed copy in sharingConfig.ts, so one switch turns sharing off for the
// screens and the agent's tools together. `mergeSharingConfig` is the merge `useSharingConfig`
// runs on every read; it is tested here with no live read in play.
describe('mergeSharingConfig', () => {
  it('stands in with the current defaults while a stored key is missing — on, as today', () => {
    expect(mergeSharingConfig({}, false, null)).toEqual(SHARING)
    expect(mergeSharingConfig({ enableArtifactSharing: true }, false, null)).toEqual(SHARING)
  })
  it('turns a key off when the stored row says so, keeping the other defaults', () => {
    expect(mergeSharingConfig({ enableArtifactSharing: false }, false, null)).toEqual({
      ...SHARING,
      enableArtifactSharing: false,
    })
    expect(mergeSharingConfig({ workspaceUserGroupId: undefined }, false, null)).toEqual({
      ...SHARING,
      workspaceUserGroupId: SHARING.workspaceUserGroupId,
    })
  })
  it('reads a stored restricted default straight through', () => {
    expect(mergeSharingConfig({ publishDefaultScope: 'restricted' }, false, null)).toEqual({
      ...SHARING,
      publishDefaultScope: 'restricted',
    })
  })
  it('falls back to the current defaults while the read is loading, so sharing never flickers off', () => {
    expect(mergeSharingConfig({ enableArtifactSharing: false }, true, null)).toEqual(SHARING)
  })
  it('falls back to the current defaults when the read failed', () => {
    expect(mergeSharingConfig({ enableArtifactSharing: false }, false, new Error('boom'))).toEqual(SHARING)
  })
  it('falls back to the current defaults when the row holds no playbookSharing yet', () => {
    expect(mergeSharingConfig(undefined, false, null)).toEqual(SHARING)
  })
})

// dec.2026-11-15.every-picked-status-replaces-the-open-test (LB-838)
describe('requestWhere: a picked status replaces the view\'s open-status test', () => {
  const me = { userId: 'u-1' }
  const statusLeaves = (w: ReturnType<typeof requestWhere>) => w.filter((l) => l.property === 'properties.status').map((l) => l.filter)

  it('Open with no status picked lists only open statuses', () => {
    expect(statusLeaves(requestWhere({ view: 'open' }, me))).toEqual([{ operator: 'IN', value: OPEN_STATUSES }])
  })
  it('Signed picked in Open, Unassigned or Assigned to Me finds done, drafts still out', () => {
    for (const view of ['open', 'unassigned', 'mine'] as const) {
      expect(statusLeaves(requestWhere({ view, statuses: ['done'] }, me))).toEqual([
        { operator: 'NOT_EQUAL', value: 'draft' },
        { operator: 'IN', value: ['done'] },
      ])
    }
  })
  it('the view\'s own other test stays', () => {
    const w = requestWhere({ view: 'unassigned', statuses: ['cancelled'] }, me)
    expect(w.some((l) => l.property === 'properties.assigneeName')).toBe(true)
    const m = requestWhere({ view: 'mine', statuses: ['done'] }, me)
    expect(m.find((l) => l.property === 'properties.assignee')?.filter).toEqual({ operator: 'EQUAL', value: 'u-1' })
  })
})

// LB-900 (dec.2026-11-16.intake-due-filter-has-no-due-date-last): the Due filter ends with
// No due date, so every request fits exactly one Due option and the counts add up to the view.
describe('the Due filter options', () => {
  // a Wednesday, so This week and Next week are both a real span
  const now = new Date(2026, 10, 18, 15, 30)
  const day = (n: number) => {
    const d = new Date(2026, 10, 18)
    d.setDate(d.getDate() + n)
    return d.getTime()
  }
  /** what the read keeps for one option, as the store would apply its leaves (ANDed) */
  const keeps = (option: (typeof DUE_OPTIONS)[number], due: number | undefined) =>
    dueWhere(option, now).every(({ filter: { operator, value } }) => {
      if (operator === 'MISSING') return due === undefined
      if (due === undefined) return false
      if (operator === 'GTE') return due >= (value as number)
      if (operator === 'LT') return due < (value as number)
      throw new Error(`unexpected operator ${operator}`)
    })

  it('lists the five windows in the order people know, then No due date last', () => {
    expect(DUE_OPTIONS).toEqual(['overdue', 'today', 'week', 'next', 'later', 'none'])
    expect(DUE_OPTIONS.slice(0, DUE_WINDOWS.length)).toEqual([...DUE_WINDOWS])
    expect(DUE_OPTIONS.map((o) => DUE_OPTION_LABEL[o])).toEqual(['Overdue', 'Today', 'This week', 'Next week', 'Later', 'No due date'])
  })

  it('narrows No due date to requests whose due is missing, with no range', () => {
    expect(dueWhere(NO_DUE_DATE, now)).toEqual([{ property: 'properties.due', filter: { operator: 'MISSING', value: true } }])
  })

  it('keeps each window a range on due, unchanged', () => {
    expect(dueWhere('overdue', now)).toEqual([{ property: 'properties.due', filter: { operator: 'LT', value: day(0) } }])
    expect(dueWhere('today', now)).toEqual([
      { property: 'properties.due', filter: { operator: 'GTE', value: day(0) } },
      { property: 'properties.due', filter: { operator: 'LT', value: day(1) } },
    ])
    expect(dueWhere('later', now)).toEqual([{ property: 'properties.due', filter: { operator: 'GTE', value: day(12) } }])
    // a window never sends MISSING, so a request with no due date stays out of every window
    for (const w of DUE_WINDOWS) expect(dueWhere(w, now).some((l) => l.filter.operator === 'MISSING')).toBe(false)
  })

  it('puts every request, with a due date or none, in exactly one option, so the counts add up', () => {
    const dues: (number | undefined)[] = [undefined, day(-30), day(-1), day(0), day(0) + 1, day(1) - 1, day(1), day(4), day(5), day(11), day(12), day(400)]
    for (const due of dues) {
      const fits = DUE_OPTIONS.filter((o) => keeps(o, due))
      expect(fits, `due ${due === undefined ? 'none' : new Date(due).toISOString()}`).toHaveLength(1)
    }
    expect(DUE_OPTIONS.filter((o) => keeps(o, undefined))).toEqual([NO_DUE_DATE])
  })
})

// Atlas LB-900 (QA follow-up): Route Request stores `assigneeName: ''` when no rule fits, and the
// row says Unassigned for it. MISSING matched only a name that was never stored, so those requests
// fitted neither Unassigned nor any person, and the Assigned to counts fell short of the view.
describe('nobody has it', () => {
  const me = { userId: '116646' }
  /** what NOT_REGEX '.+' keeps, as the store applies it: no name, or an empty one */
  const keeps = (name: string | undefined) => {
    const { operator, value } = NOBODY_HAS_IT.filter
    expect(operator).toBe('NOT_REGEX')
    // the store looks for the pattern anywhere in the name (UAT: REGEX '\\S' kept 44 full names)
    return name === undefined || !new RegExp(value as string).test(name)
  }

  it('keeps a request with no assignee name and one whose name is stored empty or blank, never a named one', () => {
    expect(NOBODY_HAS_IT.property).toBe('properties.assigneeName')
    expect(keeps(undefined)).toBe(true)
    expect(keeps('')).toBe(true)
    expect(keeps('   ')).toBe(true)
    expect(keeps('Apoorva Ankit')).toBe(false)
  })

  it('is what the Unassigned view and the Unassigned choice both send', () => {
    const view = requestReadWhere({ view: 'unassigned' }, me, undefined)
    expect(view).toContainEqual(NOBODY_HAS_IT)
    expect(view.some((l) => l.filter.operator === 'MISSING')).toBe(false)
    const choice = requestReadWhere({ view: 'open', assignees: [UNASSIGNED] }, me, undefined)
    expect(choice).toContainEqual(NOBODY_HAS_IT)
    expect(choice.some((l) => l.property === 'properties.assignee')).toBe(false)
  })
})

describe('adaptActivity carries a joined ask and where it went (LB-944, LB-945)', () => {
  const line = { id: 'l1', requestId: 'r1', ev: 'reply', via: 'slack', what: 'Globex SOW to review', at: 1 }

  it('a line Clavia joined names its channel, and is not lifted out yet', () => {
    const a = adaptActivity({ ...line, msg: { channel: 'slack', joinedFrom: 'd2' } })
    expect(a.joined).toEqual({ channel: 'slack', lifted_to: undefined, lifted_number: undefined })
  })

  it('falls back to the line\'s own channel when the delivery names none', () => {
    expect(adaptActivity({ ...line, via: 'outlook', msg: { joinedFrom: 'd2' } }).joined?.channel).toBe('outlook')
  })

  it('carries a lift that is running, and one that is done', () => {
    expect(adaptActivity({ ...line, msg: { joinedFrom: 'd2', liftedTo: 'pending' } }).joined?.lifted_to).toBe('pending')
    expect(adaptActivity({ ...line, msg: { joinedFrom: 'd2', liftedTo: 'r9', liftedNumber: 'RQ-1781' } }).joined).toMatchObject({
      lifted_to: 'r9',
      lifted_number: 'RQ-1781',
    })
  })

  it('a line nobody joined has no joined part, delivery or not', () => {
    expect(adaptActivity(line).joined).toBeUndefined()
    expect(adaptActivity({ ...line, msg: { channel: 'slack' } }).joined).toBeUndefined()
  })
})
