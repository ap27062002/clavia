// Area B: the words of Versions ▸, the band, Details' Version row, the Activity lines, and the lost-answer read.
import { beforeEach, describe, expect, it } from 'vitest'
import { useTemplateStore, personName } from '@/clavia/data/templateStore'
import type { TemplateActivity } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import { publish, restoreAVersion, versionDetail } from '@/clavia/templates/api/publish'
import { activityWords } from '@/clavia/templates/page/details/ActivityTab'
import { fmtDate } from '@/clavia/templates/page/details/dates'
import { landed, lookAgain } from '@/clavia/templates/page/publish/lookAgain'
import { bandWords } from '@/clavia/templates/page/versions/VersionBand'
import { versionRowWords, versionsFor } from '@/clavia/templates/page/versions/versionsEntries'
import { viewerNow } from '@/clavia/templates/who'
// LB-1544: the list's actions call the server now; these tests set up the store the way they did
import { setStatusInStore } from '@/clavia/templates/api/__fixtures__/storeList'
const archiveTemplate = async (id: string) => setStatusInStore(id, 'archived')
const restoreTemplate = async (id: string) => setStatusInStore(id, 'draft')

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
  it('reads D Mon YYYY', () => {
    expect(fmtDate('2026-09-05T10:00:00Z')).toBe('5 Sep 2026')
    expect(fmtDate('2026-11-27T10:00:00Z')).toBe('27 Nov 2026')
  })
})

describe('Versions ▸ and the band (feat.template-page.scope.versions)', () => {
  it('legal-template-version.r.the-words-for-a-clavia-version: rows newest first, Clavia marked, in use marked', () => {
    const t = tpl('mutual-nda')
    const { versions } = versionsFor({ t, viewer: viewerNow() })
    expect(versions.map((v) => v.number)).toEqual([5, 4, 3, 2, 1])
    expect(versionRowWords(versions[0]!, 4)).toBe(`v5 · ${fmtDate(versions[0]!.madeOn)} · by Clavia`)
    expect(versionRowWords(versions[1]!, 4)).toBe(`v4 · ${fmtDate(versions[1]!.publishedOn)} · in use`)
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

describe('Details › Version (legal-template.r.the-version-detail)', () => {
  it('v4 published with Clavia’s v5 after it reads "v5 · v4 published"; after Publish, "v5"', async () => {
    expect(versionDetail(tpl('mutual-nda'), true)).toBe('v5 · v4 published')
    expect(versionDetail(tpl('mutual-nda'), false)).toBe('v4')
    await publish('mutual-nda')
    expect(versionDetail(tpl('mutual-nda'), true)).toBe('v5')
  })

  it('proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing: after a restore, "v4 · v3 published"', async () => {
    await restoreAVersion('msa-short', 2)
    expect(versionDetail(tpl('msa-short'), true)).toBe('v4 · v3 published')
  })

  it('never published reads v1; a Draft brought back from the archive reads the number its Publish makes', async () => {
    expect(versionDetail(tpl('reseller'), true)).toBe('v1')
    await archiveTemplate('msa-short')
    await restoreTemplate('msa-short')
    expect(versionDetail(tpl('msa-short'), true)).toBe('v4')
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
  it('proof.publish-a-lost-answer-looks-again-and-makes-one-version: the write lands 4 seconds later and the page says published', async () => {
    const pressedAt = new Date().toISOString()
    let clock = 0
    const ok = await lookAgain('reseller', 1, pressedAt, {
      wait: async (ms) => {
        clock += ms
        if (clock === 4000) await publish('reseller')
      },
    })
    expect(ok).toBe(true)
    expect(landed(tpl('reseller'), 1, pressedAt)).toBe(true)
  })

  it('when it never lands, it gives up after 30 seconds and says it did not go through', async () => {
    let clock = 0
    const ok = await lookAgain('reseller', 1, new Date().toISOString(), { wait: async (ms) => void (clock += ms) })
    expect(ok).toBe(false)
    expect(clock).toBe(30_000)
    expect(tpl('reseller').status).toBe('draft')
  })
})
