// Area B — Name ▾ → Versions ▸: the draft and every version, newest first (feat.template-page.scope.versions,
// legal-template-version.r.every-published-version-is-kept-and-opens-read-only, r.the-words-for-a-clavia-version):
// a published one as "v3 · 5 Sep 2026", one Clavia saved as "v6 · 27 Nov 2026 · by Clavia", "in use" after the
// version in use, and the one on show ticked. A version Clavia saved that no Publish put in use is listed only for
// who may see the draft (r.who-sees-a-clavia-version). There is no compare.
import type { MenuEntry } from '@/clavia/chat/PopMenu'
import { publishedVersion, type TemplateVersion } from '@/clavia/data/templates'
import type { PageCtx } from '@/clavia/templates/page/context'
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

export function versionsEntries(ctx: PageCtx): MenuEntry[] {
  const { t, viewing, setViewing } = ctx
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
