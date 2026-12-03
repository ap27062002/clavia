// Area B — Name ▾ → Versions ▸: every version, newest first, and no Draft row (feat.template-page.scope.versions,
// legal-template-version.r.every-published-version-is-kept-and-opens-read-only, r.the-words-for-a-clavia-version,
// r.how-many-versions-the-list-reads): the draft is the page's own state, reached by Back to latest.
// A published one as "v3 · 05 Sep 2026", one Clavia saved as "v6 · 27 Nov 2026 · by Clavia", "in use" after the
// version in use, and the one on show ticked. A version Clavia saved that no Publish put in use is listed only for
// who may see the draft (r.who-sees-a-clavia-version). There is no compare.
// LB-1546: on a template the server read, the rows are Read versions (read when the menu opens), the one picked is
// Read version n, and who sees the draft is the server's rights.seeDraft, never the stand-in viewer.
// LB-1571: Read versions comes in pages (legal-template-version.r.how-many-versions-the-list-reads: every version,
// however many, loading more as the person scrolls). The first page shows; the list's end asks for the next one, as
// the Templates list does (ScrollMore). A later page that fails says so at the list's end with Retry, and the rows
// already shown stay.
import { useCallback, useState } from 'react'
import { useInfiniteQuery } from '@tanstack/react-query'
import { toast } from 'sonner'
import type { MenuEntry } from '@/clavia/chat/PopMenu'
import { publishedVersion, type TemplateVersion } from '@/clavia/data/templates'
import { RingWords } from '@/clavia/shared/Ring'
import { ScrollMore } from '@/clavia/shared/ScrollMore'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { openVersion, readVersionsPage, versionOf, type ServerVersionRow } from '@/clavia/templates/api/publish'
import type { PageCtx } from '@/clavia/templates/page/context'
import type { GetAnswer } from '@/clavia/templates/page/pageRead'
import { TEMPLATE_READS } from '@/data/templateCall'
import { fmtDate } from '@/clavia/templates/page/details/dates'
import { maySeeDraft } from '@/clavia/templates/who'
import '@/clavia/templates/page/publish/publish.css'

/** One row of Versions ▸, as the prototype's cascade draws it (artifacts.js titleMenu `ver-row`): the number as a small
 * tag, then the rest of the book's words ("05 Sep 2026 · in use"); the one on show is marked. The " · " after the tag is
 * kept for screen readers and the words, and hidden. */
function VerRow({ words, on, disabled, onPick }: { words: string; on: boolean; disabled?: boolean; onPick: () => void }) {
  const cut = words.indexOf(' · ')
  const tag = cut < 0 ? '' : words.slice(0, cut)
  const rest = cut < 0 ? words : words.slice(cut + 3)
  return (
    <button className={`ver-row${on ? ' is-on' : ''}`} type="button" role="menuitemradio" aria-checked={on} disabled={disabled} onClick={onPick}>
      {tag && <span className="ver-row-tag">{tag}</span>}
      {tag && <span className="tpl-vers-sep"> · </span>}
      <span className="ver-row-main">
        <span className="ver-row-when">{rest}</span>
      </span>
    </button>
  )
}

/** The row's words: "v3 · 05 Sep 2026", "v6 · 27 Nov 2026 · by Clavia", with "in use" after the version in use. */
export function versionRowWords(v: TemplateVersion, inUse: number | undefined): string {
  const parts = [`v${v.number}`, fmtDate(v.publishedOn ?? v.madeOn)]
  if (v.madeBy === 'clavia') parts.push('by Clavia')
  if (v.number === inUse) parts.push('in use')
  return parts.join(' · ')
}

/** The version on show, the one Versions ▸ marks: the version picked, else the newest one listed, which is what the page
 *  shows while no older version is open ("the one on show marked", as the prototype's cascade marks it; LB-2124). */
export const shownVersion = (viewing: number | undefined, newest: number | undefined) => viewing ?? newest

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
  const q = useInfiniteQuery({
    queryKey: [TEMPLATE_READS, 'versions', t.id, seeDraft],
    queryFn: ({ pageParam, signal, meta }) => readVersionsPage(t.id, seeDraft, pageParam, { signal, meta }),
    initialPageParam: 0,
    // the next page starts after every row the server has sent so far
    getNextPageParam: (last, pages) => (last.hasMore ? pages.reduce((sum, p) => sum + p.got, 0) : undefined),
    retry: false,
  })
  const [opening, setOpening] = useState<number | null>(null)
  // newest first, each number once, however the pages fell
  const rows = [...new Map((q.data?.pages ?? []).flatMap((p) => p.rows).map((r) => [r.n, r])).values()].sort((a, b) => b.n - a.n)
  const { hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage } = q
  const more = useCallback(() => void fetchNextPage(), [fetchNextPage])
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
    <div className="tpl-vers" role="group" aria-label="Versions">
      {q.isPending && (
        <div className="tpl-vers-note">
          <RingWords label="Loading…" />
        </div>
      )}
      {/* a failed read says so in its own place, with Try again; the page stays
          (legal-template.r.the-template-page-loads-in-pieces) */}
      {q.isError && !q.data && (
        <div className="tpl-vers-note tpl-vers-err" role="alert">
          <span>Couldn't load</span>
          <button className="btn btn-quiet" type="button" disabled={q.isFetching} onClick={() => void q.refetch()}>
            Try again
          </button>
        </div>
      )}
      {rows.map((r) => (
        <VerRow key={r.n} words={serverRowWords(r, inUse)} on={shownVersion(viewing?.number, rows[0]?.n) === r.n} disabled={opening != null} onPick={() => pick(r.n)} />
      ))}
      {/* the list's end asks for the next page; a page that fails waits for Retry, and the rows above stay */}
      {!!q.data && (
        <ScrollMore hasMore={!!hasNextPage} loadingMore={isFetchingNextPage} failed={isFetchNextPageError} onMore={more} onRetry={more} count={rows.length} reach="0px" center />
      )}
    </div>
  )
}

/** Has this template a version the person may open? (Versions ▸ and the beside-chat picker show only then.) */
export function hasVersions(ctx: PageCtx): boolean {
  return ctx.serverRead ? serverHasVersions(ctx.serverRead) : versionsFor(ctx).versions.length > 0
}

/** The versions, newest first: Versions ▸ and the beside-chat picker both list these. */
export function VersionsList({ ctx, close }: { ctx: PageCtx; close: () => void }) {
  const { t, viewing, setViewing, serverRead } = ctx
  if (serverRead) return <ServerVersions ctx={ctx} server={serverRead} close={close} />
  const { versions } = versionsFor(ctx)
  const inUse = publishedVersion(t)?.number
  return (
    <div className="tpl-vers" role="group" aria-label="Versions">
      {versions.map((v) => (
        <VerRow key={v.number} words={versionRowWords(v, inUse)} on={shownVersion(viewing?.number, versions[0]?.number) === v.number} onPick={() => (setViewing(v), close())} />
      ))}
    </div>
  )
}

export function versionsEntries(ctx: PageCtx): MenuEntry[] {
  if (!hasVersions(ctx)) return []
  return [{ label: 'Versions', icon: 'files', more: true, run: () => {}, sub: (close) => <VersionsList ctx={ctx} close={close} /> }]
}
