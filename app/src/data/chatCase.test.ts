// The bodies `chatCase.ts` sends, against what the enterprise chat was seen sending for the
// same actions (rename, pin, unpin, the two sidebar lists). A wrong field name here fails
// deep inside a platform automation with an error that names no field.
import { describe, expect, it } from 'vitest'
import {
  archiveParameters,
  callAutomation,
  caseRecordOf,
  caseListParameters,
  caseRoute,
  casesOf,
  hasMoreOf,
  historyListParameters,
  HISTORY_ORDER,
  HISTORY_QUERY,
  isCaseListQuery,
  LISTED_SOURCES,
  mergeCaseLists,
  PINNED_ORDER,
  railRowsOf,
  unmark,
  caseTitle,
  deleteParameters,
  pinParameters,
  playbookKeysOf,
  templateThreadsOf,
  requestIdsOf,
  renameParameters,
} from '@/data/chatCase'
import { getExecuteWorkflowNodeQueryKey } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { NEW_CHAT_SOURCE } from '@/clavia/assistant/agent'

describe('callAutomation', () => {
  it('goes through the callables app, synchronously', () => {
    expect(callAutomation('a1', { x: 1 })).toEqual({
      context: { appName: 'callables', resourceName: 'callables_call_automation' },
      inputs: { automationId: 'a1', synchronous: true, parameters: { x: 1 } },
    })
  })
})

describe('case actions', () => {
  it('pins by agent and case only: the caller is the person', () => {
    expect(pinParameters('e_1')).toEqual({ aiAgentId: 'clavia_agent', caseId: 'e_1' })
  })

  it('renames the subject and stops the platform summarising over it', () => {
    expect(renameParameters('e_1', 'NDA review')).toEqual({
      object_type: 'service_hub_case',
      recordId: 'e_1',
      updateFields: [
        { fieldName: 'properties.subject', actionType: 'SET', setValue: 'NDA review' },
        { fieldName: 'properties.additional.shouldSummarise', actionType: 'SET', setValue: false },
      ],
    })
  })

  it('archives by setting isArchived on the case', () => {
    expect(archiveParameters('e_1').updateFields).toEqual([{ fieldName: 'properties.isArchived', actionType: 'SET', setValue: true }])
  })

  it('deletes the case record itself', () => {
    expect(deleteParameters('e_1')).toEqual({ object_type: 'service_hub_case', entityId: 'e_1' })
  })
})

describe('caseListParameters', () => {
  it('asks for pinned conversations newest first', () => {
    expect(caseListParameters({ pinned: true })).toEqual({
      copilotType: 'AI_AGENT',
      page: { offset: 0, limit: 100 },
      isArchived: false,
      isBookmarked: true,
      aiAgentId: 'clavia_agent',
      SortBy: { field: 'cTm', order: 'DESC' },
    })
  })

  it('leaves pinned and archived conversations out of the rest, newest last message first', () => {
    expect(caseListParameters({ pinned: false })).toEqual({
      copilotType: 'AI_AGENT',
      page: { offset: 0, limit: 20 },
      isArchived: false,
      isBookmarked: false,
      aiAgentId: 'clavia_agent',
      SortBy: { field: 'properties_lastFanMessageTime', order: 'DESC' },
      excludePinSpace: true,
      excludePinAgent: true,
    })
  })
})

describe('casesOf', () => {
  it('reads the rows at response.cases', () => {
    expect(casesOf({ response: { cases: [{ caseId: 'e_1', summary: 'A' }, { nope: 1 }] } })).toEqual([{ caseId: 'e_1', summary: 'A' }])
  })

  it('is an empty list for anything else', () => {
    expect(casesOf(undefined)).toEqual([])
    expect(casesOf({ response: {} })).toEqual([])
  })
})

