// Area B — the band over an older version on show (legal-template-version.r.every-published-version-is-kept-and-opens-read-only,
// r.the-words-for-a-clavia-version, legal-template.restore-a-version): "Viewing v3 · 5 Sep 2026 · Roger Bennett", or
// "Viewing v6 · 27 Nov 2026 · saved by Clavia, not published"; Back to latest; and, for the owner and Legal Admins on a
// template that is not Archived, Restore this version. The restore writes the version's wording and fields into the
// draft, publishes nothing, and says "vN is restored into the draft." with no Undo.
import { useState } from 'react'
import { toast } from 'sonner'
import { useTemplateStore, personName } from '@/clavia/data/templateStore'
import type { TemplateVersion } from '@/clavia/data/templates'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { restoreAVersion } from '@/clavia/templates/api/publish'
import { usePage } from '@/clavia/templates/page/context'
import { fmtDate } from '@/clavia/templates/page/details/dates'
import { can } from '@/clavia/templates/who'
import '@/clavia/templates/page/publish/publish.css'

/** The band's words after "Viewing". */
export function bandWords(v: TemplateVersion, nameOf: (id: string) => string): string {
  if (!v.publishedOn) return `v${v.number} · ${fmtDate(v.madeOn)} · saved by Clavia, not published`
  return `v${v.number} · ${fmtDate(v.publishedOn)} · ${nameOf(v.publishedBy ?? '')}`
}

export default function VersionBand() {
  const { t, viewer, viewing, setViewing } = usePage()
  const people = useTemplateStore((s) => s.people)
  const [busy, setBusy] = useState(false)
  if (!viewing) return null
  // asked of the template as it is: the older version on show is what is restored (restore-a-version.r.who-may)
  const mayRestore = can('restore-a-version', t, viewer)
  const restore = () => {
    setBusy(true)
    restoreAVersion(t.id, viewing.number)
      .then(() => {
        toast(`v${viewing.number} is restored into the draft.`)
        setViewing(undefined)
      })
      .catch((e) => toast(isTemplateError(e) ? e.message : `v${viewing.number} was not restored. Try again.`))
      .finally(() => setBusy(false))
  }
  return (
    <div className="tpl-band" role="status">
      <span className="tpl-band-t">
        <b>Viewing</b> {bandWords(viewing, (id) => personName({ people }, id))}
      </span>
      <span className="pb-grow" />
      <button className="btn" type="button" onClick={() => setViewing(undefined)}>
        Back to latest
      </button>
      {mayRestore && (
        <button className="btn btn--primary" type="button" disabled={busy} onClick={restore}>
          Restore this version
        </button>
      )}
    </div>
  )
}
