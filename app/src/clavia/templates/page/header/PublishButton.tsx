// Area B — Publish / Published in the page header (feat.templates-library.scope.publish,
// legal-template-version.open-publish-box.r.the-button-follows-the-state). Only the owner and Legal Admins see it,
// never on an Archived template. It reads Publish (never published, a Draft brought back from the archive, or
// changes since) or Published (nothing changed since), each with its hover words, and a press only opens the box.
// LB-1546: who sees it and its state come from the server's Read get (rights.publish, publish.nothing, the version in
// use). A template the server does not know (only the in-memory store holds it) cannot be published: who would
// publish it sees a short note in its place.
import { useCallback, useRef, useState } from 'react'
import { Tip } from '@/clavia/shared/Tip'
import { publishButtonState, publishHover } from '@/clavia/templates/api/publish'
import { serverMay } from '@/clavia/templates/page/pageRead'
import { usePage } from '@/clavia/templates/page/context'
import { can } from '@/clavia/templates/who'
import PublishBox from '@/clavia/templates/page/publish/PublishBox'
import '@/clavia/templates/page/publish/publish.css'

/** On a template the server does not hold yet, in place of Publish. */
export const NOT_SAVED_YET = 'This template is not saved yet, so it cannot be published.'

/** The prototype's publish marks (artifacts.js paintPub): a play mark before it is in use, the building once it is. */
const Play = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5.6a1 1 0 0 1 1.52-.85l8.1 5.4a1 1 0 0 1 0 1.7l-8.1 5.4A1 1 0 0 1 8 16.4z" />
  </svg>
)
const Org = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 20h18M5 20V5.2a1.2 1.2 0 0 1 1.2-1.2h7.6A1.2 1.2 0 0 1 15 5.2V20" />
    <path d="M15 20v-9h3.8A1.2 1.2 0 0 1 20 12.2V20" />
    <path d="M8 8h4M8 12h4M8 16h4" />
  </svg>
)

export default function PublishButton() {
  const { t, viewer, serverRead: server } = usePage()
  const [at, setAt] = useState<HTMLElement | null>(null)
  // while a publish is going the box stays open: a second press of the button does not close it under the publish
  const busy = useRef(false)
  const onBusy = useCallback((b: boolean) => void (busy.current = b), [])
  // a template only the in-memory store holds (a Clavia chat made it): who would publish it is told why they cannot.
  // PM: these words (a finding).
  if (!server) return can('publish', t, viewer) ? <span className="tpl-pub-note">{NOT_SAVED_YET}</span> : null
  // asked of the template itself: Publish publishes the draft, whichever version is on show
  if (!serverMay('publish', server.rights, t.status)) return null
  const state = publishButtonState(server)
  return (
    <>
      {/* LB-1598: the hover words wrap in the bubble (lines), so a long one stays inside the window */}
      <Tip label={publishHover(server)} lines>
        {/* the header's Publish (.xp-publish): off before any Publish, stale (a dot after it) with changes since,
            live once nothing changed since */}
        <button
          className="xp-btn xp-publish tpl-pub-btn"
          type="button"
          aria-haspopup="dialog"
          aria-expanded={!!at}
          data-state={state === 'never' ? 'off' : state === 'changes' ? 'stale' : 'live'}
          data-scope={state === 'never' ? 'off' : 'org'}
          onClick={(e) => (at ? !busy.current && setAt(null) : setAt(e.currentTarget))}
        >
          <span className="xp-lock" aria-hidden="true">
            {state === 'never' ? <Play /> : <Org />}
          </span>
          {state === 'published' ? 'Published' : 'Publish'}
        </button>
      </Tip>
      {at && <PublishBox t={t} server={server} anchor={at} onClose={() => setAt(null)} onBusy={onBusy} />}
    </>
  )
}
