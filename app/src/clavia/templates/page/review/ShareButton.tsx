// Area D — Share in the page header, for the owner, a Legal Admin or an Editor (legal-template.share.r.who-may), in
// any status. Opens ShareDialog: on a template the server holds (`serverKey`) its list is the server's (LB-1588), and
// who may is the server's rights.share (pageRead.ts rightsSay).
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
      {open && (
        <ShareDialog
          templateId={t.id}
          onClose={() => setOpen(false)}
          {...(t.serverKey ? { server: { key: t.serverKey, name: t.name, mayShare: can('share') } } : {})}
        />
      )}
    </>
  )
}
