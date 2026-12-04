// Area B: the words of Versions ▸, the band, Details' Version row, the Activity lines, and the lost-answer read.
import { beforeEach, describe, expect, it } from 'vitest'
import { useTemplateStore, personName } from '@/clavia/data/templateStore'
import type { TemplateActivity } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import { activityWords } from '@/clavia/templates/page/details/ActivityTab'
import { fmtDate } from '@/clavia/templates/page/details/dates'
import { landed, lookAgain } from '@/clavia/templates/page/publish/lookAgain'
import { bandWords } from '@/clavia/templates/page/versions/VersionBand'
import { versionRowWords, versionsFor } from '@/clavia/templates/page/versions/versionsEntries'
import { serverHasVersions, serverRowWords } from '@/clavia/templates/page/versions/versionsEntries'
import type { GetAnswer } from '@/clavia/templates/page/pageRead'
import { pickerNumber } from '@/clavia/templates/page/versions/VersionPicker'
import { viewerNow } from '@/clavia/templates/who'

const s = () => useTemplateStore.getState()
const tpl = (id: string) => s().templates.find((t) => t.id === id)!
const nameOf = (id: string) => personName(s(), id)
const text = (n: unknown): string => {
  if (n == null || typeof n === 'boolean') return ''
  if (typeof n === 'string' || typeof n === 'number') return String(n)
  if (Array.isArray(n)) return n.map(text).join('')
  const el = n as { type: unknown; props: { children?: unknown; n?: number } }
  if (typeof el.type === 'function' && 'n' in el.props) return el.props.n ? `v${el.props.n}` : ''
  return text(el.props.children)
}

beforeEach(() => {
  setLatency(0)
  s().reset()
})

describe('dates (legal-template.r.dates-on-the-template-page)', () => {
  it('reads DD Mon YYYY, the day padded to two digits', () => {
    expect(fmtDate('2026-09-05T10:00:00Z')).toBe('05 Sep 2026')
    expect(fmtDate('2026-11-27T10:00:00Z')).toBe('27 Nov 2026')
    expect(fmtDate('2026-12-02T10:00:00Z')).toBe('02 Dec 2026')
  })
})

describe('Versions ▸ and the band (feat.template-page.scope.versions)', () => {
  it('legal-template-version.r.the-words-for-a-clavia-version: rows newest first, each its number and date only, no "by Clavia" or "in use" (LB-2136)', () => {
    const t = tpl('mutual-nda')
    const { versions } = versionsFor({ t, viewer: viewerNow() })
    expect(versions.map((v) => v.number)).toEqual([5, 4, 3, 2, 1])
    expect(versionRowWords(versions[0]!)).toBe(`v5 · ${fmtDate(versions[0]!.madeOn)}`)
    expect(versionRowWords(versions[1]!)).toBe(`v4 · ${fmtDate(versions[1]!.publishedOn)}`)
  })

  it('proof.versions-a-clavia-version-is-seen-only-by-who-sees-the-draft', () => {
    s().signInAs('u-ben') // not on Mutual NDA's share list
    const r = versionsFor({ t: tpl('mutual-nda'), viewer: viewerNow() })
    expect(r.draft).toBe(false)
    expect(r.versions.map((v) => v.number)).toEqual([4, 3, 2, 1])
  })

  it('the band names the date and who published, or that Clavia saved it and it is not published', () => {
    const t = tpl('mutual-nda')
    expect(bandWords(t.versions[2]!, nameOf)).toBe(`v3 · ${fmtDate(t.versions[2]!.publishedOn)} · Roger Bennett`)
    expect(bandWords(t.versions[4]!, nameOf)).toBe('v5 · 26 Sep 2026 · saved by Clavia, not published')
  })
})

describe('Versions ▸ on a template the server read (LB-1546)', () => {
  it('the rows read as the page’s own: "v2 · 05 Nov 2026" for the one in use and "v3 · 27 Nov 2026" for a Clavia one, nothing after the date (LB-2136)', () => {
    expect(serverRowWords({ n: 2, madeBy: 'publish', madeOn: Date.parse('2026-11-05T10:00:00Z'), publishedOn: Date.parse('2026-11-05T10:00:00Z'), inUse: true })).toBe('v2 · 05 Nov 2026')
    expect(serverRowWords({ n: 3, madeBy: 'clavia', madeOn: Date.parse('2026-11-27T10:00:00Z') })).toBe('v3 · 27 Nov 2026')
  })

  it('the menu has Versions when the server says there is one this person may open (rights.seeDraft, never the stand-in viewer)', () => {
    const a = (rights: GetAnswer['rights'], latestVersion?: number, publishedVersion?: number): GetAnswer => ({ rights, template: { id: 'e_1', key: 'k', status: 'draft', latestVersion, publishedVersion } })
    expect(serverHasVersions(a({ seeDraft: true }, 1, 0))).toBe(true)
    expect(serverHasVersions(a({ seeDraft: false }, 1, 0))).toBe(false)
    expect(serverHasVersions(a({ seeDraft: false }, 3, 2))).toBe(true)
    expect(serverHasVersions(a({ seeDraft: true }, 0, 0))).toBe(false)
  })
})

