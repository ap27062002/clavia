import { Suspense, type ReactNode } from 'react'
import { installStaleChunkReload, lazyWithReload } from '@/lib/lazyWithReload'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { I18nProvider } from '@/lib/i18n'
import Login from '@/routes/Login'
import ForgotPassword from '@/routes/ForgotPassword'
import UpdatePassword from '@/routes/UpdatePassword'
import Shell from '@/clavia/Shell'
import { inHiddenSection } from '@/clavia/railNav'
import PlaybooksScreen from '@/clavia/screens/PlaybooksScreen'
import TemplatesScreen from '@/clavia/screens/TemplatesScreen'
import RequestsScreen from '@/clavia/screens/RequestsScreen'
import ReviewScreen from '@/clavia/screens/ReviewScreen'
import { OpenSettings } from '@/clavia/settings/OpenSettings'
import HomeScreen from '@/clavia/home/HomeScreen'
import HistoryScreen from '@/clavia/history/HistoryScreen'
import ThreadScreen from '@/clavia/chat/ThreadScreen'
import ProjectsListScreen from '@/clavia/projects/ProjectsListScreen'
import ProjectPage from '@/clavia/projects/ProjectPage'
import IntakeListScreen from '@/clavia/intake/IntakeListScreen'
import RequestPage from '@/clavia/intake/RequestPage'
import RequesterPortal from '@/clavia/intake/RequesterPortal'
import RepositoryListScreen from '@/clavia/repository/RepositoryListScreen'
import RepositoryDocumentPage from '@/clavia/repository/RepositoryDocumentPage'
import LegalOnly from '@/clavia/repository/LegalOnly'
import ReviewTablesListScreen from '@/clavia/reviewTables/ReviewTablesListScreen'
import CreateReviewTablePage from '@/clavia/reviewTables/CreateReviewTablePage'
import ReviewTablePage from '@/clavia/reviewTables/ReviewTablePage'
import PlaybookDetailsPage from '@/clavia/playbooks/PlaybookDetailsPage'
import { appBase } from '@/lib/appBase'
import DraftCanvas from '@/clavia/assistant/DraftCanvas'
import PlannedPage from '@/clavia/shared/PlannedPage'
import PageLoader from '@/clavia/shared/PageLoader'
import WordPane from '@/word/WordPane'
import SignedInPage from '@/word/SignedInPage'
import GoogleDocsPane from '@/gdocs/GoogleDocsPane'
import GoogleSignedInPage from '@/gdocs/signIn/GoogleSignedInPage'
import OpeningPage from '@/routes/OpeningPage'
import { WAITING_FOR } from '@/lib/waitingTab'
import '@/clavia/theme.css'
import '@/clavia/clavia.css'

// BrowserRouter (clean URLs, no #). The mount path is never hardcoded here — the engine
// bakes it in as Vite's `base` (VITE_APP_BASE, see vite.config.ts) and the app reads it
// back as BASE_URL, so one value covers every slot it serves. A deploy build bakes '/'
// (the app's domain root → basename normalizes to undefined = root); a preview slot bakes
// its /agent-api/… path. The trailing slash goes because react-router rejects '/a/b'
// against basename '/a/b/'.
// The only lazily-loaded route in the app, and it earns it. `<Copilot>` pulls in the
// platform's whole block runtime — tiptap, exceljs, xlsx, pdf, an emoji picker, a code
// highlighter, elk — which took the main chunk from 1,358 kB to 5,574 kB when imported
// directly (gzip 385 kB → 1,643 kB). Behind `lazy`, that weight loads only for someone who
// opens the assistant, and every other screen is unchanged.
const AssistantScreen = lazyWithReload(() => import('@/clavia/assistant/AssistantScreen'))
// Lazy for exactly the same reason, and it has to be: it mounts the same `<Copilot>`, so an
// eager import here would pull that whole block runtime back into the main chunk and undo
// the saving above for every screen. Behind `lazy` the two share one extra chunk, loaded
// only by whoever opens a chat.
const AskAboutRequest = lazyWithReload(() => import('@/clavia/assistant/AskAboutRequest'))
// LB-478: the platform's connect pages, from the SDK. They carry the platform's connection
// form, so they load only when a connect popup opens one.
const RuntimeConnectionRoute = lazyWithReload(() =>
  import('@/connections/ConnectionPages').then((m) => ({ default: m.RuntimeConnectionRoute })),
)
const CompleteOAuthRoute = lazyWithReload(() =>
  import('@/connections/ConnectionPages').then((m) => ({ default: m.CompleteOAuthRoute })),
)
// The Word test page (src/word/dev): the Word pane beside a fake Word document, for trying the
// pane in a plain browser tab. Dev server only: in a build DEV is false, so the import and the
// fake Word go away with it.
const WordDevPage = import.meta.env.DEV ? lazyWithReload(() => import('@/word/dev/WordDevPage')) : null
// The Google Docs test page (src/gdocs/dev, LB-1077): the sidebar beside an in-memory Google Doc.
// Dev server only, as the Word one.
const GoogleDocsDevPage = import.meta.env.DEV ? lazyWithReload(() => import('@/gdocs/dev/GoogleDocsDevPage')) : null

