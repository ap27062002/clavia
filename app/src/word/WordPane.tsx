// The Word add-in's frame: the page Word opened, filling the task pane.
//
// The Word pane is the part of this app that Word opens in its task pane, under /word. It has
// no link to any other part of the app: Office keeps the pane on the add-in's own pages, and a
// link out would leave the person on a web page inside Word with no way back.
//
// Two pages, as in the old add-in: /word is Ask (what the ribbon button opens) and /word/playbook
// is the playbook review. The old add-in had no tab bar between them, so this has none either.

import { Suspense, lazy } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { LoaderCircle } from 'lucide-react'

import { useClauseStream } from '@/word/review/session/clauseStream'

import './word.css'

// lazy: the copilot brings the platform's whole block runtime (see App.tsx)
const AskScreen = lazy(() => import('@/word/ask/AskScreen'))
const PlaybookReviewScreen = lazy(() => import('@/word/review/PlaybookReviewScreen'))

export default function WordPane() {
  const { pathname } = useLocation()
  const isPlaybook = /\/word\/playbook\/?$/.test(pathname)

  // a /word url the pane does not know stays in the pane
  if (!isPlaybook && !/\/word\/?$/.test(pathname)) return <Navigate to="/word" replace />

  return (
    <div className="word-pane relative flex h-dvh min-h-0 flex-col">
      <WordPaneScreen isPlaybook={isPlaybook} />
    </div>
  )
}

/** Ask or the playbook review. Also used by the Word test page (src/word/dev), beside its fake document. */
export function WordPaneScreen({ isPlaybook }: { isPlaybook: boolean }) {
  // here, not in the playbook screen, so a run's clauses keep arriving while Ask is open
  useClauseStream()
  return (
    <Suspense
      fallback={
        <div className="flex h-full items-center justify-center text-muted-foreground">
          <LoaderCircle className="size-5 animate-spin" aria-label="Loading" />
        </div>
      }
    >
      {isPlaybook ? <PlaybookReviewScreen /> : <AskScreen />}
    </Suspense>
  )
}
