// The Word add-in's frame: the page Word opened, filling the task pane.
//
// The Word pane is the part of this app that Word opens in its task pane, under /word. It has
// no link to any other part of the app: Office keeps the pane on the add-in's own pages, and a
// link out would leave the person on a web page inside Word with no way back.
//
// Two pages: /word is Ask (what the ribbon button opens) and /word/playbook is the playbook
// review. A tab bar at the foot of the pane switches between them, as the current ChargePoint
// add-in does (LB-198): Playbook on the left, Ask Clavia on the right. Without it the playbook
// review could not be reached inside Word at all, since the ribbon opens /word only.

import { Suspense } from 'react'
import { lazyWithReload } from '@/lib/lazyWithReload'
import { DocumentHostProvider } from '@/documentHost/context'
import { useWordHost } from '@/word/useWordHost'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { LoaderCircle } from 'lucide-react'

import { useWordLiveSync } from '@/word/live/useWordLiveSync'

import { WordTabBar } from './WordTabBar'

import './word.css'

// the tab bar has its own file, so the Google Docs sidebar takes it without the Word pane's Office code
export { WordTabBar }

// lazy: the copilot brings the platform's whole block runtime (see App.tsx)
const AskScreen = lazyWithReload(() => import('@/ask/AskScreen'))
const PlaybookReviewScreen = lazyWithReload(() => import('@/review/PlaybookReviewScreen'))

export default function WordPane() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isPlaybook = /\/word\/playbook\/?$/.test(pathname)
  // the open document and its request page kept in step while this pane is open (LB-535, LB-433)
  useWordLiveSync()

  // a /word url the pane does not know stays in the pane
  if (!isPlaybook && !/\/word\/?$/.test(pathname)) return <Navigate to="/word" replace />

  return (
    <div className="word-pane relative flex h-dvh min-h-0 flex-col">
      <WordPaneScreen isPlaybook={isPlaybook} onSwitch={(playbook) => navigate(playbook ? '/word/playbook' : '/word')} />
    </div>
  )
}

/**
 * Ask or the playbook review, with the tab bar under it. Also used by the Word test page
 * (src/word/dev), beside its fake document, which switches with state instead of the address.
 */
export function WordPaneScreen({ isPlaybook, onSwitch }: { isPlaybook: boolean; onSwitch: (playbook: boolean) => void }) {
  // the open Word document, for every read and write the screens make (LB-544)
  const host = useWordHost()
  return (
    <DocumentHostProvider host={host}>
      {/* clips the history drawer, which waits off to the right (translateX(100%)): unclipped,
          it widened the page and Word showed scroll bars on the whole pane (LB-240) */}
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
        <Suspense
          fallback={
            <div className="flex h-full items-center justify-center text-muted-foreground">
              <LoaderCircle className="size-5 animate-spin" aria-label="Loading" />
            </div>
          }
        >
          {isPlaybook ? <PlaybookReviewScreen /> : <AskScreen />}
        </Suspense>
      </div>
      <WordTabBar isPlaybook={isPlaybook} onSwitch={onSwitch} />
    </DocumentHostProvider>
  )
}
