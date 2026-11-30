// Area B — Name ▾ → Versions ▸: the draft and every version, newest first (feat.template-page.scope.versions,
// legal-template-version.r.every-published-version-is-kept-and-opens-read-only, r.the-words-for-a-clavia-version):
// a published one as "v3 · 5 Sep 2026", one Clavia saved as "v6 · 27 Nov 2026 · by Clavia", "in use" after the
// version in use, and the one on show ticked. A version Clavia saved that no Publish put in use is listed only for
// who may see the draft (r.who-sees-a-clavia-version). There is no compare.
// LB-1546: on a template the server read, the rows are Read versions (read when the menu opens), the one picked is
// Read version n, and who sees the draft is the server's rights.seeDraft, never the stand-in viewer.
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'
import type { MenuEntry } from '@/clavia/chat/PopMenu'
import { publishedVersion, type TemplateVersion } from '@/clavia/data/templates'
import { RingWords } from '@/clavia/shared/Ring'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { openVersion, readVersions, versionOf, type ServerVersionRow } from '@/clavia/templates/api/publish'
import type { PageCtx } from '@/clavia/templates/page/context'
import type { GetAnswer } from '@/clavia/templates/page/pageRead'
import { TEMPLATE_READS } from '@/data/templateCall'
import { fmtDate } from '@/clavia/templates/page/details/dates'
import { maySeeDraft } from '@/clavia/templates/who'
import '@/clavia/templates/page/publish/publish.css'

const Tick = () => (
  <span className="tpl-vers-tick" aria-hidden="true">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  </span>
)

/** The row's words: "v3 · 5 Sep 2026", "v6 · 27 Nov 2026 · by Clavia", with "in use" after the version in use. */
export function versionRowWords(v: TemplateVersion, inUse: number | undefined): string {
  const parts = [`v${v.number}`, fmtDate(v.publishedOn ?? v.madeOn)]
  if (v.madeBy === 'clavia') parts.push('by Clavia')
  if (v.number === inUse) parts.push('in use')
  return parts.join(' · ')
}

/** The versions a person may open: every one for who sees the draft, else only those a Publish put in use. */
export const versionsFor = (ctx: Pick<PageCtx, 't' | 'viewer'>) => {
  const draft = maySeeDraft(ctx.t, ctx.viewer.person)
  return { draft, versions: [...ctx.t.versions].reverse().filter((v) => draft || v.publishedOn) }
}

/** Has the server template a version this person may open? Who sees the draft has every one; else the version in use. */
export const serverHasVersions = (a: GetAnswer) => (a.rights?.seeDraft ? (a.template?.latestVersion ?? 0) > 0 : (a.template?.publishedVersion ?? a.published?.n ?? 0) > 0)

/** The words of one Read versions row, as for a version the page holds. */
export const serverRowWords = (r: ServerVersionRow, inUse: number | undefined) => versionRowWords(versionOf(r, { name: '', type: 'other', language: '', jurisdiction: '', placeholderStyle: 'square' }), inUse)

/** Versions ▸ of a template the server read: its rows, newest first; picking one opens it with Read version. */
function ServerVersions({ ctx, server, close }: { ctx: PageCtx; server: GetAnswer; close: () => void }) {
  const { t, viewing, setViewing } = ctx
  const seeDraft = !!server.rights?.seeDraft
  const q = useQuery({ queryKey: [TEMPLATE_READS, 'versions', t.id, seeDraft], queryFn: ({ signal, meta }) => readVersions(t.id, seeDraft, { signal, meta }), retry: false })
  const [opening, setOpening] = useState<number | null>(null)
  const rows = [...(q.data ?? [])].reverse()
  const inUse = rows.find((r) => r.inUse)?.n ?? server.template?.publishedVersion
  const pick = (n: number) => {
    if (opening != null) return
    setOpening(n)
    openVersion(t.id, n, t)
      .then((v: TemplateVersion) => (setViewing(v), close()))
      .catch((e) => toast(isTemplateError(e) ? e.message : `v${n} did not open. Try again.`))
      .finally(() => setOpening(null))
  }
  return (
    <div className="pb-menu tpl-vers" role="menu" aria-label="Versions">
      {seeDraft && (
        <button className="pb-mi" type="button" role="menuitemradio" aria-checked={!viewing} onClick={() => (setViewing(undefined), close())}>
          Draft
          {!viewing && <Tick />}
        </button>
      )}
      {q.isPending && <RingWords label="Loading…" />}
      {q.isError && (
        <p className="pb-mi" role="alert">
          {isTemplateError(q.error) ? q.error.message : 'The versions did not load. Try again.'}
        </p>
      )}
      {rows.map((r) => (
        <button key={r.n} className="pb-mi" type="button" role="menuitemradio" aria-checked={viewing?.number === r.n} disabled={opening != null} onClick={() => pick(r.n)}>
          <span>{serverRowWords(r, inUse)}</span>
          {viewing?.number === r.n && <Tick />}
        </button>
      ))}
    </div>
  )
}

export function versionsEntries(ctx: PageCtx): MenuEntry[] {
  const { t, viewing, setViewing, serverRead } = ctx
  if (serverRead) {
    if (!serverHasVersions(serverRead)) return []
    return [{ label: 'Versions', more: true, run: () => {}, sub: (close) => <ServerVersions ctx={ctx} server={serverRead} close={close} /> }]
  }
  const { draft, versions } = versionsFor(ctx)
  if (!versions.length) return []
  const inUse = publishedVersion(t)?.number
  return [
    {
      label: 'Versions',
      more: true,
      run: () => {},
      sub: (close) => (
        <div className="pb-menu tpl-vers" role="menu" aria-label="Versions">
          {draft && (
            <button className="pb-mi" type="button" role="menuitemradio" aria-checked={!viewing} onClick={() => (setViewing(undefined), close())}>
              Draft
              {!viewing && <Tick />}
            </button>
          )}
          {versions.map((v) => (
            <button key={v.number} className="pb-mi" type="button" role="menuitemradio" aria-checked={viewing?.number === v.number} onClick={() => (setViewing(v), close())}>
              <span>{versionRowWords(v, inUse)}</span>
              {viewing?.number === v.number && <Tick />}
            </button>
          ))}
        </div>
      ),
    },
  ]
}
