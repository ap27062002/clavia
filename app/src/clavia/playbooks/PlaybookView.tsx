// The playbook page (the reference's playbook-view.js pbRender): an index of
// clauses down the left — numbered sections that fold, rename in place and
// take clauses dragged between them — and one sheet with every clause laid out
// as its positions, as the reference app has them: Starting Position, Not acceptable,
// then Fallback, or Fallback 1, Fallback 2 … when there are two or more (positionCards, LB-494).
// Every text is typed into where it is read; an older version, or an archived
// playbook (`readOnly`), reads only.
import { Fragment, useCallback, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import { MAX_FALLBACKS } from '@/data'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { WaysMenu } from '@/clavia/shared/Menus'
import type { Clause, Playbook } from '@/clavia/data/playbooks'
import { NavIcon } from '@/clavia/icons'
import EmptyState from '@/clavia/shared/EmptyState'
import { clausesOf, groupsOf, orderKey, placeClause, placeSection, type ClauseStop, type Group } from '@/clavia/playbooks/playbookOrder'
import { clauseDeleteQuestion, isNarrowPlaybook, isReadOnlyDraftView, positionCards, sectionNameToKeep, titleToKeep, titleWasAfter } from '@/clavia/playbooks/playbookModel'
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import { findCount, useFindMarks } from '@/clavia/playbooks/findMarks'

/* ── marks and glyphs, from the reference ── */
/* PBV_ADD_SECTION (playbook-view.js) */
const ADD_SECTION_IC = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 4h11" />
    <rect x="2.5" y="7" width="11" height="2.6" rx="1" />
    <rect x="2.5" y="11.4" width="11" height="2.6" rx="1" />
  </svg>
)

const TRI = 'M8 11.6c-.25 0-.5-.13-.63-.36L4.6 6.5c-.28-.5.08-1.1.64-1.1h5.52c.56 0 .92.6.64 1.1l-2.77 4.74c-.13.23-.38.36-.63.36z'
type PosKind = 'preferred' | 'walkaway' | 'fallback'
function Mark({ k }: { k: PosKind }) {
  return (
    <span className="pbv-mark" data-k={k}>
      {k === 'preferred' ? (
        <svg viewBox="0 0 16 16">
          <circle cx="8" cy="8" r="6.8" fill="#DDF2E3" />
          <circle cx="8" cy="8" r="3.5" fill="#1A8A3F" />
        </svg>
      ) : k === 'walkaway' ? (
        <svg viewBox="0 0 16 16">
          <circle cx="8" cy="8" r="6.8" fill="#FBE1DD" />
          <path d={TRI} transform="matrix(1 0 0 -1 0 16.3)" fill="#D2332B" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16">
          <circle cx="8" cy="8" r="6.8" fill="#FDEBCF" />
          <path d={TRI} fill="#F08A12" />
        </svg>
      )}
    </span>
  )
}
const S = (props: { vb?: string; w?: number; d: string; fill?: boolean }) => (
  <svg
    viewBox={props.vb ?? '0 0 16 16'}
    fill={props.fill ? 'currentColor' : 'none'}
    stroke={props.fill ? 'none' : 'currentColor'}
    strokeWidth={props.w ?? 1.3}
    strokeLinecap="round"
    strokeLinejoin="round"
    dangerouslySetInnerHTML={{ __html: props.d }}
  />
)
const G = {
  panel: <S d='<rect x="2" y="2.5" width="12" height="11" rx="2"/><path d="M6.2 2.5v11"/>' />,
  addClause: <S w={1.25} d='<rect x="2.5" y="3" width="11" height="10" rx="2"/><path d="M5.3 6.4h5.4M5.3 9.4h3.2"/>' />,
  addSection: <S w={1.25} d='<path d="M2.5 4h11"/><rect x="2.5" y="7" width="11" height="2.6" rx="1"/><rect x="2.5" y="11.4" width="11" height="2.6" rx="1"/>' />,
  collapseAll: <S d='<path d="M5 2.6 8 5.4l3-2.8M5 13.4 8 10.6l3 2.8"/>' />,
  expandAll: <S d='<path d="M5 5.6 8 2.8l3 2.8M5 10.4 8 13.2l3-2.8"/>' />,
  grip: (
    <svg viewBox="0 0 12 14" fill="currentColor">
      {[3, 7, 11].flatMap((y) => [<circle key={`a${y}`} cx="3.5" cy={y} r="1.15" />, <circle key={`b${y}`} cx="8.5" cy={y} r="1.15" />])}
    </svg>
  ),
  pencil: <S d='<path d="M10.6 2.9l2.5 2.5L6 12.5 3 13l.5-3z"/>' />,
  trash: <S vb="0 0 24 24" w={1.6} d='<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>' />,
  x: <S w={1.5} d='<path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/>' />,
  chev: <S w={1.4} d='<path d="M6 3.5 10.5 8 6 12.5"/>' />,
  search: <S vb="0 0 24 24" w={1.7} d='<circle cx="11" cy="11" r="7"/><path d="m21 21-5.2-5.2"/>' />,
}

/** A field typed into where it is read; the textarea grows to fit (field-sizing in clavia.css). */
function Field({
  tag,
  value,
  onChange,
  className,
  placeholder,
  ariaLabel,
  focusOnMount,
}: {
  tag: 'input' | 'textarea'
  value: string
  onChange: (v: string) => void
  className: string
  placeholder: string
  ariaLabel?: string
  focusOnMount?: boolean
}) {
  const ref = useRef<HTMLInputElement & HTMLTextAreaElement>(null)
  useEffect(() => {
    if (focusOnMount) setTimeout(() => ref.current?.focus({ preventScroll: true }), 300)
  }, [focusOnMount])
  const props = {
    ref,
    className,
    placeholder,
    'aria-label': ariaLabel,
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
  }
  return tag === 'input' ? <input {...props} /> : <textarea rows={1} {...props} />
}

/** A section's stable React key. A section is only the name its clauses share, so a key by
 *  name would remount the heading on every keystroke of a rename and lose the cursor; its
 *  first clause outlives the rename. */
const secKey = (g: { name: string; clauses: Clause[] }) => g.clauses[0]?.id ?? g.name

/**
 * The playbook's title on the sheet, renamed as it is typed and saved shortly after typing stops.
 * The name carried has no spaces at its ends, and an emptied title carries the name it had when
 * the field was entered, so nothing is written (obj-lb-playbook.rename.r.a-blank-name); the
 * field shows that name again on leaving. A rename made elsewhere while the field is in use (the
 * agent, another tab) becomes that name, so emptying the field never writes back an older one.
 */
function SheetTitle({ name, rename }: { name: string; rename: (to: string) => void }) {
  const [text, setText] = useState(name)
  const focused = useRef(false)
  const was = useRef(name)
  // the names this field carried since it was entered, to tell them from a rename made elsewhere
  const sent = useRef(new Set<string>())
  useEffect(() => {
    if (!focused.current) {
      setText(name)
      return
    }
    const next = titleWasAfter(was.current, name, sent.current)
    // a rename from elsewhere before anything was typed: the field shows it too
    if (next !== was.current && sent.current.size === 0) setText(name)
    was.current = next
  }, [name])
  return (
    <input
      className="pbv-title"
      value={text}
      placeholder="Untitled playbook"
      onFocus={() => {
        focused.current = true
        was.current = name
        sent.current = new Set()
      }}
      onChange={(e) => {
        setText(e.target.value)
        const keep = titleToKeep(e.target.value, was.current)
        if (keep !== name) {
          sent.current.add(keep)
          rename(keep)
        }
      }}
      onBlur={() => {
        focused.current = false
        setText(name)
      }}
    />
  )
}

