// SHELL — the template page (route /templates/:key): opens the template with Read get (pageRead.ts, LB-1544), works out
// the read-only rules once,
// and lays out the pieces each feature area owns (see ../OWNERS.md). Feature agents fill their own files;
// this one is the foundation's.
//
// Layout: side panel (Fields / Details / Activity) · header + banners + wording · Comments pane.
import { useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { findTemplate, useTemplateStore } from '@/clavia/data/templateStore'
import { RingWords } from '@/clavia/shared/Ring'
import type { TemplateVersion } from '@/clavia/data/templates'
import EmptyState from '@/clavia/shared/EmptyState'
import { PageContext, type PageCtx, type SideTab } from '@/clavia/templates/page/context'
import PageHeader from '@/clavia/templates/page/header/PageHeader'
import SidePanel from '@/clavia/templates/page/SidePanel'
import WordingEditor from '@/clavia/templates/page/editor/WordingEditor'
import CommentsPane from '@/clavia/templates/page/review/CommentsPane'
import SuggestionMarks from '@/clavia/templates/page/review/SuggestionMarks'
import VersionBand from '@/clavia/templates/page/versions/VersionBand'
import WordModeBanner from '@/clavia/templates/page/word/WordModeBanner'
import { serverMay, useTemplatePage } from '@/clavia/templates/page/pageRead'
import { shownFor } from '@/clavia/templates/page/shown'
import { DELETED_WORDS } from '@/clavia/templates/api/_shared'
import { can as canDo, isReadOnly, isWordMode, mayChangeRole, useViewer } from '@/clavia/templates/who'
import { useTemplateCalls } from '@/data/templateCall'

/** `templateId`: the template to show when it is not the route's (beside a chat, area F's canvas viewer). */
export default function PageShell(props: { templateId?: string } = {}) {
  const params = useParams()
  // bound here too: the page also opens beside a chat, outside the Templates screen
  useTemplateCalls()
  const asked = props.templateId ?? params.templateId
  const read = useTemplatePage(asked)
  const t = useTemplateStore((s) => (read.kind === 'ready' ? findTemplate(s, read.id) : undefined))
  const rights = read.kind === 'ready' ? read.rights : undefined
  const server = read.kind === 'ready' && read.server
  const wording = read.kind === 'ready' ? read.wording : true
  const serverRead = read.kind === 'ready' ? read.answer : undefined
  const storeViewer = useViewer()
  // a template the server read is decided by its rights alone: the in-memory viewer (a seeded Legal Admin) is no one
  // here, so every test in who.ts that a piece of the page runs on its own (maySeeDraft, mayManage, can) says no
  const viewer = useMemo(() => (server ? { person: undefined, settings: storeViewer.settings } : storeViewer), [server, storeViewer])
  const navigate = useNavigate()
  // the version itself, not only its number: a server template's versions come from Read version, not from the row
  const [viewingPicked, setViewingPicked] = useState<TemplateVersion | undefined>()
  // a Publish puts a new version in use: the band over an older one closes, so it never names a stale "in use"
  const inUseKey = `${t?.id}:${serverRead?.template?.publishedVersion ?? ''}`
  const [pickedFor, setPickedFor] = useState(inUseKey)
  if (pickedFor !== inUseKey) {
    setPickedFor(inUseKey)
    setViewingPicked(undefined)
  }
  const [sideTab, setSideTabState] = useState<SideTab | null>('fields')
  const [commentsOpen, setCommentsOpenState] = useState(false)
  const [lit, setLit] = useState<string | null>(null)
  const [selection, setSelection] = useState<PageCtx['selection']>(null)
  const caret = useRef<Range | null>(null)
  const sheet = useRef<HTMLElement | null>(null)

  const ctx = useMemo<PageCtx | null>(() => {
    if (!t) return null
    const viewing: TemplateVersion | undefined = viewingPicked && (t.versions.find((v) => v.number === viewingPicked.number) ?? viewingPicked)
    const older = !!viewing
    return {
      t,
      viewer,
      viewing,
      setViewing: setViewingPicked,
      readOnly: isReadOnly(t, older),
      readOnlyForMe: !mayChangeRole(t, viewer.person) || isReadOnly(t, older),
      wordMode: isWordMode(viewer.settings),
      // a server template: its rights, for what W1 wires only (archive, restore, delete, clone); nothing else has a
      // server call yet, so nothing else is offered (legal-template.r.every-control-shows-only-to-who-may).
      // A template only the store holds keeps the stand-in's rule.
      can: (action) => (server ? !older && serverMay(action, rights, t.status) : canDo(action, t, viewer, older)),
      // the latest draft for who may see it, the published version for everyone else; an older version on show wins
      // (canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version)
      shown: shownFor(t, viewing, viewer.person),
      serverRead,
      sideTab,
      // one side open at a time (legal-template.r.one-side-open-at-a-time) — TODO(shell): confirm which sides the rule pairs
      setSideTab: setSideTabState,
      commentsOpen,
      setCommentsOpen: setCommentsOpenState,
      lit,
      setLit,
      caret,
      sheet,
      selection,
      setSelection,
    }
  }, [t, server, rights, serverRead, viewer, viewingPicked, sideTab, commentsOpen, lit, selection])

  // a gone template's page says so, with the way back to the list (legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends,
  // legal-template.r.a-deleted-templates-link-says-so)
  if (read.kind === 'loading') return <RingWords label="Loading template…" />
  if (read.kind === 'failed')
    return <EmptyState size="page" icon="doc" className="mx-tpl-gone" title="Couldn't load" actions={[{ label: 'Try again', primary: true, onClick: read.retry }]} />
  // a draft the person may not see shows nothing of it, not even its name (legal-template.r.a-draft-you-may-not-see-says-ask-the-owner)
  if (read.kind === 'no-access')
    return (
      <EmptyState
        size="page"
        icon="doc"
        className="mx-tpl-gone"
        title="You don't have access to this template. Ask its owner to share it."
        actions={[{ label: 'Back to Templates', primary: true, onClick: () => navigate('/templates') }]}
      />
    )
  if (!t || !ctx)
    return (
      <EmptyState size="page" icon="doc" className="mx-tpl-gone" title={DELETED_WORDS} actions={[{ label: 'Back to Templates', primary: true, onClick: () => navigate('/templates') }]} />
    )

  return (
    <PageContext.Provider value={ctx}>
      <div className="mx-tpl">
        {sideTab && <SidePanel />}
        <div className="mx-tpl-main">
          <PageHeader />
          <VersionBand />
          <WordModeBanner />
          {/* an older version on show draws its own wording, which Read version brought (LB-1546) */}
          {wording || ctx.viewing ? (
            <WordingEditor />
          ) : (
            // the draft's wording is in the template's doc, which this page does not read yet (LB-1544 W1): say so,
            // never draw an empty sheet that reads as a template with no words
            <div className="mx-tpl-doc">
              <article className="mx-doc">
                <h1 className="mx-doc-title">{ctx.shown.name || 'Untitled template'}</h1>
                <EmptyState
                  size="box"
                  icon="doc"
                  className="mx-tpl-no-wording"
                  title="The wording is not shown here yet"
                  line="This template's wording opens here once the editor reads it from the server."
                />
              </article>
            </div>
          )}
          <SuggestionMarks />
        </div>
        <CommentsPane />
      </div>
    </PageContext.Provider>
  )
}