describe('caseRecordOf', () => {
  it('reads the name, the running cost and archived off the case', () => {
    const found = {
      objects: [{ properties: { subject: 'NDA review', isArchived: true, additional: { llmUsageDetails: { cost: 0.0073 } } } }],
    }
    expect(caseRecordOf(found)).toEqual({ subject: 'NDA review', cost: 0.0073, archived: true })
  })

  it('claims no name or cost the case does not carry', () => {
    expect(caseRecordOf({ objects: [{ properties: { subject: '  ' } }] })).toEqual({ subject: undefined, cost: undefined, archived: false })
    expect(caseRecordOf({ objects: [] })).toBeUndefined()
  })

  it('reads the copilot lookup answer, keyed by case id', () => {
    const found = { response: { object: { e_1: { properties: { subject: 'Renewal stop', additional: { llmUsageDetails: { cost: 0.036 } } } } } } }
    expect(caseRecordOf(found)).toEqual({ subject: 'Renewal stop', cost: 0.036, archived: false })
    expect(caseRecordOf({ response: { object: {} } })).toBeUndefined()
  })
})

describe('playbookKeysOf, from the copilot lookup', () => {
  it('reads the cases keyed by id', () => {
    const found = { response: { object: { e_1: { id: 'e_1', properties: { additional: { runtimeContext: { playbookId: 'pb-1' } } } }, e_2: { id: 'e_2', properties: {} } } } }
    expect(playbookKeysOf(found)).toEqual({ e_1: 'pb-1' })
  })
})

describe('playbookKeysOf', () => {
  it('maps each case to the playbook its runtime context names, and leaves the rest out', () => {
    const found = {
      objects: [
        { id: 'e_1', properties: { additional: { runtimeContext: { playbookId: 'playbook-abc' } } } },
        { id: 'e_2', properties: { additional: { runtimeContext: { legalRequestId: 'e_9' } } } },
        { id: 'e_3', properties: {} },
        { id: 'e_4', properties: { additional: { runtimeContext: { intent: 'create_playbook' } } } },
      ],
    }
    expect(playbookKeysOf(found)).toEqual({ e_1: 'playbook-abc', e_4: 'new' })
  })
})

describe('requestIdsOf', () => {
  it('maps each case to the request its runtime context names, and leaves the rest out (LB-604)', () => {
    const found = {
      response: {
        object: {
          e_1: { id: 'e_1', properties: { additional: { runtimeContext: { playbookId: 'playbook-abc' } } } },
          e_2: { id: 'e_2', properties: { additional: { runtimeContext: { legalRequestId: 'e_9' } } } },
          e_3: { id: 'e_3', properties: {} },
        },
      },
    }
    expect(requestIdsOf(found)).toEqual({ e_2: 'e_9' })
    expect(requestIdsOf(undefined)).toEqual({})
  })
})

describe('historyListParameters', () => {
  const base = { copilotType: 'AI_AGENT', isArchived: false, aiAgentId: 'clavia_agent', includeAllChats: true }

  it('reads Recents 30 at a time, newest last message first by default', () => {
    expect(historyListParameters({ pinned: false, sort: 'recent' })).toEqual({
      ...base,
      page: { offset: 0, limit: 30 },
      isBookmarked: false,
      SortBy: { field: 'properties_lastFanMessageTime', order: 'DESC' },
    })
  })

  it('reads the next page from where the last one ended', () => {
    expect(historyListParameters({ pinned: false, sort: 'recent', offset: 30 }).page).toEqual({ offset: 30, limit: 30 })
  })

  it('reads the pinned list in one page', () => {
    expect(historyListParameters({ pinned: true, sort: 'recent', offset: 30 })).toEqual({
      ...base,
      page: { offset: 0, limit: 2000 },
      isBookmarked: true,
      SortBy: { field: 'properties_lastFanMessageTime', order: 'DESC' },
    })
  })

  it.each([
    ['recent', { field: 'properties_lastFanMessageTime', order: 'DESC' }],
    ['oldest', { field: 'properties_lastFanMessageTime', order: 'ASC' }],
    ['az', { field: 'properties_subject', order: 'ASC' }],
    ['za', { field: 'properties_subject', order: 'DESC' }],
  ] as const)('sends the %s sort as %o', (sort, sortBy) => {
    expect(historyListParameters({ pinned: false, sort }).SortBy).toEqual(sortBy)
    expect(historyListParameters({ pinned: true, sort }).SortBy).toEqual(sortBy)
  })

  it('sends what was typed as searchQuery, trimmed, and nothing for an empty box', () => {
    expect(historyListParameters({ pinned: false, sort: 'recent', search: '  NDA ' })).toMatchObject({ searchQuery: 'NDA' })
    expect(historyListParameters({ pinned: false, sort: 'recent', search: '   ' })).not.toHaveProperty('searchQuery')
    expect(historyListParameters({ pinned: false, sort: 'recent' })).not.toHaveProperty('searchQuery')
  })
})