/**
 * A section name renamed as it is typed, like every other field on the sheet: each keystroke
 * renames the section's clauses and the editor saves them shortly after typing stops. A name
 * that cannot stand (empty, or another section's) puts the clauses straight back on the name the
 * field had when it was entered, so no save writes part of it, and the field shows that name on
 * leaving; Escape puts it back too.
 */
function SectionName({
  name,
  sections,
  rename,
  className,
  placeholder,
  autoFocus,
  onDone,
}: {
  name: string
  /** every section name of the playbook, this one's too */
  sections: readonly string[]
  /** false when the name was refused; `quiet` while typing, so a half-typed clash says nothing */
  rename: (from: string, to: string, quiet?: boolean) => boolean
  className: string
  placeholder?: string
  autoFocus?: boolean
  onDone?: () => void
}) {
  const [text, setText] = useState(name)
  const focused = useRef(false)
  const was = useRef(name)
  useEffect(() => {
    if (!focused.current) setText(name)
  }, [name])
  return (
    <input
      className={className}
      value={text}
      placeholder={placeholder}
      aria-label="Section name"
      autoFocus={autoFocus}
      onFocus={(e) => {
        focused.current = true
        was.current = name
        if (autoFocus) e.currentTarget.select()
      }}
      onChange={(e) => {
        setText(e.target.value)
        const keep = sectionNameToKeep(e.target.value, was.current, name, sections).name
        if (keep !== name) rename(name, keep, true)
      }}
      onKeyDown={(e) => {
        e.stopPropagation()
        if (e.key === 'Enter') e.currentTarget.blur()
        if (e.key === 'Escape') {
          if (name !== was.current) rename(name, was.current, true)
          setText(was.current)
          focused.current = false
          e.currentTarget.blur()
        }
      }}
      onBlur={() => {
        if (focused.current) {
          const keep = sectionNameToKeep(text, was.current, name, sections)
          // a taken name says so: the refused rename is what says it
          if (keep.taken) rename(name, text)
          if (keep.name !== name) rename(name, keep.name, true)
        }
        focused.current = false
        setText(name)
        onDone?.()
      }}
    />
  )
}

/**
 * The playbook sheet. It owns no data: `change` hands it a draft to mutate and
 * the editor hook writes the clauses that changed back to
 * OBJ_lb_playbook_clause, and `newClause` keys a new clause for this playbook
 * the way the object forms a clause key.
 */
