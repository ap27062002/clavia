// Area B — the band over an older version on show (legal-template-version.r.every-published-version-is-kept-and-opens-read-only,
// r.the-words-for-a-clavia-version, legal-template.restore-a-version): "Viewing v3 · 05 Sep 2026 · Roger Bennett", or
// "Viewing v6 · 27 Nov 2026 · saved by Clavia, not published"; Back to latest; and, for the owner and Legal Admins on a
// template that is not Archived, Restore this version. The restore writes the version's wording and fields into the
// draft, publishes nothing, and says "vN is restored into the draft." with no Undo.
// LB-1546: on a template the server read, Restore this version is Manage restore-version, shown by the server's
// rights (manage, not Archived), and the band's people are named by the users lookup. A refusal shows the
// server's words. A template only the in-memory store holds has no restore: the server does not know it.
import { useState } from 'react'
import { toast } from 'sonner'
import { useTemplateStore, personName } from '@/clavia/data/templateStore'
import type { TemplateVersion } from '@/clavia/data/templates'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { restoreAVersion } from '@/clavia/templates/api/publish'
import { usePage } from '@/clavia/templates/page/context'
import { fmtDate } from '@/clavia/templates/page/details/dates'
import { serverMay } from '@/clavia/templates/page/pageRead'
import { personLabel, useUserNames } from '@/data/users'
import '@/clavia/templates/page/publish/publish.css'

/** The band's words after "Viewing". */
export function bandWords(v: TemplateVersion, nameOf: (id: string) => string): string {
  if (!v.publishedOn) return `v${v.number} · ${fmtDate(v.madeOn)} · saved by Clavia, not published`
  return `v${v.number} · ${fmtDate(v.publishedOn)} · ${nameOf(v.publishedBy ?? '')}`
}

export default function VersionBand() {
  const { t, viewing, setViewing, serverRead } = usePage()
  const people = useTemplateStore((s) => s.people)
  const [busy, setBusy] = useState(false)
  const { lookup } = useUserNames(serverRead && viewing?.publishedBy ? [viewing.publishedBy] : [])
  if (!viewing) return null
  const nameOf = (id: string) => (serverRead ? personLabel(lookup, id) : personName({ people }, id))
  // asked of the template as it is: the older version on show is what is restored (restore-a-version.r.who-may)
  const mayRestore = !!serverRead && serverMay('restore-a-version', serverRead.rights, t.status)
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
  // the prototype's band (artifacts.js `ver-banner`): "Viewing **v3** · 05 Sep 2026 · Roger Bennett", then its buttons
  const words = bandWords(viewing, nameOf)
  const cut = words.indexOf(' · ')
  return (
    <div className="ver-banner tpl-band" role="status">
      <span className="ver-banner-t tpl-band-t">
        Viewing <b>{cut < 0 ? words : words.slice(0, cut)}</b>
        {cut < 0 ? '' : words.slice(cut)}
      </span>
      <span className="ver-banner-a">
        <button className="btn btn-quiet" type="button" onClick={() => setViewing(undefined)}>
          Back to latest
        </button>
        {mayRestore && (
          <button className="btn btn--primary" type="button" disabled={busy} onClick={restore}>
            Restore this version
          </button>
        )}
      </span>
    </div>
  )
}
