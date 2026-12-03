// SHELL — the template page (route /templates/:key): opens the template with Read get (pageRead.ts, LB-1544), works out
// the read-only rules once,
// and lays out the pieces each feature area owns (see ../OWNERS.md). Feature agents fill their own files;
// this one is the foundation's.
//
// Layout (the prototype's full-screen template, template-chat.js tplRender): a card over the main area; its header
// (‹ · Name ▾ · Edit with Chat … Share · Comments · Open in Word · Publish · ×), the band over an older version, then
// the side panel (Fields / Details / Activity, its edge dragged, its knob folding it) · the wording · Comments pane.
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { findTemplate, useTemplateStore } from '@/clavia/data/templateStore'
import { RingWords } from '@/clavia/shared/Ring'
import type { TemplateVersion } from '@/clavia/data/templates'
import EmptyState from '@/clavia/shared/EmptyState'
import { PageContext, usePage, type PageCtx, type SideTab } from '@/clavia/templates/page/context'
import PageHeader from '@/clavia/templates/page/header/PageHeader'
import BesideActions from '@/clavia/templates/page/header/BesideActions'
import BesideName from '@/clavia/templates/page/header/BesideName'
import { useBesideChat } from '@/clavia/templates/chat/beside'
import { BackButton, CloseButton } from '@/clavia/templates/page/header/HeadButtons'
import SidePanel from '@/clavia/templates/page/SidePanel'
import WordingEditor from '@/clavia/templates/page/editor/WordingEditor'
import CommentsPane from '@/clavia/templates/page/review/CommentsPane'
import SuggestionMarks from '@/clavia/templates/page/review/SuggestionMarks'
import VersionBand from '@/clavia/templates/page/versions/VersionBand'
import WordModeBanner from '@/clavia/templates/page/word/WordModeBanner'
import { serverMay, useTemplatePage } from '@/clavia/templates/page/pageRead'
import { shownFor } from '@/clavia/templates/page/shown'
import { useCommentsToggle } from '@/clavia/templates/page/review/reviewUi'
import { DELETED_WORDS } from '@/clavia/templates/api/_shared'
import { can as canDo, isReadOnly, isWordMode, mayChangeRole, useViewer, type TemplateAction } from '@/clavia/templates/who'
import { useTemplateCalls } from '@/data/templateCall'
import '@/clavia/templates/page/shell.css'

/** What an older version on show leaves as on the latest draft: the threads (legal-template-comment.add.r.comments-on-an-older-version). */
const ON_THE_LATEST: ReadonlySet<TemplateAction> = new Set(['comment', 'comment-resolve', 'comment-delete'])