describe('hasMoreOf', () => {
  it('is true only when the list says it has more', () => {
    expect(hasMoreOf({ response: { hasMore: true } })).toBe(true)
    expect(hasMoreOf({ response: { hasMore: false } })).toBe(false)
    expect(hasMoreOf(undefined)).toBe(false)
  })
})

describe('caseRoute', () => {
  it('opens a playbook conversation beside its playbook, and any other in the home chat', () => {
    expect(caseRoute('e_1', 'playbook-abc')).toBe('/chat/pb-ses-playbook-abc?case=e_1')
    expect(caseRoute('e_2', 'new')).toBe('/chat/pb-ses-new?case=e_2')
    expect(caseRoute('e_3', undefined)).toBe('/chat/c/e_3')
  })
})

// LB-1679: a template chat's History row opens the template chat screen on that conversation, its template beside it
// (chat-thread.r.a-history-row-opens-where-its-conversation-lives, chat-thread.template-thread)
describe('templateThreadsOf', () => {
  it('maps a template flow chat to its flow’s screen, and an Edit with Chat one to its template’s', () => {
    const found = {
      response: {
        object: {
          e_up: { id: 'e_up', properties: { additional: { runtimeContext: { templateChat: 'upload' } } } },
          e_ex: { id: 'e_ex', properties: { additional: { runtimeContext: { templateChat: 'extract', repositoryFiles: [{ name: 'a.pdf', repositoryId: 'e_d' }] } } } },
          e_de: { id: 'e_de', properties: { additional: { runtimeContext: { templateChat: 'describe' } } } },
          e_ed: { id: 'e_ed', properties: { additional: { runtimeContext: { templateKey: 'tpl-abc' } } } },
          e_pb: { id: 'e_pb', properties: { additional: { runtimeContext: { playbookId: 'pb-1' } } } },
          e_odd: { id: 'e_odd', properties: { additional: { runtimeContext: { templateChat: 'other' } } } },
          e_none: { id: 'e_none', properties: {} },
        },
      },
    }
    expect(templateThreadsOf(found)).toEqual({ e_up: 'tpl-ses-upload', e_ex: 'tpl-ses-extract', e_de: 'tpl-ses-describe', e_ed: 'tpl-ses-edit-tpl-abc' })
  })

  it('reads a find-by-ids answer too', () => {
    expect(templateThreadsOf({ objects: [{ id: 'e_1', properties: { additional: { runtimeContext: { templateKey: 'k1' } } } }] })).toEqual({ e_1: 'tpl-ses-edit-k1' })
  })

  it('opens the row on the template chat screen, on that conversation', () => {
    expect(caseRoute('e_ex', undefined, 'tpl-ses-extract')).toBe('/chat/tpl-ses-extract?case=e_ex')
    expect(railRowsOf([{ caseId: 'e_ed', summary: 'NDA template' }], {}, false, { e_ed: 'tpl-ses-edit-tpl-abc' })[0]!.to).toBe('/chat/tpl-ses-edit-tpl-abc?case=e_ed')
    expect(railRowsOf([{ caseId: 'e_x' }], {}, false, {})[0]!.to).toBe('/chat/c/e_x')
  })
})

