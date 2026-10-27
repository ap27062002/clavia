// The canvas column and its chrome (the reference's artifacts.js openArtifact):
// the name, typed into where it is written; the version history; Edit with
// Chat; Publish; full screen and close. Beside a conversation it is a panel the
// split can resize; opened from a list it takes the window, and the name
// carries the menu (Rename, Versions, Delete).
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { useChatStore } from '@/clavia/chat/chatStore'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import { usePlaybookStore } from '@/clavia/data/playbookStore'
import type { Playbook } from '@/clavia/data/playbooks'
import PlaybookView from '@/clavia/playbooks/PlaybookView'
import RequestArtifact, { SubmitButton } from '@/clavia/intake/RequestArtifact'
import { useDraftStore } from '@/clavia/intake/draftStore'

const Ic = ({ d }: { d: string }) => (
  <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
)
// one button, two jobs: arrows out to take the window, arrows in to give it back
const EXPAND_D = '<path d="M14 4.5h5.5V10"/><path d="M10 19.5H4.5V14"/><path d="M19.5 4.5l-7 7"/><path d="M4.5 19.5l7-7"/>'
const CONTRACT_D = '<path d="M19.5 10H14V4.5"/><path d="M4.5 14H10v5.5"/><path d="M14 10l5.5-5.5"/><path d="M10 14l-5.5 5.5"/>'
const CLOSE_D = '<path d="M6 6l12 12M18 6L6 18"/>'
const BUBBLE = '<path d="M6.8 4.8h10.4a3 3 0 0 1 3 3v5.9a3 3 0 0 1-3 3h-5.1L8 20.2v-3.5H6.8a3 3 0 0 1-3-3V7.8a3 3 0 0 1 3-3z"/>'
const PLAY = '<path d="M8 5.6a1 1 0 0 1 1.52-.85l8.1 5.4a1 1 0 0 1 0 1.7l-8.1 5.4A1 1 0 0 1 8 16.4z"/>'
const ORG = '<path d="M3 20h18M5 20V5.2a1.2 1.2 0 0 1 1.2-1.2h7.6A1.2 1.2 0 0 1 15 5.2V20"/><path d="M15 20v-9h3.8A1.2 1.2 0 0 1 20 12.2V20"/><path d="M8 8h4M8 12h4M8 16h4"/>'

/** A playbook drawn as it is in the Playbooks list: a sheet of paper, ruled. */
export const PlaybookMark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="4.6" y="1.9" width="14.8" height="20.2" rx="2.6" fill="#FCFCFB" stroke="#D8D3CC" strokeWidth="1" />
    <path d="M7.8 7.6h8.4M7.8 10.6h8.4M7.8 13.6h8.4" stroke="#DDD8D1" strokeWidth="1" strokeLinecap="round" />
  </svg>
)

function pubInfo(pb: Playbook) {
  const last = (pb.versions?.length ?? 1) - 1
  if (pb.status === 'live' && pb.published === last) return { state: 'live', label: 'Published', title: `v${last + 1} is the version reviews use` }
  if (pb.status === 'live' && pb.published != null)
    return { state: 'stale', label: 'Publish', title: `v${last + 1} has changes — v${pb.published + 1} is the one reviews use` }
  return { state: 'off', label: 'Publish', title: 'Publish this playbook so reviews can use it' }
}

/** The name, renamed where it is written: Enter or clicking away keeps it, Escape puts it back. */
function NameField({ pb, onRename, autoFocus, onDone }: { pb: Playbook; onRename: (v: string) => void; autoFocus?: boolean; onDone?: () => void }) {
  const el = useRef<HTMLSpanElement>(null)
  const was = useRef(pb.name)
  useEffect(() => {
    if (el.current && document.activeElement !== el.current) el.current.textContent = pb.name
  }, [pb.name])
  useEffect(() => {
    if (!autoFocus || !el.current) return
    el.current.focus()
    const r = document.createRange()
    r.selectNodeContents(el.current)
    r.collapse(false)
    getSelection()?.removeAllRanges()
    getSelection()?.addRange(r)
  }, [autoFocus])
  const settle = (keep: boolean) => {
    const next = (el.current?.textContent ?? '').replace(/\s+/g, ' ').trim()
    if (keep && next && next !== pb.name) {
      onRename(next)
      toast('Renamed')
    }
    if (el.current) el.current.textContent = keep && next ? next : was.current
    onDone?.()
  }
  return (
    <span
      ref={el}
      className="deck-title-name"
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      spellCheck={false}
      role="textbox"
      aria-label="Name"
      title="Rename"
      onFocus={(e) => {
        was.current = pb.name
        e.currentTarget.dataset.editing = 'true'
      }}
      onBlur={(e) => {
        delete e.currentTarget.dataset.editing
        settle(true)
      }}
      onKeyDown={(e) => {
        e.stopPropagation()
        if (e.key === 'Enter') {
          e.preventDefault()
          e.currentTarget.blur()
        } else if (e.key === 'Escape') {
          e.currentTarget.textContent = was.current
          e.currentTarget.blur()
        }
      }}
    >
      {pb.name}
    </span>
  )
}

