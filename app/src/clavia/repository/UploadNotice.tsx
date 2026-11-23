// The upload notice (legal-repository-import.r.the-upload-notice, screen.repository-upload-notice):
// in the top-right corner of any Shell page, once per batch, when this page watched the batch end
// out of the card's sight (RepositoryUploads.tsx raises it). An upload mark, then "Upload process
// completed · Check status", where only "status" is a link, then an ×. It stays until the × or the
// link, with no timer, and takes no focus: Tab reaches status and then ×
// (hp.keyboard-and-focus-for-the-x-and-notice). Its own surface, not the message area
// (hp.notice-in-the-message-area is left to its own slice).
import { Link, useLocation } from 'react-router-dom'
import { NOTICE_LINK, NOTICE_WORDS } from '@/data/repositoryImport'
import type { UploadsApi } from './uploadsContext'
// the notice can show on a Shell page reached before the Repository list ever loaded
import './repository.css'

/** The Repository list's own route (App.tsx): status opens it. */
const LIST_PATH = '/repository'

export function UploadNoticeBar({ api }: { api: UploadsApi }) {
  const { pathname } = useLocation()
  const onList = pathname.replace(/\/+$/, '') === LIST_PATH
  return (
    // the provider's always-mounted live region holds it, so its words are announced
    <div className="rp-note">
      {/* an upload arrow, as on the Upload menu's Upload Files (Atlas LB-906 design) */}
      <span className="rp-note-ic">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 15.5V3.5M8 7.5l4-4 4 4" />
          <path d="M4 14v5a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-5" />
        </svg>
      </span>
      <p className="rp-note-t">
        {NOTICE_WORDS}
        {/* status opens the Repository list with the finished card and closes the notice; on the
            list already it does not open the page again (its filters stay), it only shows the card
            (check.k.notice-closed-on-the-list) */}
        <Link
          className="rp-note-link"
          to={LIST_PATH}
          onClick={(e) => {
            if (onList) e.preventDefault()
            api.openStatus()
          }}
        >
          {NOTICE_LINK}
        </Link>
      </p>
      {/* the ×: the finished card shows on the list at once, or the next time the uploader is there */}
      <button type="button" className="rp-note-x" aria-label="Close notice" onClick={api.closeNotice}>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
  )
}
