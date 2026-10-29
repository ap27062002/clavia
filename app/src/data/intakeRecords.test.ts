// The JSON columns and the status vocabulary bridge.
//
// Both of these have already produced real bugs that a type checker cannot see, because
// both are about the SHAPE of text the platform stores and the automations also write:
//
//   * `request_details_json` was read as a bare `{type: [labels]}` map when the real column
//     is `{details: {...}, options: [...]}`. The reader looked right and returned nothing.
//   * `readChannels` was not matching the `ackText` key. It was masked because the default
//     text happened to equal the stored text, so the screen looked correct — and a save
//     would have added a SECOND key beside the live one, leaving the automations reading the
//     old sentence while the screen showed the new.
//
// Both writers share one rule worth guarding above all: the intake automations write these
// same columns, so a save that serialises only the fields this app reads DELETES whatever
// else lives there — silently, on a successful write.

import { describe, expect, it } from 'vitest'
import {
  fromLegalStatus,
  legalStatusesFor,
  parseJsonColumn,
  readChannels,
  readRequestDetailOptions,
  readRequestDetails,
  followerId,
  maySeeRequesterView,
  requestTypeCode,
  requestTypeLabel,
  routeByRules,
  toggleFollower,
  toLegalStatus,
  writeChannels,
  writeRequestDetails,
  LEGAL_OPEN_STATUSES,
  ROUTING_RULE_LIMIT,
  type MemberIndex,
  type RoutingRuleRow,
} from '@/data/intakeRecords'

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