describe('Activity lines (kinds-legal-template-activity.md)', () => {
  const line = (more: Partial<TemplateActivity>): TemplateActivity => ({ id: 'x', templateId: 'mutual-nda', kind: 'published', who: 'u-roger', at: '2026-11-04T14:05:00Z', ...more })
  it('each kind in its own words, versions as tags, never a comment’s words', () => {
    expect(text(activityWords(line({ kind: 'published', version: 1 }), nameOf))).toBe('published v1')
    expect(text(activityWords(line({ kind: 'version-restored', version: 3 }), nameOf))).toBe('restored v3 into the draft')
    expect(text(activityWords(line({ kind: 'detail-changed', detail: 'Jurisdiction', value: 'Germany' }), nameOf))).toBe('changed Jurisdiction to Germany')
    expect(text(activityWords(line({ kind: 'clavia-saved-a-version', who: 'clavia', version: 5, aboutUserId: 'u-grace' }), nameOf))).toBe('saved v5 on Grace Coleman’s ask')
    expect(text(activityWords(line({ kind: 'change-accepted', aboutUserId: 'u-matt' }), nameOf))).toBe('accepted Matt Rivera’s change')
    expect(text(activityWords(line({ kind: 'cloned', from: 'Mutual NDA' }), nameOf))).toBe('cloned this from Mutual NDA')
    expect(text(activityWords(line({ kind: 'commented', threadId: 'c1' }), nameOf))).toBe('commented')
  })
})

describe('a lost answer looks again (legal-template-version.publish.r.a-lost-answer-looks-again)', () => {
  const answer = (status: 'draft' | 'published', publishedVersion: number): GetAnswer => ({ template: { id: 'e_1', key: 'k', status, publishedVersion } })
  it('proof.publish-a-lost-answer-looks-again-and-makes-one-version: the write lands 4 seconds later and the page says published', async () => {
    let clock = 0
    const ok = await lookAgain('e_1', 1, {
      read: async () => (clock >= 4000 ? answer('published', 1) : answer('draft', 0)),
      wait: async (ms) => void (clock += ms),
    })
    expect(ok).toBe(true)
    expect(clock).toBe(4000)
    expect(landed(answer('published', 1), 1)).toBe(true)
  })

  it('when it never lands, it gives up after 30 seconds and says it did not go through; a read that fails is looked at again', async () => {
    let clock = 0
    let reads = 0
    const ok = await lookAgain('e_1', 1, {
      read: async () => {
        reads++
        if (reads === 2) throw new Error('504')
        return answer('draft', 0)
      },
      wait: async (ms) => void (clock += ms),
    })
    expect(ok).toBe(false)
    expect(clock).toBe(30_000)
    expect(reads).toBe(31)
  })

  it('LB-1602: slow reads do not stretch the look past 30 seconds of real time', async () => {
    let clock = 0
    let reads = 0
    const ok = await lookAgain('e_1', 1, {
      // each read takes 10 seconds before it answers
      read: async () => {
        reads++
        clock += 10_000
        return answer('draft', 0)
      },
      wait: async (ms) => void (clock += ms),
      now: () => clock,
    })
    expect(ok).toBe(false)
    expect(reads).toBe(3)
    expect(clock).toBeLessThanOrEqual(32_000)
  })

  it('LB-1602: a read still out when the time is up is not waited for', async () => {
    const t0 = Date.now()
    const ok = await lookAgain('e_1', 1, { read: () => new Promise(() => {}), forMs: 50, everyMs: 10 })
    expect(ok).toBe(false)
    expect(Date.now() - t0).toBeLessThan(1_000)
  })
})

describe('the beside-chat picker’s number (legal-template-version.r.who-sees-a-clavia-version)', () => {
  const a = (seeDraft: boolean): GetAnswer => ({ rights: { seeDraft }, template: { id: 'e_1', key: 'k', status: 'published', latestVersion: 6, publishedVersion: 4 } })
  it('the newest version for who sees the draft; the one in use for everyone else, never a number Clavia saved after it', () => {
    expect(pickerNumber(a(true))).toBe(6)
    expect(pickerNumber(a(false))).toBe(4)
    expect(pickerNumber({ rights: { seeDraft: false }, published: { n: 2 } })).toBe(2)
    expect(pickerNumber({})).toBe(1)
  })
})