export default function PlaybookView({
  pb,
  vi,
  change,
  newClause,
  readOnly = false,
}: {
  pb: Playbook
  vi: number | null
  change: (fn: (p: Playbook) => void) => void
  newClause: (section: string) => Clause
  /** the playbook as it is now, but nothing typed into: an archived playbook (PB-10) */
  readOnly?: boolean
}) {
  const editable = vi == null && !readOnly
  const src = vi == null ? pb : (pb.versions?.[vi]?.snap ?? { name: pb.name, description: '', clauses: [] })
  // `vi === null` and still not editable is the draft itself, shown read-only to someone who
  // may see it but not edit it (a chat-shared Commenter, or a Legal Admin who is not an editor,
  // obj-lb-playbook.r.an-admin-reads-drafts-too) — never a stored, numbered version. An empty
  // one never went through Publish, so it never said "published before any clause was written"
  // (LB-913 round 3, found on QA: that line showed on a draft that had never been published at all).
  const viewingReadOnlyDraft = isReadOnlyDraftView(vi, readOnly)
  // the clause list, on the left beside the sheet at any width, open unless the person hid it
  const idxHidden = useArtifactStore((s) => s.idxHidden)
  const setIdxHidden = useArtifactStore((s) => s.setIdxHidden)
  /* a narrow playbook (comments open, or docked beside the chat) keeps the list beside the
     sheet, slimmer (LB-290; it used to step aside and open over the sheet, PB-04, PB-05) */
  const rootRef = useRef<HTMLDivElement>(null)
  const [narrow, setNarrow] = useState(false)
  useLayoutEffect(() => {
    const el = rootRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    setNarrow(isNarrowPlaybook(el.getBoundingClientRect().width))
    const ro = new ResizeObserver(([entry]) => entry && setNarrow(isNarrowPlaybook(entry.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const flash = useArtifactStore((s) => s.flash)
  const setFlash = useArtifactStore((s) => s.setFlash)

  const groups = useMemo(() => groupsOf(src.clauses), [src.clauses])
  const sectionNames = useMemo(() => groups.map((g) => g.name), [groups])
  const onClause = (id: string, fn: (c: Clause) => void) =>
    change((p) => {
      const c = p.clauses.find((x) => x.id === id)
      if (c) fn(c)
    })

  /* ── what is folded, found and current ── */
  const [idxFolded, setIdxFolded] = useState<Set<string>>(new Set())
  const [secFolded, setSecFolded] = useState<Set<string>>(new Set())
  const [clFolded, setClFolded] = useState<Set<string>>(new Set())
  const [query, setQuery] = useState('')
  const [findOpen, setFindOpen] = useState(false)
  const [cur, setCur] = useState<{ id: string | null; sec: string | null }>({ id: null, sec: src.clauses[0]?.section ?? null })
  const [ctx, setCtx] = useState<{ n: string; name: string } | null>(null)
  const [stuck, setStuck] = useState(false)
  const [renamingSec, setRenamingSec] = useState<string | null>(null)
  const [fresh, setFresh] = useState<{ id: string; how: string } | null>(null)
  const [focusId, setFocusId] = useState<string | null>(null)
  const [focusFb, setFocusFb] = useState<string | null>(null)
  const [addMenu, setAddMenu] = useState<HTMLElement | null>(null)
  const [confirmSec, setConfirmSec] = useState<string | null>(null)
  const [confirmCl, setConfirmCl] = useState<Clause | null>(null)
  const held = useRef(false)

  const scroll = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const qIn = useRef<HTMLInputElement>(null)
  const idxRef = useRef<HTMLElement>(null)

  /* a search looks at what you can read: a section's name, a clause's title, every position.
     The box itself (`q`) stays instant; filtering every clause, unfolding the sheet and painting
     the marks are the slow part on a long playbook, so they run against `dq`, which React may
     keep one render behind `q` rather than block the keystroke on them (LB-835). What a search
     finds and shows once it settles is the same either way. */
  const q = query.trim().toLowerCase()
  const dq = useDeferredValue(q)
  const has = (t: string) => (t || '').toLowerCase().includes(dq)
  const hit = (g: Group, c: Clause) => !dq || has(g.name) || has(c.topic) || has(c.preferred) || has(c.walkaway) || c.fallbacks.some((f) => has(f.text))
  const shown = groups.reduce((n, g) => n + g.clauses.filter((c) => hit(g, c)).length, 0)

  const scrollToEl = (el: Element | null | undefined) => {
    const sc = scroll.current
    if (!el || !sc) return
    sc.scrollTo({ top: el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 60, behavior: 'smooth' })
  }
  const clauseNode = (id: string) => scroll.current?.querySelector(`.pbv-cl[data-id="${CSS.escape(id)}"]`)
  const secNode = (name: string) => [...(scroll.current?.querySelectorAll<HTMLElement>('.pbv-sec') ?? [])].find((x) => x.dataset.sec === name)

  const jump = (id: string) => {
    const c = src.clauses.find((x) => x.id === id)
    if (!c) return
    held.current = true
    setCur({ id, sec: c.section })
    setIdxFolded((s) => (s.has(c.section) ? new Set([...s].filter((x) => x !== c.section)) : s))
    setSecFolded((s) => (s.has(c.section) ? new Set([...s].filter((x) => x !== c.section)) : s))
    setClFolded((s) => (s.has(id) ? new Set([...s].filter((x) => x !== id)) : s))
    requestAnimationFrame(() => {
      const el = clauseNode(id)
      scrollToEl(el)
      el?.classList.remove('is-pinged')
      void (el as HTMLElement | undefined)?.offsetWidth
      el?.classList.add('is-pinged')
    })
  }
  const goSec = (name: string) => {
    held.current = true
    setCur((c) => ({ ...c, sec: name }))
    setIdxFolded((s) => new Set([...s].filter((x) => x !== name)))
    requestAnimationFrame(() => scrollToEl(secNode(name)))
  }

  /* the index follows the reading: the clause at the top of the sheet is lit,
     and once a section's heading has scrolled away its name rides in the bar */
  const spy = useCallback(() => {
    const sc = scroll.current
    const b = bar.current
    if (!sc || !b) return
    setStuck(sc.scrollTop > 24)
    const edge = b.getBoundingClientRect().bottom + 30
    let at: HTMLElement | null = null
    for (const sec of sc.querySelectorAll<HTMLElement>('.pbv-sec')) {
      const head = sec.querySelector('.pbv-sec-head')!
      if (head.getBoundingClientRect().bottom > edge) break
      at = sec.getBoundingClientRect().bottom > edge + 8 ? sec : null
    }
    setCtx(at ? { n: at.querySelector('.pbv-sec-n')?.textContent ?? '', name: at.dataset.sec ?? '' } : null)
    if (held.current) return
    const top = sc.getBoundingClientRect().top + 120
    let el: HTMLElement | null = null
    for (const x of sc.querySelectorAll<HTMLElement>('.pbv-cl')) {
      if (!el || x.getBoundingClientRect().top <= top) el = x
    }
    setCur({ id: el?.dataset.id ?? null, sec: el?.closest<HTMLElement>('.pbv-sec')?.dataset.sec ?? null })
  }, [])
  useEffect(() => {
    const sc = scroll.current
    if (!sc) return
    const release = () => {
      if (held.current) {
        held.current = false
        spy()
      }
    }
    sc.addEventListener('scroll', spy, { passive: true })
    for (const t of ['wheel', 'touchmove', 'pointerdown']) sc.addEventListener(t, release, { passive: true })
    requestAnimationFrame(spy)
    return () => {
      sc.removeEventListener('scroll', spy)
      for (const t of ['wheel', 'touchmove', 'pointerdown']) sc.removeEventListener(t, release)
    }
  }, [spy])

  /* a change made from the chat is shown where it happened */
  useLayoutEffect(() => {
    if (!flash) return
    const el = clauseNode(flash)
    if (el && scroll.current) {
      scroll.current.scrollTop = el.getBoundingClientRect().top - scroll.current.getBoundingClientRect().top + scroll.current.scrollTop - 68
      setFresh({ id: flash, how: 'is-changed' })
    }
    setFlash(null)
  }, [flash, setFlash])

  /* `/` anywhere on the sheet (but not while typing) starts a search */
  useEffect(() => {
    const slash = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return
      if ((e.target as HTMLElement).closest?.('input, textarea, [contenteditable]')) return
      if (!scroll.current?.offsetParent) return
      e.preventDefault()
      setFindOpen(true)
      qIn.current?.focus()
    }
    addEventListener('keydown', slash)
    return () => removeEventListener('keydown', slash)
  }, [])

  /* ── adding and removing ── */
  const addClause = (secName: string | null) => {
    const names = groups.map((g) => g.name)
    const section = secName && names.includes(secName) ? secName : (names[names.length - 1] ?? 'General')
    const c = newClause(section)
    change((p) => {
      let last = -1
      p.clauses.forEach((x, i) => {
        if (x.section === section) last = i
      })
      if (last < 0) p.clauses.push(c)
      else p.clauses.splice(last + 1, 0, c)
    })
    setSecFolded((s) => new Set([...s].filter((x) => x !== section)))
    landOn(c.id)
  }
  const addClauseAfter = (after: Clause) => {
    const c = newClause(after.section)
    change((p) => p.clauses.splice(p.clauses.findIndex((x) => x.id === after.id) + 1, 0, c))
    landOn(c.id)
  }
  const addSection = () => {
    const names = new Set(groups.map((g) => g.name))
    let name = 'New section'
    let n = 2
    while (names.has(name)) name = `New section ${n++}`
    const c = newClause(name)
    change((p) => void p.clauses.push(c))
    setFresh({ id: c.id, how: 'is-new' })
    requestAnimationFrame(() => {
      const sec = secNode(name)
      sec?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      setTimeout(() => {
        const t = sec?.querySelector<HTMLInputElement>('.pbv-sec-t')
        t?.focus({ preventScroll: true })
        t?.select()
      }, 300)
    })
  }
  const landOn = (id: string) => {
    setFresh({ id, how: 'is-new' })
    setFocusId(id)
    requestAnimationFrame(() => clauseNode(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
  }
  const deleteClause = (c: Clause) => {
    const before = structuredClone(pb.clauses)
    change((p) => void (p.clauses = p.clauses.filter((x) => x.id !== c.id)))
    toast(`Deleted “${c.topic || 'Untitled clause'}”`, { action: { label: 'Undo', onClick: () => change((p) => void (p.clauses = before)) } })
  }
  const deleteSection = (name: string) => {
    const before = structuredClone(pb.clauses)
    const n = pb.clauses.filter((c) => c.section === name).length
    change((p) => void (p.clauses = p.clauses.filter((c) => c.section !== name)))
    toast(`Deleted “${name}” and its ${n === 1 ? 'clause' : `${n} clauses`}`, {
      action: { label: 'Undo', onClick: () => change((p) => void (p.clauses = before)) },
    })
  }
  /* a section's name lives on its clauses, so renaming it renames them all */
  const renameSection = (from: string, to: string, quiet = false) => {
    const next = to.trim()
    if (!next || next === from) return !!next
    if (groups.some((g) => g.name === next)) {
      if (!quiet) toast('A section with that name already exists.')
      return false
    }
    change((p) => p.clauses.forEach((c) => c.section === from && (c.section = next)))
    const swap = (s: Set<string>) => (s.has(from) ? new Set([...s].filter((x) => x !== from).concat(next)) : s)
    setIdxFolded(swap)
    setSecFolded(swap)
    return true
  }

  const allClFolded = src.clauses.length > 0 && src.clauses.every((c) => clFolded.has(c.id))
  const allIdxFolded = groups.length > 0 && groups.every((g) => idxFolded.has(g.name))
  const toggle = (set: React.Dispatch<React.SetStateAction<Set<string>>>, key: string) =>
    set((s) => {
      const n = new Set(s)
      if (!n.delete(key)) n.add(key)
      return n
    })

  /* ── an order put down is saved like every other edit ──
     The clauses are written in their new order; `section_order` and
     `clause_order` are numbered from it on save, so a section moved is only its
     clauses moved (LB-188). */
  const [movedSec, setMovedSec] = useState<string | null>(null)
  const flashSec = (name: string) => {
    setMovedSec(name)
    setTimeout(() => setMovedSec((s) => (s === name ? null : s)), 2600)
  }
  /** Writes the order when it differs from the playbook's; true when it did. */
  const commitOrder = (order: Group[]) => {
    const next = clausesOf(order)
    if (next.length !== pb.clauses.length || orderKey(next) === orderKey(pb.clauses)) return false
    change((p) => {
      const byId = new Map(p.clauses.map((x) => [x.id, x]))
      p.clauses = next.map((x) => ({ ...byId.get(x.id)!, section: x.section }))
    })
    return true
  }

  /* ── carrying a clause, or a whole section, to a new place in the index ──
     Pointer-driven, so the row follows the hand, the list opens a slot for it
     as it goes and the numbers count themselves again before it is put down.
     A section is carried by its heading, and while it is, every section folds
     to its heading: the list becomes just the things being put in order. */
  const [drag, setDrag] = useState<{ id: string; sec: string | null; order: Group[]; x: number; y: number; dx: number; dy: number; w: number; label: ReactNode } | null>(null)
  const dragRef = useRef(drag)
  dragRef.current = drag
  const startDrag = (e: React.PointerEvent, what: { clause: Clause } | { sec: string }, label: ReactNode) => {
    if (!editable || e.button !== 0 || q || sdragRef.current) return
    // a section's heading also holds its rename and fold buttons, and the rename box
    if ('sec' in what && (renamingSec || (e.target as HTMLElement).closest('.pbv-idx-ren, .pbv-idx-fold, input'))) return
    const row = e.currentTarget as HTMLElement
    const x0 = e.clientX
    const y0 = e.clientY
    const sec = 'sec' in what ? what.sec : null
    const carried = 'clause' in what ? what.clause : null
    let started = false
    const move = (ev: PointerEvent) => {
      if (!started) {
        if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 5) return
        started = true
        const r = row.getBoundingClientRect()
        setDrag({ id: carried?.id ?? '', sec, order: groupsOf(pb.clauses), x: ev.clientX, y: ev.clientY, dx: x0 - r.left, dy: y0 - r.top, w: r.width, label })
      }
      ev.preventDefault()
      const d = dragRef.current
      if (!d) return
      if (d.sec != null) {
        // a whole section goes before the first heading the pointer is above
        const heads = [...(idxRef.current?.querySelectorAll<HTMLElement>('.pbv-idx-group:not(.is-slot) > .pbv-idx-sec') ?? [])]
        const next = heads.find((el) => {
          const r = el.getBoundingClientRect()
          return ev.clientY < r.top + r.height / 2
        })
        setDrag({ ...d, order: placeSection(d.order, d.sec, next?.dataset.sec ?? null), x: ev.clientX, y: ev.clientY })
        return
      }
      // what the pointer is over decides where the slot goes
      const stops = [...(idxRef.current?.querySelectorAll<HTMLElement>('.pbv-idx-it:not(.is-slot), .pbv-idx-sec') ?? [])].filter((el) => el.offsetParent)
      const next = stops.find((el) => {
        const r = el.getBoundingClientRect()
        return ev.clientY < r.top + r.height / 2
      })
      // above a heading is the end of the section before it; past the last row, the end of the last section
      const stop: ClauseStop = !next ? null : next.classList.contains('pbv-idx-it') ? { clause: next.dataset.id! } : { sec: next.dataset.sec! }
      setDrag({ ...d, order: placeClause(d.order, d.id, stop, carried!), x: ev.clientX, y: ev.clientY })
    }
    const up = (cancel: boolean) => {
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', onUp)
      removeEventListener('keydown', key, true)
      const d = dragRef.current
      if (!started || !d) return
      // the release would otherwise read as a click, and jump
      const eat = (ev: Event) => {
        ev.stopPropagation()
        ev.preventDefault()
      }
      idxRef.current?.addEventListener('click', eat, { capture: true })
      setTimeout(() => idxRef.current?.removeEventListener('click', eat, { capture: true }), 0)
      setDrag(null)
      if (cancel || !commitOrder(d.order)) return
      if (d.sec != null) {
        const name = d.sec
        flashSec(name)
        requestAnimationFrame(() => goSec(name))
        return
      }
      setFresh({ id: d.id, how: 'is-changed' })
      requestAnimationFrame(() => jump(d.id))
    }
    const onUp = () => up(false)
    const key = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape' && dragRef.current) {
        ev.stopPropagation()
        ev.preventDefault()
        up(true)
      }
    }
    addEventListener('pointermove', move)
    addEventListener('pointerup', onUp)
    addEventListener('keydown', key, true)
  }
  const idxGroups = drag ? drag.order : groups

  /* ── reordering on the sheet itself (LB-188) ──
     A clause is far too tall to carry down a page. So the moment one is
     picked up the sheet folds to an outline — every clause a single line,
     the one in hand a line too — and it is put in order like a list. Put
     down, the sheet opens again around the place it landed. A section is
     carried the same way, among section headings only. Escape, or a
     cancelled pointer, puts it back. */
  type SheetDrag = { sec: boolean; key: string; order: Group[]; w: number; landing: boolean }
  const [sdrag, setSdrag] = useState<SheetDrag | null>(null)
  const sdragRef = useRef<{
    sec: boolean
    key: string
    order: Group[]
    carried: Clause | null
    x: number
    y: number
    dx: number
    dy: number
    top0: number
    raf: number
    land: { left: number; top: number } | null
  } | null>(null)
  const [opening, setOpening] = useState(false)
  const clsRef = useRef<HTMLDivElement>(null)
  // the words the search found, marked in the sheet and the clause list (LB-207)
  const finds = useFindMarks(clsRef, idxRef, scroll, dq, src)
  const ghostRef = useRef<HTMLDivElement>(null)
  /* what a change displaces slides to its new place rather than jumping: the
     rows' tops are taken before a render and played back after it */
  const flip = useRef<{ sec: boolean; before?: Map<string, number>; skip?: string; keep?: { sel: string; top: number }; after?: () => void } | null>(null)
  const sheetRows = (sec: boolean) => [...(clsRef.current?.querySelectorAll<HTMLElement>(sec ? '.pbv-sec' : '.pbv-cl, .pbv-sec-head') ?? [])]
  const rowKey = (el: HTMLElement) =>
    el.classList.contains('pbv-cl') ? `c:${el.dataset.id}` : `s:${el.closest<HTMLElement>('.pbv-sec')?.dataset.sec}${el.classList.contains('pbv-sec-head') ? ':h' : ''}`
  const tops = (sec: boolean) => new Map(sheetRows(sec).map((el) => [rowKey(el), el.getBoundingClientRect().top]))
  const headSel = (sec: boolean, key: string) =>
    sec ? `.pbv-sec[data-sec="${CSS.escape(key)}"] > .pbv-sec-head` : `.pbv-cl[data-id="${CSS.escape(key)}"] > .pbv-cl-head`
  useLayoutEffect(() => {
    /* the line in hand follows the pointer, or settles into its slot */
    const d = sdragRef.current
    const g = ghostRef.current
    if (d && g) {
      const at = d.land ?? { left: d.x - d.dx, top: d.y - d.dy }
      g.style.left = `${at.left}px`
      g.style.top = `${at.top}px`
    }
    const f = flip.current
    if (!f) return
    flip.current = null
    const sc = scroll.current
    /* the sheet has just changed height: keep the heading under the hand */
    if (f.keep && sc) {
      const head = clsRef.current?.querySelector(f.keep.sel)
      if (head) sc.scrollTop += head.getBoundingClientRect().top - f.keep.top
    }
    f.after?.()
    if (!f.before) return
    for (const el of sheetRows(f.sec)) {
      const k = rowKey(el)
      const was = f.before.get(k)
      if (k === f.skip || was == null) continue
      const now = el.getBoundingClientRect().top
      if (now < -80 || now > innerHeight + 80) continue // only what can be seen
      const dy = was - now
      if (!dy) continue
      // far-off rows arrive from a little way, not from across the page
      const near = Math.max(-140, Math.min(140, dy))
      el.animate([{ transform: `translateY(${near}px)`, opacity: near === dy ? 1 : 0 }, { transform: 'none', opacity: 1 }], {
        duration: 240,
        easing: 'cubic-bezier(.2,0,0,1)',
      })
    }
  })
  const sheetLift = (el: HTMLElement, sec: boolean, x0: number, y0: number) => {
    ;(document.activeElement as HTMLElement | null)?.blur?.()
    // a clause moved to another section mounts again: a new clause's title must not take the focus back
    setFocusId(null)
    const head = el.querySelector<HTMLElement>(sec ? '.pbv-sec-head' : '.pbv-cl-head')!
    const hr = head.getBoundingClientRect()
    const er = el.getBoundingClientRect()
    const key = (sec ? el.dataset.sec : el.dataset.id) ?? ''
    // the carried line sits exactly over the heading it was lifted from
    const gx = sec ? er.left - 22 : er.left
    const gy = hr.top - (sec ? 10 : 8)
    const order = groupsOf(pb.clauses)
    const d = {
      sec,
      key,
      order,
      carried: sec ? null : (pb.clauses.find((x) => x.id === key) ?? null),
      x: x0,
      y: y0,
      dx: x0 - gx,
      dy: y0 - gy,
      top0: scroll.current?.scrollTop ?? 0,
      raf: 0,
      land: null,
    }
    sdragRef.current = d
    flip.current = { sec, before: tops(sec), skip: sec ? `s:${key}` : `c:${key}`, keep: { sel: headSel(sec, key), top: hr.top } }
    setSdrag({ sec, key, order, w: sec ? er.width + 36 : er.width, landing: false })
    d.raf = requestAnimationFrame(sheetScroll)
  }
  /* where the pointer is decides where the slot goes */
  const sheetPlace = () => {
    const d = sdragRef.current
    const box = clsRef.current
    if (!d || !box || d.land) return
    const under = (el: HTMLElement) => {
      const r = el.getBoundingClientRect()
      return d.y < r.top + r.height / 2
    }
    let order: Group[]
    if (d.sec) {
      const next = [...box.querySelectorAll<HTMLElement>('.pbv-sec:not(.is-slot)')].find(under)
      order = placeSection(d.order, d.key, next?.dataset.sec ?? null)
    } else {
      // the clause under the pointer takes the carried one just before it, wherever on it the
      // pointer is (obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down,
      // LB-1237): the first row whose bottom is still below the pointer. Above a section's heading
      // means the end of the section before it; past the last row, the end of the last section
      const over = (el: HTMLElement) => d.y < el.getBoundingClientRect().bottom
      const next = [...box.querySelectorAll<HTMLElement>('.pbv-cl:not(.is-slot), .pbv-sec-head')].find(over)
      const stop: ClauseStop = !next ? null : next.classList.contains('pbv-cl') ? { clause: next.dataset.id! } : { sec: next.closest<HTMLElement>('.pbv-sec')!.dataset.sec! }
      order = placeClause(d.order, d.key, stop, d.carried!)
    }
    if (orderKey(clausesOf(order)) === orderKey(clausesOf(d.order)) && order.map((g) => g.name).join('\n') === d.order.map((g) => g.name).join('\n')) return
    flip.current = { sec: d.sec, before: tops(d.sec), skip: d.sec ? `s:${d.key}` : `c:${d.key}` }
    d.order = order
    setSdrag((s) => s && { ...s, order })
  }
  const sheetStep = (ev: PointerEvent) => {
    const d = sdragRef.current
    if (!d) return
    d.x = ev.clientX
    d.y = ev.clientY
    if (ghostRef.current) {
      ghostRef.current.style.left = `${d.x - d.dx}px`
      ghostRef.current.style.top = `${d.y - d.dy}px`
    }
    sheetPlace()
  }
  /* near the top or bottom edge the sheet scrolls, faster the nearer */
  const sheetScroll = () => {
    const d = sdragRef.current
    const sc = scroll.current
    if (!d || !sc || d.land) return
    const r = sc.getBoundingClientRect()
    const top = r.top + 110
    const bottom = r.bottom - 70
    const v = d.y < top ? -(top - d.y) / 5 : d.y > bottom ? (d.y - bottom) / 5 : 0
    if (v) {
      const was = sc.scrollTop
      sc.scrollTop += Math.max(-16, Math.min(16, v))
      if (sc.scrollTop !== was) sheetPlace()
    }
    d.raf = requestAnimationFrame(sheetScroll)
  }
  const sheetDrop = (cancel: boolean) => {
    const d = sdragRef.current
    if (!d) return
    cancelAnimationFrame(d.raf)
    /* the carried line settles into its slot */
    const el = clsRef.current?.querySelector<HTMLElement>(d.sec ? `.pbv-sec[data-sec="${CSS.escape(d.key)}"]` : `.pbv-cl[data-id="${CSS.escape(d.key)}"]`)
    const home = clsRef.current?.querySelector(headSel(d.sec, d.key))?.getBoundingClientRect()
    if (el && home) d.land = { left: d.sec ? home.left - 22 : el.getBoundingClientRect().left, top: home.top - (d.sec ? 10 : 8) }
    setSdrag((s) => s && { ...s, landing: true })
    setTimeout(() => {
      sdragRef.current = null
      const changed = !cancel && commitOrder(d.order)
      /* the sheet opens again around the thing that was carried: its heading
         stays where it was put down. A cancelled carry goes back where it began. */
      flip.current = {
        sec: d.sec,
        after: () => {
          const sc = scroll.current
          if (!sc) return
          const now = clsRef.current?.querySelector(headSel(d.sec, d.key))
          if (cancel || !now || !home) sc.scrollTop = d.top0
          else sc.scrollTop += now.getBoundingClientRect().top - home.top
        },
      }
      setSdrag(null)
      if (changed && d.sec) flashSec(d.key)
      if (changed && !d.sec) {
        const landed = clausesOf(d.order).find((x) => x.id === d.key)?.section
        if (landed) setSecFolded((s) => (s.has(landed) ? new Set([...s].filter((x) => x !== landed)) : s))
        setFresh({ id: d.key, how: 'is-changed' })
      }
      setOpening(true)
      setTimeout(() => setOpening(false), 420)
      held.current = false
      requestAnimationFrame(spy)
    }, 200)
  }
  const gripDown = (e: React.PointerEvent, sec: boolean) => {
    if (!editable || e.button !== 0 || q || sdragRef.current || dragRef.current) return
    e.preventDefault() // a grip is not text: nothing to select, nothing to focus
    const el = (e.currentTarget as HTMLElement).closest<HTMLElement>(sec ? '.pbv-sec' : '.pbv-cl')
    if (!el) return
    const x0 = e.clientX
    const y0 = e.clientY
    let lifted = false
    const move = (ev: PointerEvent) => {
      if (!lifted) {
        if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 4) return
        lifted = true
        sheetLift(el, sec, x0, y0)
      }
      ev.preventDefault()
      sheetStep(ev)
    }
    const stop = (cancel: boolean) => {
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', up)
      removeEventListener('pointercancel', abort)
      removeEventListener('keydown', key, true)
      if (lifted) sheetDrop(cancel)
    }
    const up = () => stop(false)
    const abort = () => stop(true)
    // caught first, so the panel's own Escape (leave full screen) never sees it
    const key = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape' && sdragRef.current) {
        ev.stopPropagation()
        ev.preventDefault()
        stop(true)
      }
    }
    addEventListener('pointermove', move)
    addEventListener('pointerup', up)
    addEventListener('pointercancel', abort)
    addEventListener('keydown', key, true)
  }
  const sheetGroups = sdrag ? sdrag.order : groups
  /* the line in hand counts itself again as it moves, like everything else */
  const ghostAt = sdrag ? sheetGroups.findIndex((g) => (sdrag.sec ? g.name === sdrag.key : g.clauses.some((c) => c.id === sdrag.key))) : -1
  const ghostSec = ghostAt >= 0 ? sheetGroups[ghostAt]! : null

  /* ── the index ── */
  const index = (
    <aside className={`pbv-idx${idxHidden ? ' is-hidden' : ''}`} ref={idxRef} inert={idxHidden}>
      <div className="pbv-idx-head">
        <span className="pbv-cap">Clauses</span>
        <span className="pb-grow" />
        <button
          className="pbv-icon"
          type="button"
          aria-pressed={allIdxFolded}
          aria-label={allIdxFolded ? 'Show All Clauses' : 'Show Sections Only'}
          title={allIdxFolded ? 'Show All Clauses' : 'Show Sections Only'}
          onClick={() => setIdxFolded(allIdxFolded ? new Set() : new Set(groups.map((g) => g.name)))}
        >
          {allIdxFolded ? G.expandAll : G.collapseAll}
        </button>
        <button className="pbv-icon" type="button" aria-label="Hide the clause list" title="Hide Clause List" onClick={() => setIdxHidden(true)}>
          {G.panel}
        </button>
      </div>
      <div className={`pbv-idx-list${drag?.sec != null ? ' is-sec-drag' : ''}`}>
        {/* the index says so too, rather than a bare heading over nothing */}
        {src.clauses.length === 0 && <EmptyState size="inline" line="No clauses yet." />}
        {dq && src.clauses.length > 0 && shown === 0 && <EmptyState size="inline" line="No match." />}
        {idxGroups.map((g, si) => {
          const visible = g.clauses.filter((c) => hit(g, c))
          if (dq && !visible.length) return null
          const open = !!dq || !idxFolded.has(g.name)
          return (
            <div key={secKey(g)} className={`pbv-idx-group${drag?.sec === g.name ? ' is-slot' : ''}`} data-group={g.name}>
              <div
                className={`pbv-idx-sec${renamingSec === secKey(g) ? ' is-renaming' : ''}`}
                data-sec={g.name}
                data-open={String(open)}
                aria-current={cur.sec === g.name}
                onPointerDown={
                  editable
                    ? (e) =>
                        startDrag(
                          e,
                          { sec: g.name },
                          <>
                            <span className="pbv-idx-grip" aria-hidden="true">
                              {G.grip}
                            </span>
                            <span className="pbv-idx-no pbv-idx-sec-no">{si + 1}.</span>
                            <span className="pbv-idx-sec-t">
                              <span className="pbv-idx-sec-name">{g.name}</span>
                            </span>
                          </>,
                        )
                    : undefined
                }
              >
                {/* the whole heading carries the section (LB-188); the grip only says so */}
                {editable && !q && (
                  <span className="pbv-idx-grip" aria-hidden="true">
                    {G.grip}
                  </span>
                )}
                <span className="pbv-idx-no pbv-idx-sec-no">{si + 1}.</span>
                {renamingSec === secKey(g) ? (
                  <SectionName name={g.name} sections={sectionNames} rename={renameSection} className="pbv-idx-sec-in" autoFocus onDone={() => setRenamingSec(null)} />
                ) : (
                  <button className="pbv-idx-sec-t" type="button" onClick={() => goSec(g.name)} onDoubleClick={editable ? () => setRenamingSec(secKey(g)) : undefined}>
                    <span className="pbv-idx-sec-name">{g.name}</span>
                  </button>
                )}
                {editable && (
                  <button className="pbv-idx-ren" type="button" aria-label={`Rename ${g.name}`} title="Rename Section" onClick={() => setRenamingSec(secKey(g))}>
                    {G.pencil}
                  </button>
                )}
                <button
                  className="pbv-idx-fold"
                  type="button"
                  aria-expanded={open}
                  aria-label={`${open ? 'Collapse' : 'Expand'} ${g.name}`}
                  title={open ? 'Collapse Section' : 'Expand Section'}
                  onClick={() => toggle(setIdxFolded, g.name)}
                >
                  {G.chev}
                </button>
              </div>
              <div className="pbv-idx-items" hidden={!open}>
                {(dq ? visible : g.clauses).map((c, ci) => (
                  <button
                    key={c.id}
                    className={`pbv-idx-it${drag?.id === c.id ? ' is-slot' : ''}`}
                    type="button"
                    data-id={c.id}
                    aria-current={cur.id === c.id}
                    onClick={() => jump(c.id)}
                    onPointerDown={(e) =>
                      startDrag(
                        e,
                        { clause: c },
                        <>
                          <span className="pbv-idx-grip" aria-hidden="true">
                            {G.grip}
                          </span>
                          <span className="pbv-idx-no">{`${si + 1}.${ci + 1}`}</span>
                          <span className="pbv-idx-t">{c.topic || 'Untitled clause'}</span>
                        </>,
                      )
                    }
                  >
                    {editable && (
                      <span className="pbv-idx-grip" aria-hidden="true">
                        {G.grip}
                      </span>
                    )}
                    <span className="pbv-idx-no">{`${si + 1}.${ci + 1}`}</span>
                    <span className="pbv-idx-t">{c.topic || 'Untitled clause'}</span>
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </aside>
  )

  /* ── a position card ── */
  const posCard = (kind: PosKind, label: string, value: string, set: (v: string) => void, ph: string, del?: () => void, focus?: boolean) => (
    <div className="pbv-pos" data-k={kind}>
      <div className="pbv-pos-head">
        <Mark k={kind} />
        <span className="pbv-pos-l">{label}</span>
        <span className="pb-grow" />
        {editable && del && (
          <button className="pbv-icon pbv-pos-del" type="button" aria-label={`Delete ${label}`} title={`Delete ${label}`} onClick={del}>
            {G.trash}
          </button>
        )}
      </div>
      {editable ? (
        <Field tag="textarea" className="pbv-pos-t" value={value} onChange={set} placeholder={ph} focusOnMount={focus} />
      ) : (
        <p className={`pbv-pos-t${value?.trim() ? '' : ' is-empty'}`}>{value?.trim() || 'Not set'}</p>
      )}
    </div>
  )

  const clauseEl = (c: Clause, n: string) => {
    const folded = !dq && clFolded.has(c.id)
    const slot = !!sdrag && !sdrag.sec && sdrag.key === c.id
    const cls = `pbv-cl${folded ? ' is-folded' : ''}${slot ? ' is-slot' : ''}${fresh?.id === c.id ? ` ${fresh.how}` : ''}`
    return (
      <section key={c.id} className={cls} data-id={c.id}>
        <div className="pbv-cl-head">
          {/* picked up, the sheet folds to an outline and the clause is put in order as a line (LB-188) */}
          {editable && !q && (
            <span className="pbv-grip" aria-hidden="true" title="Drag to Reorder" onPointerDown={(e) => gripDown(e, false)}>
              {G.grip}
            </span>
          )}
          <span className="pbv-cl-n">{n}</span>
          {editable ? (
            <Field tag="input" className="pbv-cl-t" value={c.topic} onChange={(v) => onClause(c.id, (x) => void (x.topic = v))} placeholder="Untitled clause" focusOnMount={focusId === c.id} />
          ) : (
            <h3 className="pbv-cl-t">{c.topic || 'Untitled clause'}</h3>
          )}
          {editable && (
            <button className="pbv-icon pbv-cl-del" type="button" aria-label="Delete clause" title="Delete Clause" onClick={() => setConfirmCl(c)}>
              {G.trash}
            </button>
          )}
          <button
            className="pbv-icon pbv-cl-fold"
            type="button"
            aria-expanded={!folded}
            aria-label={folded ? 'Expand Clause' : 'Collapse Clause'}
            title={folded ? 'Expand Clause' : 'Collapse Clause'}
            onClick={() => toggle(setClFolded, c.id)}
          >
            {G.chev}
          </button>
        </div>
        <div className="pbv-cl-body" inert={folded}>
          <div className="pbv-cl-in">
            <div className="pbv-cards">
              {/* Starting Position, Not acceptable, then the fallbacks: the reference app's order (LB-494) */}
              {positionCards(c).map((p) => (
                <Fragment key={p.kind === 'fallback' ? `fb${p.index}` : p.kind}>
                  {p.kind === 'preferred'
                    ? posCard('preferred', p.label, c.preferred, (v) => onClause(c.id, (x) => void (x.preferred = v)), 'Our ideal position, in plain words.')
                    : p.kind === 'walkaway'
                      ? posCard('walkaway', p.label, c.walkaway, (v) => onClause(c.id, (x) => void (x.walkaway = v)), 'What we will not accept.')
                      : posCard(
                          'fallback',
                          p.label,
                          c.fallbacks[p.index]?.text ?? '',
                          (v) => onClause(c.id, (x) => void (x.fallbacks[p.index]!.text = v)),
                          'What we can concede to.',
                          () => onClause(c.id, (x) => void x.fallbacks.splice(p.index, 1)),
                          // the fallback just added takes the cursor (PB-17)
                          focusFb === `${c.id}:${p.index}`,
                        )}
                </Fragment>
              ))}
            </div>
            {editable && (
              <div className="pbv-cl-acts">
                {/* the clause object holds four fallbacks, so a fifth is not
                    offered — it would type fine and save nothing */}
                {c.fallbacks.length < MAX_FALLBACKS && (
                  <button
                    className="pbv-add-fb"
                    type="button"
                    onClick={() => {
                      setFocusFb(`${c.id}:${c.fallbacks.length}`)
                      onClause(c.id, (x) => void x.fallbacks.push({ text: '', language: '' }))
                    }}
                  >
                    Add Fallback
                  </button>
                )}
                <button className="pbv-add-fb" type="button" onClick={() => addClauseAfter(c)}>
                  Add Clause
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    )
  }

  /* ── the sheet ── */
  const sheet = (
    <div className="pbv-sheet">
      <div className={`pbv-bar${stuck ? ' is-stuck' : ''}`} ref={bar}>
        <span className="pbv-bar-t">Clauses</span>
        <span className="pbv-count">{src.clauses.length}</span>
        <div className="pbv-bar-sub">
          <button
            className={`pbv-bar-ctx${ctx ? ' is-on' : ''}`}
            type="button"
            tabIndex={ctx ? 0 : -1}
            aria-hidden={!ctx}
            title="Go to Section Start"
            onClick={() => ctx && scrollToEl(secNode(ctx.name))}
          >
            <span className="pbv-bar-ctx-n">{ctx?.n}</span>
            <span className="pbv-bar-ctx-t">{ctx?.name}</span>
          </button>
        </div>
        <span className="pb-grow" />
        <div className={`pb-find pbv-find${findOpen || q ? ' is-open' : ''}${q ? ' has-q' : ''}`}>
          <button
            className="pb-find-btn"
            type="button"
            aria-label="Search clauses"
            title="Search Clauses  ( / )"
            onClick={() => {
              setFindOpen(true)
              qIn.current?.focus()
            }}
          >
            {G.search}
          </button>
          <input
            ref={qIn}
            type="search"
            placeholder="Search clauses"
            aria-label="Search clauses"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              // Enter and Shift+Enter move through what the search marked (LB-207)
              if (e.key === 'Enter') {
                e.preventDefault()
                finds.step(e.shiftKey ? -1 : 1)
                return
              }
              if (e.key === 'Escape') {
                e.stopPropagation()
                setQuery('')
                setFindOpen(false)
                e.currentTarget.blur()
              }
            }}
            onBlur={() => !query && setFindOpen(false)}
          />
          <span className="pbv-find-ct" aria-live="polite">
            {/* the prototype's words (playbook-view.js findCt): "N matches", "2 of N" once Enter
                moves through them, "No matches"; "3 of 20" clauses only when no field holds it */}
            {findCount(dq, shown, src.clauses.length, finds.n, finds.cur)}
          </span>
          <button
            className="pbv-find-x"
            type="button"
            aria-label="Clear search"
            title="Clear Search"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              setQuery('')
              qIn.current?.focus()
            }}
          >
            {G.x}
          </button>
        </div>
        <button
          className="pbv-add pbv-fold-all"
          type="button"
          aria-pressed={allClFolded}
          aria-label={allClFolded ? 'Expand All Clauses' : 'Collapse All Clauses'}
          title={allClFolded ? 'Expand All Clauses' : 'Collapse All Clauses'}
          onClick={() => setClFolded(allClFolded ? new Set() : new Set(src.clauses.map((c) => c.id)))}
        >
          {allClFolded ? G.expandAll : G.collapseAll}
        </button>
        {editable && (
          <button
            className="pbv-add"
            type="button"
            aria-label="Add"
            title="Add Clause or Section"
            aria-haspopup="menu"
            aria-expanded={!!addMenu}
            onClick={(e) => {
              e.stopPropagation()
              setAddMenu(addMenu ? null : e.currentTarget)
            }}
          >
            <NavIcon name="plus" className="ico ico-14" />
          </button>
        )}
      </div>
      <div className="pbv-body">
        {editable ? (
          <SheetTitle name={pb.name} rename={(to) => change((p) => void (p.name = to))} />
        ) : (
          <h1 className="pbv-title">{src.name || 'Untitled playbook'}</h1>
        )}
        {editable ? (
          <Field
            tag="textarea"
            className="pbv-desc"
            value={pb.description}
            onChange={(v) => change((p) => void (p.description = v))}
            placeholder="When should this playbook be used? Clavia reads this to pick it for a contract."
          />
        ) : src.description ? (
          <p className="pbv-desc">{src.description}</p>
        ) : null}
        <div
          ref={clsRef}
          className={`pbv-cls${dq ? ' is-searching' : ''}${sdrag ? (sdrag.sec ? ' is-sec-outline' : ' is-outline') : ''}${opening ? ' is-opening' : ''}`}
        >
          {sheetGroups.map((g, si) => {
            const visible = g.clauses.filter((c) => hit(g, c))
            if (dq && !visible.length) return null
            const folded = !dq && secFolded.has(g.name)
            const slot = !!sdrag?.sec && sdrag.key === g.name
            return (
              <section
                key={secKey(g)}
                className={`pbv-sec${folded ? ' is-folded' : ''}${slot ? ' is-slot' : ''}${movedSec === g.name ? ' is-moved' : ''}`}
                data-sec={g.name}
              >
                <header className="pbv-sec-head">
                  {/* a section is carried the same way, among section headings only (LB-188) */}
                  {editable && !q && (
                    <span className="pbv-grip" aria-hidden="true" title="Drag to Reorder" onPointerDown={(e) => gripDown(e, true)}>
                      {G.grip}
                    </span>
                  )}
                  <span className="pbv-sec-n">{si + 1}.</span>
                  {editable ? (
                    <SectionName name={g.name} sections={sectionNames} rename={renameSection} className="pbv-sec-t" placeholder="Untitled section" />
                  ) : (
                    <h2 className="pbv-sec-t">{g.name}</h2>
                  )}
                  <button
                    className="pbv-icon pbv-sec-fold"
                    type="button"
                    aria-expanded={!folded}
                    aria-label={folded ? 'Expand Section' : 'Collapse Section'}
                    title={folded ? 'Expand Section' : 'Collapse Section'}
                    onClick={() => toggle(setSecFolded, g.name)}
                  >
                    {G.chev}
                  </button>
                  {editable && (
                    <button className="pbv-icon pbv-sec-tool pbv-sec-del" type="button" aria-label="Delete section" title="Delete Section" onClick={() => setConfirmSec(g.name)}>
                      {G.trash}
                    </button>
                  )}
                  {editable && (
                    <button className="pbv-icon pbv-sec-tool pbv-sec-add" type="button" aria-label="Add a clause to this section" title="Add Clause" onClick={() => addClause(g.name)}>
                      <NavIcon name="plus" className="ico ico-14" />
                    </button>
                  )}
                </header>
                <div className="pbv-sec-wrap" inert={folded}>
                  <div className="pbv-sec-body">{(dq ? visible : g.clauses).map((c) => clauseEl(c, `${si + 1}.${g.clauses.indexOf(c) + 1}`))}</div>
                </div>
              </section>
            )
          })}
        </div>
        {/* the prototype's one plain line (playbook-view.js .pbv-none); the clause list is left empty */}
        {dq && shown === 0 && <p className="pbv-none">No clause matches that search.</p>}
        {/* a playbook with nothing in it yet says what to do, rather than leaving a title
            over empty space (LB-185), and offers the two ways the + in the bar does */}
        {!q && src.clauses.length === 0 &&
          (editable ? (
            <EmptyState
              size="box"
              icon="clause"
              title="No clauses yet"
              line="Add one to set out your starting position, what you will not accept, and the fallbacks you would concede."
              actions={[
                { label: 'Add a clause', onClick: () => addClause(null) },
                { label: 'Add a section', onClick: addSection },
              ]}
            />
          ) : viewingReadOnlyDraft ? (
            // a draft that has never been published never said "published" (LB-913 round 3)
            <EmptyState size="box" icon="clause" title="No clauses yet" line="The owner hasn't added any clauses to this draft yet." />
          ) : (
            <EmptyState size="box" icon="clause" title="No clauses in this version" line="It was published before any clause was written." />
          ))}
      </div>
    </div>
  )

  const confirmN = confirmSec ? pb.clauses.filter((c) => c.section === confirmSec).length : 0
  const app = typeof document !== 'undefined' ? document.querySelector('.cv-app') : null

  return (
    <div
      ref={rootRef}
      className={`pbv${idxHidden ? ' is-idx-hidden' : ''}${narrow ? ' is-narrow' : ''}${editable ? ' is-editable' : ''}${drag || sdrag ? ' is-dragging' : ''}${sdrag ? ' is-sheet-drag' : ''}`}
    >
      <div className="pbv-idx-wrap">{index}</div>
      <div className="pbv-scroll" ref={scroll}>
        {sheet}
      </div>
      <button className="pbv-icon pbv-panel-btn pbv-show-idx" type="button" aria-label="Show the clause list" title="Show Clause List" onClick={() => setIdxHidden(false)}>
        {G.panel}
      </button>

      {/* the reference's small ways menu (playbook-view.js pbWaysMenu, `small: true`), with
          Add New Section alone in it, as asked (2026-11-01): no Add New Clause here */}
      {addMenu && (
        <WaysMenu
          small
          anchor={addMenu}
          onClose={() => setAddMenu(null)}
          ways={[
            { key: 'section', name: 'Add New Section', icon: ADD_SECTION_IC },
          ]}
          onPick={() => addSection()}
        />
      )}

      {drag &&
        app &&
        createPortal(
          <div
            className={`${drag.sec != null ? 'pbv-idx-sec' : 'pbv-idx-it'} pbv-drag-ghost`}
            style={{ position: 'fixed', left: drag.x - drag.dx, top: drag.y - drag.dy, width: drag.w }}
          >
            {drag.label}
          </div>,
          app,
        )}

      {/* the line in hand on the sheet; where it sits is set as the pointer moves, not by render */}
      {sdrag &&
        app &&
        createPortal(
          <div
            ref={ghostRef}
            className={`pbv-drag-ghost pbv-sheet-ghost${sdrag.sec ? ' is-sec' : ''}${sdrag.landing ? ' is-landing' : ''}`}
            style={{ position: 'fixed', width: sdrag.w }}
          >
            <span className="pbv-grip">{G.grip}</span>
            <span className="pbv-ghost-n">
              {ghostSec ? (sdrag.sec ? `${ghostAt + 1}.` : `${ghostAt + 1}.${ghostSec.clauses.findIndex((c) => c.id === sdrag.key) + 1}`) : ''}
            </span>
            <span className="pbv-ghost-t">{sdrag.sec ? sdrag.key : pb.clauses.find((c) => c.id === sdrag.key)?.topic || 'Untitled clause'}</span>
            {sdrag.sec && (
              <span className="pbv-ghost-ct">{((n) => `${n} ${n === 1 ? 'clause' : 'clauses'}`)(ghostSec?.clauses.length ?? 0)}</span>
            )}
          </div>,
          app,
        )}

      {confirmCl && (
        <ClaviaConfirm
          title={clauseDeleteQuestion(confirmCl.topic).title}
          lead={clauseDeleteQuestion(confirmCl.topic).lead}
          action="Delete"
          onConfirm={() => deleteClause(confirmCl)}
          onClose={() => setConfirmCl(null)}
        />
      )}
      {confirmSec && (
        <ClaviaConfirm
          title="Delete Section"
          lead={
            confirmN === 1
              ? `This will delete “${confirmSec}” and the clause in it.`
              : `This will delete “${confirmSec}” and the ${confirmN} clauses in it.`
          }
          action="Delete"
          onConfirm={() => deleteSection(confirmSec)}
          onClose={() => setConfirmSec(null)}
        />
      )}
    </div>
  )
}
