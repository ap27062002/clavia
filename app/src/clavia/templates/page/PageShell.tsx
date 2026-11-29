// SHELL — the template page (route /templates/:id): loads the template, works out the read-only rules once,
// and lays out the pieces each feature area owns (see ../OWNERS.md). Feature agents fill their own files;
// this one is the foundation's.
//
// Layout: side panel (Fields / Details / Activity) · header + banners + wording · Comments pane.
import { useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { findTemplate, useTemplateStore } from '@/clavia/data/templateStore'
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
import { shownFor } from '@/clavia/templates/page/shown'
import { DELETED_WORDS } from '@/clavia/templates/api/_shared'
import { can as canDo, isReadOnly, isWordMode, mayChangeRole, useViewer } from '@/clavia/templates/who'

/** `templateId`: the template to show when it is not the route's (beside a chat, area F's canvas viewer). */
export default function PageShell(props: { templateId?: string } = {}) {
  const params = useParams()
  const templateId = props.templateId ?? params.templateId
  const t = useTemplateStore((s) => findTemplate(s, templateId))
  const viewer = useViewer()
  const navigate = useNavigate()
  const [viewingNumber, setViewingNumber] = useState<number | undefined>()
  const [sideTab, setSideTabState] = useState<SideTab | null>('fields')
  const [commentsOpen, setCommentsOpenState] = useState(false)
  const [lit, setLit] = useState<string | null>(null)
  const [selection, setSelection] = useState<PageCtx['selection']>(null)
  const caret = useRef<Range | null>(null)
  const sheet = useRef<HTMLElement | null>(null)

  const ctx = useMemo<PageCtx | null>(() => {
    if (!t) return null
    const viewing: TemplateVersion | undefined = viewingNumber == null ? undefined : t.versions.find((v) => v.number === viewingNumber)
    const older = !!viewing
    return {
      t,
      viewer,
      viewing,
      setViewing: (v) => setViewingNumber(v?.number),
      readOnly: isReadOnly(t, older),
      readOnlyForMe: !mayChangeRole(t, viewer.person) || isReadOnly(t, older),
      wordMode: isWordMode(viewer.settings),
      can: (action) => canDo(action, t, viewer, older),
      // the latest draft for who may see it, the published version for everyone else; an older version on show wins
      // (canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version)
      shown: shownFor(t, viewing, viewer.person),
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
  }, [t, viewer, viewingNumber, sideTab, commentsOpen, lit, selection])

  // a gone template's page says so, with the way back to the list (legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends,
  // legal-template.r.a-deleted-templates-link-says-so). TODO(shell): r.a-draft-you-may-not-see-says-ask-the-owner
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
          <WordingEditor />
          <SuggestionMarks />
        </div>
        <CommentsPane />
      </div>
    </PageContext.Provider>
  )
}