function VersionMenu({ anchor, pb, current, onPick, onClose }: { anchor: HTMLElement; pb: Playbook; current: number; onPick: (i: number) => void; onClose: () => void }) {
  const el = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const m = el.current
    if (!m) return
    const r = anchor.getBoundingClientRect()
    m.style.top = `${Math.min(r.bottom + 6, innerHeight - m.offsetHeight - 12)}px`
    m.style.left = `${Math.max(12, Math.min(r.left, innerWidth - m.offsetWidth - 12))}px`
    m.classList.add('opening')
    const close = () => onClose()
    const t = setTimeout(() => document.addEventListener('click', close))
    return () => {
      clearTimeout(t)
      document.removeEventListener('click', close)
    }
  }, [anchor, onClose])
  const versions = pb.versions ?? []
  return (
    <div className="cv-app menu ver-menu" role="dialog" aria-label="Version history" ref={el} style={{ position: 'fixed' }} onClick={(e) => e.stopPropagation()}>
      <div className="ver-head">Version history</div>
      <div className="ver-list">
        {versions
          .map((v, i) => (
            <button
              key={i}
              className={`ver-row${i === current ? ' is-on' : ''}`}
              type="button"
              onClick={() => {
                onClose()
                onPick(i)
              }}
            >
              <span className="ver-row-tag">v{i + 1}</span>
              <span className="ver-row-main">
                <span className="ver-row-when">{v.when}</span>
                <span className="ver-row-by">{v.by}</span>
              </span>
              {i === versions.length - 1 && <span className="ver-row-flag">Latest</span>}
            </button>
          ))
          .reverse()}
      </div>
    </div>
  )
}

