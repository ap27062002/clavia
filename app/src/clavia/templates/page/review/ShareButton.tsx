// Area D — Share in the page header, for the owner, a Legal Admin or an Editor (legal-template.share.r.who-may).
// Opens ShareDialog. STUB until area D builds the dialog.
import { useState } from 'react'
import { usePage } from '@/clavia/templates/page/context'
import ShareDialog from '@/clavia/templates/page/review/ShareDialog'

export default function ShareButton() {
  const { t, can } = usePage()
  const [open, setOpen] = useState(false)
  if (!can('share')) return null
  return (
    <>
      <button className="btn" type="button" onClick={() => setOpen(true)}>
        Share
      </button>
      {open && <ShareDialog templateId={t.id} onClose={() => setOpen(false)} />}
    </>
  )
}