describe('the status vocabulary bridge', () => {
  // Legal stores seven statuses; our UI shows four. The two maps are how the merged intake
  // keeps one vocabulary from leaking into the other.
  it('collapses the three working statuses onto progress', () => {
    expect(fromLegalStatus('drafting')).toBe('progress')
    expect(fromLegalStatus('negotiation')).toBe('progress')
    expect(fromLegalStatus('signature')).toBe('progress')
  })

  it('passes the statuses that mean the same thing straight through', () => {
    for (const status of ['new', 'waiting', 'done', 'cancelled']) {
      expect(fromLegalStatus(status)).toBe(status)
    }
  })

  it('is undefined for nothing, so a missing status is not rendered as a word', () => {
    expect(fromLegalStatus(undefined)).toBeUndefined()
  })

  it('sends progress back as drafting, the status a request enters', () => {
    expect(toLegalStatus('progress')).toBe('drafting')
  })

  it('lists every legal status a UI status covers, for the list filter', () => {
    expect(legalStatusesFor('progress').sort()).toEqual(['drafting', 'negotiation', 'signature'])
    expect(legalStatusesFor('done')).toEqual(['done'])
  })

  // The list's "Open" tab filters on this server-side. If a working status were missing
  // here, a request in it would vanish from Open while still being live.
  it('counts every working status as open', () => {
    for (const status of ['drafting', 'negotiation', 'signature']) {
      expect(LEGAL_OPEN_STATUSES).toContain(status)
    }
    expect(LEGAL_OPEN_STATUSES).not.toContain('done')
    expect(LEGAL_OPEN_STATUSES).not.toContain('cancelled')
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

describe('toggleFollower', () => {
  // `Legal Intake | Update Field` takes `followers` as the WHOLE list and replaces it, so
  // this function's output IS what gets stored. Everything below is about not destroying
  // other people's follows on the way.
  it('adds an id that is not there', () => {
    expect(toggleFollower(['106758'], '109625')).toEqual(['106758', '109625'])
  })

  it('removes an id that is there', () => {
    expect(toggleFollower(['106758', '109625'], '106758')).toEqual(['109625'])
  })

  it('adds to an absent or empty list', () => {
    expect(toggleFollower(undefined, '106758')).toEqual(['106758'])
    expect(toggleFollower([], '106758')).toEqual(['106758'])
  })

  // THE ONE THAT MATTERS. A caller that sent only its own id would unfollow everybody else,
  // silently, on a successful write.
  it('keeps every other follower on both an add and a remove', () => {
    const others = ['111', '222', '333']
    expect(toggleFollower(others, '444')).toEqual(['111', '222', '333', '444'])
    expect(toggleFollower([...others, '444'], '444')).toEqual(others)
  })

  it('unfollowing the only follower leaves an empty list, not undefined', () => {
    expect(toggleFollower(['106758'], '106758')).toEqual([])
  })

  // A row that accumulated the same id twice would be a quiet mess: the view's filter is an
  // `IN`, so it would still match, and the duplicate would only show up as an unfollow that
  // appears not to work.
  it('drops duplicates rather than carrying them', () => {
    expect(toggleFollower(['106758', '106758'], '109625')).toEqual(['106758', '109625'])
    expect(toggleFollower(['106758', '106758'], '106758')).toEqual([])
  })

  it('drops blank and whitespace entries the row may already carry', () => {
    expect(toggleFollower(['', '  ', '106758'], '109625')).toEqual(['106758', '109625'])
  })
})

describe('followerId', () => {
  const index = (current?: { platform_user_id?: string }) =>
    ({ byId: new Map(), byKey: new Map(), members: [], loading: false, error: undefined, current }) as unknown as MemberIndex

  it('is the member row’s platform user id', () => {
    expect(followerId(index({ platform_user_id: '106758' }))).toBe('106758')
  })

  // Absent is the common case — 20 of 24 member rows have no platform user id — and it must
  // not become `''`, which an `IN` filter would compare against every row.
  it('is undefined with no member row, no id, or a blank id', () => {
    expect(followerId(index(undefined))).toBeUndefined()
    expect(followerId(index({}))).toBeUndefined()
    expect(followerId(index({ platform_user_id: '' }))).toBeUndefined()
    expect(followerId(index({ platform_user_id: '   ' }))).toBeUndefined()
  })
})

describe('routeByRules', () => {
  // The index is consulted only to turn a rule's `assign_to` into a name, so an empty one
  // covers every case below.
  const noMembers: MemberIndex = {
    byId: new Map(),
    byKey: new Map(),
    members: [],
    loading: false,
    error: undefined,
  }
  const rule = (over: Partial<RoutingRuleRow> & { rule_key: string }): RoutingRuleRow => ({
    id: over.rule_key,
    ...over,
  })

  it('takes the first rule in order that fits, not the first in the array', () => {
    const rules = [
      rule({ rule_key: 'late', rule_order: 9, conditions: [{ field: 'type', values: ['nda'] }] }),
      rule({ rule_key: 'early', rule_order: 1, conditions: [{ field: 'type', values: ['nda'] }] }),
    ]
    expect(routeByRules(rules, noMembers, { type: 'nda' }).rule).toBe('early')
  })

  it('skips a rule that is switched off', () => {
    const rules = [
      rule({ rule_key: 'off', rule_order: 1, on: false, conditions: [{ field: 'type', values: ['nda'] }] }),
      rule({ rule_key: 'on', rule_order: 2, conditions: [{ field: 'type', values: ['nda'] }] }),
    ]
    expect(routeByRules(rules, noMembers, { type: 'nda' }).rule).toBe('on')
  })

  it('falls back to a lawyer when nothing fits', () => {
    const answer = routeByRules([], noMembers, { type: 'nda' })
    expect(answer.fell).toBe(true)
    expect(answer.handling).toBe('lawyer')
    expect(answer.rule).toBe('No routing rule fits')
  })

  // The cap matters only here. A truncated read cannot change WHICH rule wins, because the
  // first fit in `rule_order` wins and an unread rule sorts after it — so a hit reads the
  // same either way. A MISS is the one answer a cut-short read can get wrong, and the two
  // must not be worded alike: sending a lawyer off to edit rules that are already correct
  // is the failure this guards.
  it('reports a hit identically whether or not the read was cut short', () => {
    const rules = [rule({ rule_key: 'nda', rule_order: 1, conditions: [{ field: 'type', values: ['nda'] }] })]
    const whole = routeByRules(rules, noMembers, { type: 'nda' }, false)
    const cut = routeByRules(rules, noMembers, { type: 'nda' }, true)
    expect(cut).toEqual(whole)
    expect(cut.fell).toBe(false)
  })

  it('does not claim no rule fits when the rules were not all read', () => {
    const answer = routeByRules([], noMembers, { type: 'nda' }, true)
    // still the safe outcome — a human triages it
    expect(answer.fell).toBe(true)
    expect(answer.handling).toBe('lawyer')
    // but not the same claim
    expect(answer.rule).not.toBe('No routing rule fits')
    expect(answer.rule).toBe('The routing rules could not all be read')
    expect(answer.say).toContain(String(ROUTING_RULE_LIMIT))
    expect(answer.say).toContain('may be fine')
  })
})

describe('maySeeRequesterView', () => {
  // The requester view used to have no authority check at all — the address was the only
  // key, which is what `actor.link-guesser` names in the book. Everything here is about who
  // gets in, so a false pass is an exposure and worth guarding tightly.
  const req = { submitter_user_id: '116065', submitter_email: 'clavia.requester@lumen.io' }

  it('lets a lawyer or an admin see any request', () => {
    expect(maySeeRequesterView({ userId: '999', role: 'lawyer' }, req)).toBe(true)
    expect(maySeeRequesterView({ userId: '999', role: 'admin' }, req)).toBe(true)
    // case is not the caller's problem
    expect(maySeeRequesterView({ userId: '999', role: 'Admin' }, req)).toBe(true)
  })

  it('lets the submitter see their own request, by id', () => {
    expect(maySeeRequesterView({ userId: '116065', role: 'requester' }, req)).toBe(true)
  })

  // The reason this does not reuse `samePerson`: one human legitimately has two ids on this
  // tenant, and id-exclusive matching would refuse the actual requester their own request.
  it('lets the submitter in by email when their id is a different one', () => {
    expect(
      maySeeRequesterView(
        { userId: '87133', email: 'Clavia.Requester@LUMEN.io', role: 'requester' },
        req,
      ),
    ).toBe(true)
  })

  // THE HEADLINE. A stranger with the link is exactly what this guard exists to stop.
  it('refuses a requester who did not submit it', () => {
    expect(
      maySeeRequesterView({ userId: '116052', email: 'clavia.uitest@lumen.io', role: 'requester' }, req),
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
    expect(maySeeRequesterView({ userId: '116052', role: 'requester' }, withTeam)).toBe(true)
    expect(
      maySeeRequesterView({ userId: '87133', email: 'Clavia.UITest@LUMEN.io', role: 'requester' }, withTeam),
    ).toBe(true)
    // and the same person is still refused when they are NOT on the team
    expect(maySeeRequesterView({ userId: '116052', role: 'requester' }, req)).toBe(false)
  })

  it('does not let an empty or unidentifiable deal-team row admit anybody', () => {
    expect(maySeeRequesterView({ userId: '116052' }, { ...req, deal_team: [] })).toBe(false)
    expect(maySeeRequesterView({ userId: '116052' }, { ...req, deal_team: [{}] })).toBe(false)
    expect(maySeeRequesterView({}, { ...req, deal_team: [{}] })).toBe(false)
  })

  it('refuses a session it cannot identify at all', () => {
    expect(maySeeRequesterView({}, req)).toBe(false)
    expect(maySeeRequesterView({ userId: undefined, email: undefined, role: undefined }, req)).toBe(false)
  })

  it('refuses an unknown or blank role that matches nothing else', () => {
    expect(maySeeRequesterView({ userId: '999', role: 'auditor' }, req)).toBe(false)
    expect(maySeeRequesterView({ userId: '999', role: '' }, req)).toBe(false)
  })

  // A request with no submitter recorded must not become readable by anyone who also has
  // nothing recorded — two absent values are not a match.
  it('does not match absence against absence', () => {
    expect(maySeeRequesterView({ userId: '', email: '' }, { })).toBe(false)
    expect(maySeeRequesterView({ userId: '116065' }, {})).toBe(false)
    expect(maySeeRequesterView({}, req)).toBe(false)
  })
})
