// The Clavia sidebar in Google Docs (LB-1077, screen.google-docs-sidebar): the page the add-on's
// sidebar frames, under /gdocs. Like the Word pane it has no link to any other part of the app:
// the sidebar is Google's, and a link out would leave the person on a web page inside Google
// Docs with no way back.
//
// Two pages, as the Word pane has them (the person's decision: the Google pane gets every feature
// the Word pane has, Ask Clavia included): /gdocs is Ask Clavia and /gdocs/playbook the playbook
// review, with the Word pane's tab bar at the foot. Both screens are the Word pane's, unchanged,
// on the Google Docs host: every read and write goes up to the
// sidebar page by postMessage (bridge/postMessageTransport.ts) and from there to the Docs API.
// The run itself is started by this page and heard clause by clause, as in Word
// (q.google-docs-add-on-run-playbook-a-long-run): no Apps Script call waits on it.

import { Suspense, type ReactNode } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { LoaderCircle } from 'lucide-react'

import { DocumentHostProvider } from '@/documentHost/context'
import { lazyWithReload } from '@/lib/lazyWithReload'
import { WordTabBar } from '@/word/WordTabBar'

import { isSidebarOrigin } from './bridge/protocol'
import type { DocsTransport } from './bridge/transport'
import { sidebarOrigins } from './config'
import { useGoogleDocsHost } from './useGoogleDocsHost'
import { useSidebar } from './useSidebar'

import '@/word/word.css'
import './gdocs.css'

const PlaybookReviewScreen = lazyWithReload(() => import('@/review/PlaybookReviewScreen'))
// lazy: the copilot brings the platform's whole block runtime (see App.tsx)
const GoogleAsk = lazyWithReload(() => import('./ask/GoogleAsk'))

/** Google sends an add-on no event when the selection moves; each ask is one Apps Script call. */
const SELECTION_EVERY_MS = 2000

/** The playbook review's page. */
export const isPlaybookPath = (pathname: string) => /\/gdocs\/playbook\/?$/.test(pathname)
/** The pane's own pages: /gdocs (Ask) and /gdocs/playbook. Any other /gdocs url goes back to /gdocs, never out to '/'. */
export const isPanePath = (pathname: string) => /\/gdocs\/?$/.test(pathname) || isPlaybookPath(pathname)

export default function GoogleDocsPane() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const sidebar = useSidebar()
  if (!isPanePath(pathname)) return <Navigate to="/gdocs" replace />
  const isPlaybook = isPlaybookPath(pathname)
  return (
    <GoogleDocsPaneFrame>
      {sidebar.status === 'connecting' ? (
        <Waiting label="Connecting to Google Docs" />
      ) : sidebar.status === 'no-sidebar' ? (
        // no listed sidebar said hello: no token was sent, and neither screen is drawn, so a page
        // that frames this one without being our add-on can drive nothing
        <SidebarNotConnected />
      ) : (
        <GoogleDocsPaneScreen
          transport={sidebar.transport}
          isPlaybook={isPlaybook}
          onSwitch={(playbook) => navigate(playbook ? '/gdocs/playbook' : '/gdocs')}
        />
      )}
    </GoogleDocsPaneFrame>
  )
}

/**
 * What the sidebar's pages show when no listed Google Docs sidebar said hello: framed by an
 * origin not on the allowed list (named, so whoever sets up the deployment can add it), or not
 * framed by the add-on at all. Also the sign-in screen's (signIn/GoogleDocsSignIn.tsx).
 */
export function SidebarNotConnected() {
  const unlisted = unlistedSidebarOrigin()
  return (
    <p className="gdocs-unlisted" role="status" data-gdocs-state="not-connected">
      {unlisted ? (
        <>
          This Google Docs sidebar is not on Clavia&apos;s allowed list yet. Ask your admin to allow <code>{unlisted}</code>.
        </>
      ) : (
        <>Clavia is not connected to Google Docs. Reopen it from the Google Doc&apos;s Extensions menu (Open Clavia).</>
      )}
    </p>
  )
}

/** The sidebar's page: the Word pane's white page, fitted to Google's 300 px sidebar. */
export function GoogleDocsPaneFrame({ children, embedded = false }: { children: ReactNode; embedded?: boolean }) {
  return (
    <div className={`word-pane gdocs-pane relative flex min-h-0 flex-col${embedded ? ' flex-1' : ' h-dvh'}`}>
      {children}
    </div>
  )
}

/**
 * Ask Clavia or the playbook review on the open Google Doc, with the tab bar under it, as the Word
 * pane's WordPaneScreen. Also used by the test page (gdocs/dev), beside its in-memory Google Doc,
 * with that doc's transport in place of the sidebar's, switching with state instead of the address.
 * `children` stands in for the playbook review (the test page's sample run).
 */
export function GoogleDocsPaneScreen({
  transport,
  isPlaybook,
  onSwitch,
  selectionEveryMs = SELECTION_EVERY_MS,
  children,
}: {
  transport: DocsTransport | undefined
  isPlaybook: boolean
  onSwitch: (playbook: boolean) => void
  selectionEveryMs?: number
  children?: ReactNode
}) {
  const host = useGoogleDocsHost(transport, { selectionEveryMs })
  return (
    <DocumentHostProvider host={host}>
      {/* clips the history drawer, which waits off to the right, as in the Word pane (LB-240) */}
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
        <Suspense fallback={<Waiting label="Loading" />}>
          {isPlaybook ? (children ?? <PlaybookReviewScreen />) : <GoogleAsk transport={transport} />}
        </Suspense>
      </div>
      <WordTabBar isPlaybook={isPlaybook} onSwitch={onSwitch} label="Google Docs sidebar" />
    </DocumentHostProvider>
  )
}

/**
 * When Google's sidebar framed this page but its origin is not on the allowed list
 * (gdocs/config.ts), that origin, so whoever sets up the deployment can add it. Each add-on
 * deployment has its own (`https://n-<hash>-0lu-script.googleusercontent.com`), and it cannot be
 * read from the Doc's page, only from here. Null anywhere else.
 */
export function unlistedSidebarOrigin(
  win: { location: { ancestorOrigins?: { length: number; [i: number]: string } } } = window,
  allowed: readonly string[] = sidebarOrigins(),
): string | null {
  const parent = win.location.ancestorOrigins?.length ? win.location.ancestorOrigins[0] : null
  if (!parent || !/\.googleusercontent\.com$|\.usercontent\.goog$/.test(parent)) return null
  return isSidebarOrigin(parent, allowed) ? null : parent
}

function Waiting({ label }: { label: string }) {
  return (
    <div className="flex h-full flex-1 items-center justify-center text-muted-foreground">
      <LoaderCircle className="size-5 animate-spin" aria-label={label} />
    </div>
  )
}