describe('railRowsOf', () => {
  it('keeps every conversation, in the order the list sent, with a playbook or not', () => {
    const cases = [
      { caseId: 'e_new', summary: 'Newest', modifiedTime: 300, createdTime: 100 },
      { caseId: 'e_pb', summary: 'About a playbook', modifiedTime: 200 },
      { caseId: 'e_old', createdTime: 50 },
    ]
    expect(railRowsOf(cases, { e_pb: 'playbook-abc' }, false)).toEqual([
      { caseId: 'e_new', title: 'Newest', to: '/chat/c/e_new', pinned: false, at: 300 },
      { caseId: 'e_pb', title: 'About a playbook', to: '/chat/pb-ses-playbook-abc?case=e_pb', pinned: false, at: 200 },
      { caseId: 'e_old', title: 'Untitled', to: '/chat/c/e_old', pinned: false, at: 50 },
    ])
  })

  it('names a row by its summary only, never its first message, and drops search marks', () => {
    expect(railRowsOf([{ caseId: 'e_1', content: 'first message' }], {}, true)[0]).toMatchObject({ title: 'Untitled', pinned: true })
    expect(railRowsOf([{ caseId: 'e_1', summary: 'Mutual **NDA** review' }], {}, false)[0]!.title).toBe('Mutual NDA review')
  })

  it('dates a row by its last message when the list carries one', () => {
    expect(railRowsOf([{ caseId: 'e_1', lastFanMessageTime: 900, modifiedTime: 500 }], {}, false)[0]!.at).toBe(900)
  })
})

describe('reading New Chat conversations as well', () => {
  it("lists the untagged conversations and New Chat's", () => {
    expect(LISTED_SOURCES).toEqual([undefined, 'new_chat', 'playbook'])
  })

  it('sends chatSource only for a tagged read: no tag reads the untagged ones', () => {
    expect(caseListParameters({ pinned: false, chatSource: 'new_chat' })).toMatchObject({ chatSource: 'new_chat' })
    expect(caseListParameters({ pinned: false })).not.toHaveProperty('chatSource')
    expect(historyListParameters({ pinned: false, sort: 'recent', chatSource: 'new_chat' })).toMatchObject({ chatSource: 'new_chat' })
    expect(historyListParameters({ pinned: false, sort: 'recent' })).not.toHaveProperty('chatSource')
  })
})

describe('mergeCaseLists', () => {
  const c = (caseId: string, modifiedTime: number, summary = caseId) => ({ caseId, modifiedTime, summary })
  const ids = (r: { cases: { caseId: string }[] }) => r.cases.map((x) => x.caseId)

  it('merges two newest-first reads into one newest-first list', () => {
    const playbook = [c('p1', 50), c('p2', 10)]
    const home = [c('h1', 40), c('h2', 30), c('h3', 5)]
    expect(ids(mergeCaseLists([playbook, home], HISTORY_ORDER.recent))).toEqual(['p1', 'h1', 'h2', 'p2', 'h3'])
  })

  it('stops at the limit and says how many of each read it used', () => {
    const r = mergeCaseLists([[c('p1', 50), c('p2', 10)], [c('h1', 40), c('h2', 30)]], HISTORY_ORDER.recent, 3)
    expect(ids(r)).toEqual(['p1', 'h1', 'h2'])
    expect(r.taken).toEqual([1, 2])
  })

  it('keeps each read in its own order, comparing only the heads', () => {
    // the platform orders by the last message, which the rows do not carry
    expect(ids(mergeCaseLists([[c('p1', 10), c('p2', 60)], [c('h1', 30)]], HISTORY_ORDER.recent))).toEqual(['h1', 'p1', 'p2'])
  })

  it('orders by name for A to Z and Z to A, ignoring search marks', () => {
    expect(ids(mergeCaseLists([[c('1', 0, '**Alpha**'), c('2', 0, 'Delta')], [c('3', 0, 'Bravo')]], HISTORY_ORDER.az))).toEqual(['1', '3', '2'])
    expect(ids(mergeCaseLists([[c('2', 0, 'Delta'), c('1', 0, 'Alpha')], [c('3', 0, 'Bravo')]], HISTORY_ORDER.za))).toEqual(['2', '3', '1'])
  })

  it('orders pinned rows by when the case was made, newest first', () => {
    const p = (caseId: string, createdTime: number) => ({ caseId, createdTime })
    expect(ids(mergeCaseLists([[p('a', 9), p('b', 1)], [p('c', 5)]], PINNED_ORDER))).toEqual(['a', 'c', 'b'])
  })

  it('lists a case once', () => {
    expect(mergeCaseLists([[c('x', 5)], [c('x', 5)]], HISTORY_ORDER.recent).cases).toHaveLength(1)
  })
})