// LB-462: one reload when a chunk named by an older build is gone (src/lib/lazyWithReload.ts).
installStaleChunkReload()

const basename = appBase() || undefined

// LB-623: an address in a section out of this phase (railNav's HIDDEN_THIS_PHASE) opens New
// Chat, so sign-in's return to where someone started never lands on a page the menu hides.
function ThisPhaseOnly({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  return inHiddenSection(pathname) ? <Navigate to="/" replace /> : children
}

// I18nProvider wraps the router, not main.tsx: main.tsx is engine-owned. It stays mounted
// whether or not this app is translated, because it owns <html lang/dir> (what makes the
// `ltr:`/`rtl:` Tailwind variants work at all), Radix's direction context, and the locale
// every `useFormatters()` date/number/currency is rendered in. Translation is opt-in on top
// of it — see src/lib/i18n.
export default function App() {
  return (
    <I18nProvider>
      <BrowserRouter basename={basename}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/update-password" element={<UpdatePassword />} />
          {/* the requester's own view of a request: no rail, nothing internal */}
          <Route path="/intake/:requestId/requester" element={<RequesterPortal />} />
          {/* A playbook's link: the enterprise chat's Artifact Details page, a page of its own
              with no rail, as the link opens there. Ranks above <Shell>'s /playbooks/*. */}
          <Route path="/playbooks/:name/details" element={<PlaybookDetailsPage />} />
          {/* The Clavia Intake agent's CANVAS TARGET: `Legal Intake | Update Draft` pushes
              `{ type: 'iframe', src: '/assistant/draft/<legal_request row id>' }`, so this
              renders inside the copilot's canvas, beside the thread. Outside <Shell> for
              the same reason the requester portal is — the rail would be a second app
              shell inside a 400–600px panel, and its links lead out of the iframe. Not
              lazy: the screen is one component and a read, and the `/assistant` route
              above states what makes lazy worth it there. */}
          <Route path="/assistant/draft/:requestId" element={<DraftCanvas />} />
          {/* The Word add-in (src/word/README.md). Outside <Shell>: Word shows these pages in
              its task pane, and nothing there may link to the rest of the app. One route for
              the pane, so switching its tabs never remounts it; WordPane sends any /word url
              it does not know back to /word instead of out to "/". */}
          {/* The connect popup (LB-478): the platform's own connection form and its OAuth
              return, on this host so the person's app session is enough. Outside <Shell>: a
              popup has no rail. /complete/oauth/:oauthId is the address the form gives the
              provider, so it cannot move. */}
          <Route
            path="/runtime-auth/new/:appName"
            element={
              <Suspense fallback={<PageLoader label="Opening the connection…" />}>
                <RuntimeConnectionRoute />
              </Suspense>
            }
          />
          <Route
            path="/complete/oauth/:oauthId"
            element={
              <Suspense fallback={<PageLoader label="Connecting…" />}>
                <CompleteOAuthRoute />
              </Suspense>
            }
          />
          <Route path="/word/signed-in" element={<SignedInPage />} />
          {/* LB-863: a tab opened at a click on a request waits here, not on about:blank, until its
              link is known (src/lib/waitingTab.ts). No rail: the tab leaves for DocuSign, Word or Outlook. */}
          {WAITING_FOR.map((what) => (
            <Route key={what} path={`/intake/:requestId/${what}`} element={<OpeningPage what={what} />} />
          ))}
          {WordDevPage && (
            <Route
              path="/word/dev"
              element={
                <Suspense fallback={null}>
                  <WordDevPage />
                </Suspense>
              }
            />
          )}
          <Route path="/word/*" element={<WordPane />} />
          {/* The Clavia sidebar in Google Docs (src/gdocs/README.md, LB-1077). Outside <Shell>, as
              the Word pane: Google's sidebar frames these pages, and nothing there may link to the
              rest of the app. GoogleDocsPane sends any /gdocs url it does not know back to /gdocs.
              /gdocs/signed-in is the sign-in pop-up's last page, not the sidebar's. */}
          <Route path="/gdocs/signed-in" element={<GoogleSignedInPage />} />
          {GoogleDocsDevPage && (
            <Route
              path="/gdocs/dev"
              element={
                <Suspense fallback={null}>
                  <GoogleDocsDevPage />
                </Suspense>
              }
            />
          )}
          <Route path="/gdocs/*" element={<GoogleDocsPane />} />
          <Route
            element={
              <ThisPhaseOnly>
                <Shell />
              </ThisPhaseOnly>
            }
          >
            <Route index element={<HomeScreen />} />
            {/* one conversation with the agent that is about no playbook, in the home chat:
                where History opens it (rail and page). A playbook's opens beside it instead. */}
            <Route path="/chat/c/:caseId" element={<HomeScreen />} />
            <Route path="/chat/:threadId" element={<ThreadScreen />} />
            <Route path="/history" element={<HistoryScreen />} />
            {/* Submit with AI: the real Clavia Intake agent, through the platform's own
                copilot block. Intake's "Submit with AI" opens this route since LB-99
                (dec.2026-10-29.submit-with-ai-opens-the-agent); /chat stays for the other
                chats, and its simulated request turn is no longer reached from Intake. */}
            <Route
              path="/assistant"
              element={
                <Suspense fallback={<PageLoader label="Opening the assistant…" />}>
                  <AssistantScreen />
                </Suspense>
              }
            />
            <Route path="/playbooks/*" element={<PlaybooksScreen />} />
            <Route path="/templates/*" element={<TemplatesScreen />} />
            <Route path="/intake" element={<IntakeListScreen />} />
            <Route path="/intake/:requestId" element={<RequestPage />} />
            {/* Ask Clavia about an existing request (LB-81). INSIDE <Shell>, unlike the
                draft canvas: that one renders in the agent's own 400–600px iframe, where a
                rail would be a second app shell with links leading out of the frame. This
                is a screen a lawyer navigates to from the request page and back again, so
                it keeps the nav. `:requestId` is the `RQ-` number, as on the route above. */}
            <Route
              path="/intake/:requestId/ask"
              element={
                // Only the loader while the chat's code loads: the page must not flash a screen
                // that is not the chat. The request page prefetches this on ask-bar focus.
                <Suspense fallback={<PageLoader label="Opening the chat…" />}>
                  <AskAboutRequest />
                </Suspense>
              }
            />
            <Route
              path="/agents/*"
              element={<PlannedPage title="Agents" phase={5} what="Agents that review, redline and research on legal's behalf." />}
            />
            {/* The Repository: every fully signed document, for Legal roles only. It replaces
                the Vault, and an old /vault or /vault/:id link opens its list
                (legal-repository-document.r.where-the-repository-sits). */}
            <Route
              path="/repository"
              element={
                <LegalOnly>
                  <RepositoryListScreen />
                </LegalOnly>
              }
            />
            <Route
              path="/repository/:documentId"
              element={
                <LegalOnly>
                  <RepositoryDocumentPage />
                </LegalOnly>
              }
            />
            <Route path="/vault/*" element={<Navigate to="/repository" replace />} />
            {/* The Review Tables list: the rail item after the Repository, for Legal roles only
                (dec.2026-11-30.review-tables-is-in-the-rail, screen.review-tables-list). Its store
                is sample data in the app, with no backend (LB-1986, parent LB-1985). */}
            <Route
              path="/review-tables"
              element={
                <LegalOnly>
                  <ReviewTablesListScreen />
                </LegalOnly>
              }
            />
            {/* The Create New Review Table page: New review table › Start from a template ends on it
                (screen.review-create-page, LB-1987). Send makes the table in the sample store and
                opens it; the table screen itself is LB-1988, so its route is a plain placeholder. */}
            <Route
              path="/review-tables/new"
              element={
                <LegalOnly>
                  <CreateReviewTablePage />
                </LegalOnly>
              }
            />
            <Route
              path="/review-tables/:tableId"
              element={
                <LegalOnly>
                  <ReviewTablePage />
                </LegalOnly>
              }
            />
            {/* Contracts: the module the reference once called Requests keeps its route */}
            <Route path="/requests/*" element={<RequestsScreen />} />
            <Route path="/projects" element={<ProjectsListScreen />} />
            <Route path="/projects/:projectId" element={<ProjectPage />} />
            <Route path="/review/*" element={<ReviewScreen />} />
            {/* Settings is a modal since LB-780: an old /settings link opens it over Home */}
            <Route path="/settings/*" element={<OpenSettings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </I18nProvider>
  )
}