function PublishPop({ anchor, pb, onClose }: { anchor: HTMLElement; pb: Playbook; onClose: () => void }) {
  const publish = usePlaybookStore((s) => s.publish)
  const unpublish = usePlaybookStore((s) => s.unpublish)
  const el = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const m = el.current
    if (!m) return
    const r = anchor.getBoundingClientRect()
    m.style.top = `${r.bottom + 8}px`
    m.style.left = `${Math.max(12, Math.min(r.right - m.offsetWidth, innerWidth - m.offsetWidth - 12))}px`
    m.classList.add('opening')
    const close = () => onClose()
    const t = setTimeout(() => document.addEventListener('click', close))
    return () => {
      clearTimeout(t)
      document.removeEventListener('click', close)
    }
  }, [anchor, onClose])
  const last = (pb.versions?.length ?? 1) - 1
  const v = `v${last + 1}`
  const already = pb.status === 'live' && pb.published === last
  const prev = pb.published != null && pb.published !== last ? `v${pb.published + 1}` : null
  return (
    <div className="cv-app menu pb-pub" role="dialog" aria-label="Publish" ref={el} style={{ position: 'fixed' }} onClick={(e) => e.stopPropagation()}>
      <div className="pb-pub-t">{already ? `${v} is published` : `Publish ${v}`}</div>
      <p className="pb-pub-p">
        {already
          ? 'Every new review checks contracts against this version. Change it here and publish again when it is ready.'
          : prev
            ? `Reviews use ${prev} today. ${v} replaces it for every new review; ${prev} stays in the history.`
            : `Reviews start checking contracts against ${v} as soon as it is published. Earlier versions stay in the history.`}
      </p>
      <div className="pb-pub-acts">
        {already ? (
          <button
            className="btn btn-quiet"
            type="button"
            onClick={() => {
              onClose()
              unpublish(pb.id)
              toast('Unpublished. Reviews no longer use this playbook.')
            }}
          >
            Unpublish
          </button>
        ) : (
          <>
            <button className="btn btn-quiet" type="button" onClick={onClose}>
              Cancel
            </button>
            <button
              className="btn btn--primary"
              type="button"
              onClick={() => {
                onClose()
                publish(pb.id)
                toast(`${v} is published.`)
              }}
            >
              Publish {v}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function PlaybookArtifact({ pb }: { pb: Playbook }) {
  const open = useArtifactStore((s) => s.open)!
  const expanded = useArtifactStore((s) => s.expanded)
  const { close, setExpanded, setVersion, openPlaybook } = useArtifactStore.getState()
  const edit = usePlaybookStore((s) => s.edit)
  const restore = usePlaybookStore((s) => s.restore)
  const remove = usePlaybookStore((s) => s.remove)
  const playbookThread = useChatStore((s) => s.playbookThread)
  const navigate = useNavigate()
  const [pop, setPop] = useState<{ kind: 'ver' | 'pub' | 'title'; anchor: HTMLElement } | null>(null)
  const [renaming, setRenaming] = useState(false)
  const closePop = useCallback(() => setPop(null), [])

  const versions = pb.versions ?? []
  const current = open.vi ?? versions.length - 1
  const latest = current === versions.length - 1
  const full = open.fromList && expanded
  const pub = pubInfo(pb)
  const rename = (v: string) => edit(pb.id, (p) => void (p.name = v))

  const doClose = () => {
    close()
    if (open.fromList) navigate('/playbooks')
  }
  // the conversation it is edited in, with the playbook docked beside it
  const editWithChat = () => {
    const id = playbookThread(pb.id)
    if (!id) return
    const route = `/chat/${id}`
    navigate(route)
    openPlaybook(pb.id, { route })
  }
  const toggleFull = () => {
    if (!expanded) return setExpanded(true)
    if (open.fromList) return editWithChat()
    setExpanded(false)
  }

  // Escape leaves full screen, then closes — never while typing
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.('textarea, input, [contenteditable]')) return
      if (e.key !== 'Escape' || document.querySelector('.menu')) return
      if (expanded && !open.fromList) setExpanded(false)
      else doClose()
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  })

  const titleMenu: MenuEntry[] = [
    { label: 'Rename', icon: 'rename', run: () => setRenaming(true) },
    { label: 'Version history', icon: 'files', run: () => setTimeout(() => setPop({ kind: 'ver', anchor: document.querySelector('.deck-title-btn') as HTMLElement })) },
    { rule: true },
    {
      label: 'Delete',
      icon: 'trash',
      danger: true,
      run: () => {
        const was = structuredClone(pb)
        doClose()
        remove(pb.id)
        toast(`Deleted “${pb.name}”`, { action: { label: 'Undo', onClick: () => usePlaybookStore.getState().add(was) } })
      },
    },
  ]

  return (
    <div className="deck-view" data-kind="playbook" data-banner={String(!latest)}>
      <header className="deck-top">
        <div className="deck-top-lead">
          {open.fromList ? (
            <button className="pbv-back" type="button" aria-label="Back to Playbooks" title="Back to Playbooks" onClick={doClose}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 3.5 5.5 8l4.5 4.5" />
              </svg>
            </button>
          ) : (
            <span className="pbv-kind" aria-hidden="true">
              <PlaybookMark />
            </span>
          )}
        </div>
        <div className="deck-top-l">
          <div className="deck-title">
            {full && !renaming ? (
              <button
                className="deck-title-btn"
                type="button"
                aria-haspopup="menu"
                onClick={(e) => {
                  e.stopPropagation()
                  setPop({ kind: 'title', anchor: e.currentTarget })
                }}
              >
                <span className="deck-title-name">{pb.name}</span>
                <span className="caret" aria-hidden="true" />
              </button>
            ) : (
              <NameField pb={pb} onRename={rename} autoFocus={renaming} onDone={() => setRenaming(false)} />
            )}
          </div>
          {full && (
            <button className="xp-btn xp-edit" type="button" title="Open the conversation and change this" onClick={editWithChat}>
              <span className="xp-lock" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: BUBBLE }} />
              </span>
              Edit with Chat
            </button>
          )}
        </div>
        <div className="deck-top-actions">
          {!full && (
            <button
              className="ver-btn"
              type="button"
              aria-haspopup="dialog"
              aria-label="Version history"
              onClick={(e) => {
                e.stopPropagation()
                setPop({ kind: 'ver', anchor: e.currentTarget })
              }}
            >
              <span className="ver-tag">v{current + 1}</span>
              <span className="caret" aria-hidden="true" />
            </button>
          )}
          <button
            className="xp-btn xp-publish"
            type="button"
            data-scope={pub.state === 'off' ? 'off' : 'org'}
            data-state={pub.state}
            title={pub.title}
            onClick={(e) => {
              e.stopPropagation()
              setPop(pop?.kind === 'pub' ? null : { kind: 'pub', anchor: e.currentTarget })
            }}
          >
            <span className="xp-lock" aria-hidden="true">
              {pub.state === 'off' ? (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" dangerouslySetInnerHTML={{ __html: PLAY }} />
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: ORG }} />
              )}
            </span>
            {pub.label}
          </button>
          {!full && (
            <button className="icon-btn icon-btn-canvas" type="button" aria-label={expanded ? 'Exit full screen' : 'Full screen'} title={expanded ? 'Exit full screen' : 'Full screen'} onClick={toggleFull}>
              <Ic d={expanded ? CONTRACT_D : EXPAND_D} />
            </button>
          )}
          <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" title="Close" onClick={doClose}>
            <Ic d={CLOSE_D} />
          </button>
        </div>
      </header>

      {/* viewing an older version is read-only, and says so */}
      {!latest && (
        <div className="ver-banner">
          <span className="ver-banner-t">
            Viewing <b>v{current + 1}</b> · {versions[current]?.when} · {versions[current]?.by}
          </span>
          <div className="ver-banner-a">
            <button className="btn btn-quiet" type="button" onClick={() => setVersion(null)}>
              Back to latest
            </button>
            <button
              className="btn btn--primary"
              type="button"
              onClick={() => {
                restore(pb.id, current)
                setVersion(null)
                toast(`Restored v${current + 1} as v${versions.length + 1}.`)
              }}
            >
              Restore this version
            </button>
          </div>
        </div>
      )}

      <div className="artifact-shell" data-readonly={String(!latest)}>
        <PlaybookView key={`${pb.id}:${current}`} pb={pb} vi={latest ? null : current} />
      </div>

      {pop?.kind === 'ver' && <VersionMenu anchor={pop.anchor} pb={pb} current={current} onPick={(i) => setVersion(i === versions.length - 1 ? null : i)} onClose={closePop} />}
      {pop?.kind === 'pub' && <PublishPop anchor={pop.anchor} pb={pb} onClose={closePop} />}
      {pop?.kind === 'title' && <PopMenu anchor={pop.anchor} items={titleMenu} onClose={closePop} />}
    </div>
  )
}

