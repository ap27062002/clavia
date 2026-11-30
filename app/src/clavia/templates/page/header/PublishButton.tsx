// Area B — Publish / Published in the page header (feat.templates-library.scope.publish,
// legal-template-version.open-publish-box.r.the-button-follows-the-state). Only the owner and Legal Admins see it,
// never on an Archived template. It reads Publish (never published, a Draft brought back from the archive, or
// changes since) or Published (nothing changed since), each with its hover words, and a press only opens the box.
// LB-1546: who sees it and its state come from the server's Read get (rights.publish, publish.nothing, the version in
// use). A template the server does not know (only the in-memory store holds it) cannot be published: who would
// publish it sees a short note in its place.
import { useState } from 'react'
import { Tip } from '@/clavia/shared/Tip'
import { publishButtonState, publishHover } from '@/clavia/templates/api/publish'
import { serverMay } from '@/clavia/templates/page/pageRead'
import { usePage } from '@/clavia/templates/page/context'
import { can } from '@/clavia/templates/who'
import PublishBox from '@/clavia/templates/page/publish/PublishBox'
import '@/clavia/templates/page/publish/publish.css'

/** On a template the server does not hold yet, in place of Publish. */
export const NOT_SAVED_YET = 'This template is not saved yet, so it cannot be published.'

const Done = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
)

export default function PublishButton() {
  const { t, viewer, serverRead: server } = usePage()
  const [at, setAt] = useState<HTMLElement | null>(null)
  // a template only the in-memory store holds (a Clavia chat made it): who would publish it is told why they cannot.
  // PM: these words (a finding).
  if (!server) return can('publish', t, viewer) ? <span className="tpl-pub-note">{NOT_SAVED_YET}</span> : null
  // asked of the template itself: Publish publishes the draft, whichever version is on show
  if (!serverMay('publish', server.rights, t.status)) return null
  const state = publishButtonState(server)
  return (
    <>
      <Tip label={publishHover(server)}>
        <button
          className={`btn tpl-pub-btn${state === 'published' ? ' is-done' : ''}`}
          type="button"
          aria-haspopup="dialog"
          onClick={(e) => setAt(at ? null : e.currentTarget)}
        >
          {state === 'published' && <Done />}
          {state === 'published' ? 'Published' : 'Publish'}
        </button>
      </Tip>
      {at && <PublishBox t={t} server={server} anchor={at} onClose={() => setAt(null)} />}
    </>
  )
}
