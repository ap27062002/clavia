// /intake/:requestId/docusign, /word and /outlook: the page a tab opened at a click shows until its
// link is known (LB-863, src/lib/waitingTab.ts). The request page that opened it points it at
// DocuSign, Word or Outlook, or closes it when the call fails. Still here after a minute and a
// half, or opened on its own, it links back to the request.

import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { LoaderCircle } from 'lucide-react'
import type { WaitingFor } from '@/lib/waitingTab'

const SAID: Record<WaitingFor, { title: string; line: string }> = {
  docusign: { title: 'Preparing DocuSign…', line: 'Your documents are being handed to DocuSign. This can take up to a minute.' },
  word: { title: 'Opening it in Word…', line: 'Word for the web opens here in a moment.' },
  outlook: { title: 'Opening it in Outlook…', line: 'Your draft opens here in Outlook in a moment.' },
}
// past every call's own limit: the page that opened this tab has closed or failed by now
const STALE_MS = 90_000

export default function OpeningPage({ what }: { what: WaitingFor }) {
  const { requestId = '' } = useParams()
  const said = SAID[what]
  const [stale, setStale] = useState(false)

  useEffect(() => {
    document.title = said.title
    const t = setTimeout(() => setStale(true), STALE_MS)
    return () => clearTimeout(t)
  }, [said.title])

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-3 p-6 text-center" aria-busy={!stale}>
      {!stale && <LoaderCircle className="size-6 animate-spin text-muted-foreground" aria-hidden />}
      <p className="text-base font-medium text-foreground">{stale ? 'This is taking too long.' : said.title}</p>
      <p className="max-w-sm text-sm text-muted-foreground">{stale ? 'Go back to the request and try again.' : said.line}</p>
      {stale && (
        <Link className="text-sm text-foreground underline" to={`/intake/${encodeURIComponent(requestId)}`}>
          Back to {requestId.toUpperCase()}
        </Link>
      )}
    </main>
  )
}