/** `templateId`: the template to show when it is not the route's (beside a chat, area F's canvas viewer). */
export default function PageShell(props: { templateId?: string } = {}) {
  const params = useParams()
  // bound here too: the page also opens beside a chat, outside the Templates screen
  useTemplateCalls()
  // beside a chat the panel names the template by its store id; a template the server read is asked for by its key
  // (Read get takes the key, as the route's address is), else the server answers not-found and the page says deleted
  const besideKey = useTemplateStore((s) => (props.templateId ? s.templates.find((x) => x.id === props.templateId)?.serverKey : undefined))
  const keptKey = useRef<string | undefined>(undefined)
  if (besideKey) keptKey.current = besideKey
  const asked = props.templateId ? (keptKey.current ?? props.templateId) : params.templateId
  const read = useTemplatePage(asked)
  const t = useTemplateStore((s) => (read.kind === 'ready' ? findTemplate(s, read.id) : undefined))
  const rights = read.kind === 'ready' ? read.rights : undefined
  const server = read.kind === 'ready' && read.server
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
  // beside its chat (area F's panel says so, chat/beside.ts): the panel's header is the one header
  const besideChat = useBesideChat()
  const beside = besideChat || !!props.templateId
  // the tab last picked and whether the side was hidden carry over to the next template opened in this visit, as the
  // prototype's MX.templates.sideTab / sideHidden do (a standard UI detail the book leaves to us)
  const [sideTab, setSideTabRaw] = useState<SideTab | null>(() => (sideMemory.hidden ? null : sideMemory.tab))
  const lastTab = useRef<SideTab>(sideMemory.tab)
  // every tab put on is the one the knob brings back, whoever folded the side (the knob or Comments)
  const setSideTabState = useCallback((tab: SideTab | null) => {
    if (tab) {
      sideMemory.tab = tab
      lastTab.current = tab
    }
    setSideTabRaw(tab)
  }, [])
  const [sideW, setSideW] = useState(() => readSideW(beside))
  const [resizing, setResizing] = useState(false)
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
      // a server template: its rights, for what has a server call (W1: archive, restore, delete, clone; LB-1546: publish,
      // restore a version, set a detail; LB-1550: the
      // wording, the name, fields, placeholders, the style); nothing else is offered (legal-template.r.every-control-shows-only-to-who-may).
      // A template only the store holds keeps the stand-in's rule.
      // An older version on show keeps + Comment, replies and the thread ⋯ as on the latest (LB-1548,
      // legal-template-comment.add.r.comments-on-an-older-version); its own words take no Comment (the pane's check).
      can: (action) => (server ? (!older || ON_THE_LATEST.has(action)) && serverMay(action, rights, t.status) : canDo(action, t, viewer, older)),
      // the latest draft for who may see it, the published version for everyone else; an older version on show wins
      // (canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version)
      shown: shownFor(t, viewing, viewer.person),
      serverRead,
      sideTab,
      // one side open at a time (legal-template.r.one-side-open-at-a-time): Comments folds it and brings it back (reviewUi.ts)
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
  }, [t, server, rights, serverRead, viewer, viewingPicked, sideTab, setSideTabState, commentsOpen, lit, selection])

  // ‹ and × go back to the list, as Escape does (pm:request-2026-11-26-templates.md 9.1); beside a chat the panel's own
  // header closes it
  const close = () => navigate('/templates')
  const lit_ = ctx?.lit
  useEffect(() => {
    if (beside) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return
      const el = e.target as HTMLElement | null
      // a menu, an editor, a picker or a dialog closes first; a selected field is unselected first
      if (el?.closest?.('input, textarea, select, [contenteditable="true"], [contenteditable="plaintext-only"]')) return
      if (lit_ || document.querySelector('[role="menu"], [role="dialog"], [role="listbox"], .tpl-pop, .tpl-pub')) return
      navigate('/templates')
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [beside, lit_, navigate])

  /** The card over the main area with a header that has only ‹ and ×: while the page reads, and when it cannot show. */
  const framed = (body: ReactNode) =>
    beside ? (
      body
    ) : (
      <div className="tpl-frame">
        <div className="deck-view" data-kind="template" data-banner="false">
          <header className="deck-top">
            <div className="deck-top-lead">
              <BackButton onClick={close} />
            </div>
            <div className="deck-top-l" />
            <div className="deck-top-actions">
              <CloseButton onClick={close} />
            </div>
          </header>
          <div className="artifact-shell">{body}</div>
        </div>
      </div>
    )

  // a gone template's page says so, with the way back to the list (legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends,
  // legal-template.r.a-deleted-templates-link-says-so)
  // the one ring in the middle of the page while it waits, as every page waits (LB-571)
  if (read.kind === 'loading')
    return framed(
      <div className="pb-loading">
        <RingWords size="md" label="Loading template…" />
      </div>,
    )
  if (read.kind === 'failed')
    return framed(<EmptyState size="page" icon="doc" className="mx-tpl-gone" title="Couldn't load" actions={[{ label: 'Try again', primary: true, onClick: read.retry }]} />)
  // a draft the person may not see shows nothing of it, not even its name (legal-template.r.a-draft-you-may-not-see-says-ask-the-owner)
  if (read.kind === 'no-access')
    return framed(
      <EmptyState
        size="page"
        icon="doc"
        className="mx-tpl-gone"
        title="You don't have access to this template. Ask its owner to share it."
        actions={[{ label: 'Back to Templates', primary: true, onClick: close }]}
      />,
    )
  if (!t || !ctx)
    return framed(<EmptyState size="page" icon="doc" className="mx-tpl-gone" title={DELETED_WORDS} actions={[{ label: 'Back to Templates', primary: true, onClick: close }]} />)

  const page = (
    <div className={`mx-tpl tpl-shell${sideTab ? '' : ' is-side-hidden'}${resizing ? ' is-resizing' : ''}`} style={{ '--tpl-side-w': `${sideW}px` } as CSSProperties}>
      <SidePanel />
      <div className="mx-tpl-main">
        <WordModeBanner />
        {/* a server draft's wording is read from its doc by the editor itself (LB-1550) */}
        <WordingEditor />
        <SuggestionMarks />
      </div>
      <CommentsPane />
      <SideResize width={sideW} setWidth={setSideW} setResizing={setResizing} beside={beside} />
      <SideKnob lastTab={lastTab} />
    </div>
  )

  return (
    <PageContext.Provider value={ctx}>
      {beside ? (
        // beside a chat the panel (area F) is the card, with the one header: its mark, name, full screen and ×, and the
        // page's version picker, Comments and Publish drawn into it (BesideActions); the page draws no header row
        <div className="tpl-beside-page" data-kind="template">
          <BesideName />
          <BesideActions />
          <VersionBand />
          <div className="artifact-shell">{page}</div>
        </div>
      ) : (
        <div className="tpl-frame">
          <div className="deck-view" data-kind="template" data-banner={String(!!ctx.viewing)}>
            <PageHeader onClose={close} />
            <VersionBand />
            <div className="artifact-shell" data-readonly={String(!!ctx.viewing)}>
              {page}
            </div>
          </div>
        </div>
      )}
    </PageContext.Provider>
  )
}