/** The panel in the main grid, and the split before it that resizes it. */
export default function ArtifactPanel() {
  const open = useArtifactStore((s) => s.open)
  const close = useArtifactStore((s) => s.close)
  const setWidth = useArtifactStore((s) => s.setWidth)
  const pb = usePlaybookStore((s) => (open?.kind === 'playbook' ? s.playbooks.find((p) => p.id === open.id) : undefined))
  const { pathname } = useLocation()

  // moving to another page closes it, as the reference's go() does
  // only a change of page counts: opening for a route the router has not reached yet is not one
  useEffect(() => {
    const o = useArtifactStore.getState().open
    if (o && pathname !== o.route) close()
  }, [pathname, close])

  const drag = (e: React.PointerEvent<HTMLDivElement>) => {
    const main = e.currentTarget.closest<HTMLElement>('.main')
    if (!main || e.button !== 0) return
    e.preventDefault()
    main.dataset.dragging = 'true'
    const right = main.getBoundingClientRect().right
    const move = (ev: PointerEvent) => {
      const w = Math.max(380, Math.min(right - ev.clientX, main.clientWidth - 360))
      main.style.setProperty('--artifact-w', `${w}px`)
    }
    const up = (ev: PointerEvent) => {
      delete main.dataset.dragging
      setWidth(Math.max(380, Math.min(right - ev.clientX, main.clientWidth - 360)))
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', up)
    }
    addEventListener('pointermove', move)
    addEventListener('pointerup', up)
  }

  return (
    <>
      <div className="split" role="separator" aria-orientation="vertical" aria-label="Resize artifact panel" tabIndex={0} onPointerDown={drag} />
      <aside className="artifact-panel" aria-label="Artifact">
        {open?.kind === 'playbook' && pb && <PlaybookArtifact key={pb.id} pb={pb} />}
        {open?.kind === 'playbook' && !pb && <div className="pbv-gone">This playbook has been deleted.</div>}
        {open?.kind === 'request' && <RequestPanel draftId={open.id} />}
      </aside>
    </>
  )
}

/** A request being put together in chat: its name, Submit, full screen and close. */
function RequestPanel({ draftId }: { draftId: string }) {
  const expanded = useArtifactStore((s) => s.expanded)
  const { close, setExpanded } = useArtifactStore.getState()
  const title = useDraftStore((s) => s.drafts[draftId]?.d.title) ?? 'New request'
  return (
    <div className="deck-view" data-kind="request" data-banner="false">
      <header className="deck-top">
        <div className="deck-top-l">
          <div className="deck-title">
            <span className="deck-title-name">{title}</span>
          </div>
        </div>
        <div className="deck-top-actions">
          <SubmitButton draftId={draftId} threadId={`rq-ses-${draftId}`} />
          <button className="icon-btn icon-btn-canvas" type="button" aria-label={expanded ? 'Exit full screen' : 'Full screen'} title={expanded ? 'Exit full screen' : 'Full screen'} onClick={() => setExpanded(!expanded)}>
            <Ic d={expanded ? CONTRACT_D : EXPAND_D} />
          </button>
          <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" title="Close" onClick={close}>
            <Ic d={CLOSE_D} />
          </button>
        </div>
      </header>
      <div className="artifact-shell" data-readonly="false">
        <RequestArtifact draftId={draftId} />
      </div>
    </div>
  )
}
