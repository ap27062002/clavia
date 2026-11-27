// /gdocs/signed-in: where the sign-in pop-up lands once the person has signed in
// (google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles). It tells the sidebar's page, with the
// token when the server gives one, and closes. The Word pane's /word/signed-in, with
// window.opener in place of Office's dialog. Opened in a plain browser tab instead, it says so.

import { useEffect, useState } from 'react'
import { CheckCircle2, LoaderCircle } from 'lucide-react'

import { reportSignedIn } from './sidebarSignIn'

export default function GoogleSignedInPage() {
  const [state, setState] = useState<'sending' | 'sent' | 'no-sidebar'>('sending')

  useEffect(() => {
    let live = true
    void reportSignedIn().then((sent) => {
      if (!live) return
      setState(sent ? 'sent' : 'no-sidebar')
      if (sent) window.close()
    })
    return () => {
      live = false
    }
  }, [])

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-3 p-6 text-center">
      {state === 'sending' ? (
        <LoaderCircle className="size-6 animate-spin text-muted-foreground" aria-hidden />
      ) : (
        <CheckCircle2 className="size-6 text-emerald-600" aria-hidden />
      )}
      <p className="text-sm text-foreground">
        {state === 'sending' ? 'Signing you in to Google Docs…' : 'You are signed in. You can close this window.'}
      </p>
    </main>
  )
}