/**
 * The round knob on the side's edge hides and shows the side panel (legal-template.r.the-side-panel). Shown again it
 * opens on the tab it had, also when Comments folded it, and closes Comments through Comments' own toggle, so the
 * tab Comments put away is not left stale (legal-template.r.one-side-open-at-a-time).
 */
function SideKnob({ lastTab }: { lastTab: { current: SideTab } }) {
  const { sideTab, setSideTab, commentsOpen } = usePage()
  const toggleComments = useCommentsToggle()
  const words = sideTab ? 'Hide Side Panel' : 'Show Side Panel'
  const toggle = () => {
    if (sideTab) {
      sideMemory.hidden = true
      return setSideTab(null)
    }
    sideMemory.hidden = false
    if (commentsOpen) toggleComments(false)
    setSideTab(lastTab.current)
  }
  return (
    <button className="tpl-knob" type="button" aria-label={words} title={words} onClick={toggle}>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={sideTab ? 'M9.5 4 5.5 8l4 4' : 'M6.5 4l4 4-4 4'} />
      </svg>
    </button>
  )
}

/** The side panel's widths (legal-template.r.the-side-panel): dragged between these, a double-click resets it. */
/** The side's tab and fold, kept for this visit only (in memory, not across a reload), as the prototype keeps them. */
export const sideMemory: { tab: SideTab; hidden: boolean } = { tab: 'fields', hidden: false }

export const SIDE_W = { min: 220, max: 460, base: 335 }
/** beside a chat the template has less room, so its side panel starts narrower, and keeps its own width */
export const SIDE_W_BESIDE = 260
const baseW = (beside: boolean) => (beside ? SIDE_W_BESIDE : SIDE_W.base)
const sideWKey = (beside: boolean) => (beside ? 'clavia.tpl.sideW.beside' : 'clavia.tpl.sideW')
const readSideW = (beside: boolean) => {
  try {
    const n = Number(localStorage.getItem(sideWKey(beside)))
    return n >= SIDE_W.min && n <= SIDE_W.max ? n : baseW(beside)
  } catch {
    return baseW(beside)
  }
}
const keepSideW = (beside: boolean, w: number) => {
  try {
    localStorage.setItem(sideWKey(beside), String(w))
  } catch {
    /* a private window keeps it for this page only */
  }
}
const clampW = (w: number) => Math.round(Math.max(SIDE_W.min, Math.min(SIDE_W.max, w)))

/** The side's edge: drag it wider or narrower, arrow keys step it, a double-click puts it back. */
function SideResize({ width, setWidth, setResizing, beside }: { width: number; setWidth: (w: number) => void; setResizing: (on: boolean) => void; beside: boolean }) {
  // a drag still going when the page closes (Escape mid-drag) lets go of its window listeners with it
  const stop = useRef<(() => void) | null>(null)
  useEffect(() => () => stop.current?.(), [])
  return (
    <div
      className="pbv-resize mx-tpl-resize"
      role="separator"
      tabIndex={0}
      aria-orientation="vertical"
      aria-label="Resize the side panel"
      aria-valuemin={SIDE_W.min}
      aria-valuemax={SIDE_W.max}
      aria-valuenow={width}
      title="Drag to resize · double-click to reset"
      onDoubleClick={() => (setWidth(baseW(beside)), keepSideW(beside, baseW(beside)))}
      onKeyDown={(e) => {
        const step = e.key === 'ArrowLeft' ? -16 : e.key === 'ArrowRight' ? 16 : 0
        if (!step) return
        e.preventDefault()
        const w = clampW(width + step)
        setWidth(w)
        keepSideW(beside, w)
      }}
      onPointerDown={(e) => {
        if (e.button !== 0) return
        e.preventDefault()
        const x0 = e.clientX
        const w0 = width
        let w = w0
        setResizing(true)
        const move = (ev: PointerEvent) => {
          w = clampW(w0 + ev.clientX - x0)
          setWidth(w)
        }
        const off = () => {
          removeEventListener('pointermove', move)
          removeEventListener('pointerup', up)
          removeEventListener('pointercancel', up)
          stop.current = null
        }
        const up = () => {
          off()
          setResizing(false)
          keepSideW(beside, w)
        }
        stop.current?.()
        stop.current = off
        addEventListener('pointermove', move)
        addEventListener('pointerup', up)
        addEventListener('pointercancel', up)
      }}
    />
  )
}
