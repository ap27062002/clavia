// /word/signed-in — where the sign-in dialog lands once the person has signed in. It tells the
// Word pane, which closes the dialog and reloads itself signed in. Opened in a plain browser
// tab instead, it just says so.

import { useEffect, useState } from 'react'
import { CheckCircle2, LoaderCircle } from 'lucide-react'

import { reportSignedIn } from '@/word/office'

export default function SignedInPage() {
  const [state, setState] = useState<'sending' | 'sent' | 'no-pane'>('sending')

  useEffect(() => {
    let live = true
    void reportSignedIn().then((sent) => {
      if (live) setState(sent ? 'sent' : 'no-pane')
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
        {state === 'no-pane' ? 'You are signed in. You can close this window.' : 'Signing you in to Word…'}
      </p>
    </main>
  )
}