// chat-thread.tag-in-an-ask.r.a-sent-tag-stays-one-pill: the platform names a chat after its
// first message, where a tag is `@<label>`; the name shows the label without the @
describe('caseTitle', () => {
  it('drops the @ of a tag at a word start', () => {
    expect(caseTitle('QA test only - LB-1562 tag check @QA test only - playbooks-publish - 26')).toBe('QA test only - LB-1562 tag check QA test only - playbooks-publish - 26')
    expect(caseTitle('@NDA v2 and @MSA')).toBe('NDA v2 and MSA')
  })
  it('turns the @ of a tag put right after a word into a space', () => {
    expect(caseTitle('Give me sumary of this laybook@QA test only - part-2-playbooks-screens - 5')).toBe('Give me sumary of this laybook QA test only - part-2-playbooks-screens - 5')
  })
  it('keeps an email, a lone @ and the search marks off', () => {
    expect(caseTitle('Reply to ann@acme.com today')).toBe('Reply to ann@acme.com today')
    expect(caseTitle('Call @ 5pm')).toBe('Call @ 5pm')
    expect(caseTitle('Mutual **NDA** with @Acme')).toBe('Mutual NDA with Acme')
    expect(caseTitle(undefined)).toBeUndefined()
  })
  it('is what the rail rows show', () => {
    expect(railRowsOf([{ caseId: 'e_1', summary: 'sum this laybook@QA - 5' }], {}, false)[0]!.title).toBe('sum this laybook QA - 5')
    expect(railRowsOf([{ caseId: 'e_1', summary: '@' }], {}, false)[0]!.title).toBe('@')
  })
})

describe('unmark', () => {
  it('drops the marks a search puts around matched words', () => {
    expect(unmark('create **nda** payload')).toBe('create nda payload')
    expect(unmark(undefined)).toBeUndefined()
  })
})

// A reply on a playbook's chat read each rail list twice, once per tag, though only the
// untagged reads can have moved: one reply, one read of each list.
describe('isCaseListQuery', () => {
  const LIST = 'list-automation'
  const rail = (pinned: boolean, chatSource?: string) =>
    getExecuteWorkflowNodeQueryKey(callAutomation(LIST, caseListParameters({ pinned, chatSource })) as never)
  const keys = [rail(true), rail(true, NEW_CHAT_SOURCE), rail(false), rail(false, NEW_CHAT_SOURCE)]
  const history = [HISTORY_QUERY, callAutomation(LIST, historyListParameters({ pinned: false, sort: 'recent' }))]

  it('without a tag, is every case-list read of the list automation', () => {
    expect(keys.every((k) => isCaseListQuery(k, LIST))).toBe(true)
    expect(isCaseListQuery(history, LIST)).toBe(true)
    expect(isCaseListQuery(rail(true), 'another-automation')).toBe(false)
  })

  it("with a playbook chat's tag (none), is the untagged pinned and recent reads, one of each", () => {
    const hit = keys.filter((k) => isCaseListQuery(k, LIST, { chatSource: undefined }))
    expect(hit).toEqual([rail(true), rail(false)])
  })

  it("with New Chat's tag, is New Chat's reads only", () => {
    expect(keys.filter((k) => isCaseListQuery(k, LIST, { chatSource: NEW_CHAT_SOURCE }))).toEqual([
      rail(true, NEW_CHAT_SOURCE),
      rail(false, NEW_CHAT_SOURCE),
    ])
  })

  it('keeps the History page, which reads every tag in one query', () => {
    expect(isCaseListQuery(history, LIST, { chatSource: undefined })).toBe(true)
  })
})
