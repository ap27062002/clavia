// Area B — Publish / Published in the page header (feat.templates-library.scope.publish,
// legal-template-version.open-publish-box.r.the-button-follows-the-state). Only the owner and Legal Admins see it,
// never on an Archived template. It reads Publish (never published, a Draft brought back from the archive, or
// changes since) or Published (nothing changed since), each with its hover words, and a press only opens the box.
import { useState } from 'react'
import { Tip } from '@/clavia/shared/Tip'
import { publishButtonState, publishHover } from '@/clavia/templates/api/publish'
import { usePage } from '@/clavia/templates/page/context'
import { can } from '@/clavia/templates/who'
import PublishBox from '@/clavia/templates/page/publish/PublishBox'
import '@/clavia/templates/page/publish/publish.css'

const Done = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
)

export default function PublishButton() {
  const { t, viewer } = usePage()
  const [at, setAt] = useState<HTMLElement | null>(null)
  // asked of the template itself: Publish publishes the draft, whichever version is on show
  if (!can('publish', t, viewer)) return null
  const state = publishButtonState(t)
  return (
    <>
      <Tip label={publishHover(t)}>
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
      {at && <PublishBox t={t} anchor={at} onClose={() => setAt(null)} />}
    </>
  )
}
