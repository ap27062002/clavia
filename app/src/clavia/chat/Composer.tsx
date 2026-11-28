// The composer, ported from the reference's composer.js: the ask box with its
// + menu (sources that stay ticked, apps, Skills / Agents / Projects that
// cascade into a searchable panel, and things it can make), pills that ride in
// the box, @ for an agent and / for a skill, and the model picker. Home uses
// the full box; a thread uses the one-line `mini` box docked under it.
//
// Given `copilot` (an agent answers here), the + menu is the enterprise chat's instead
// (request-2026-10-31-composer-plus-menu): Add photos & files and Upload folder, which go
// up at once and ride on the message; Deep Research, which stays on as a pill beside + until
// taken off; and Add from SharePoint, on the organization's connection. Each row shows as there: only when the
// agent offers it, or the tenant has what it needs. Only those four of its rows are wanted here
// (Harshal Kotti, 2026-10-31).
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { SendArrow } from '@/clavia/icons'
import { SEED_PROJECTS } from '@/clavia/data/projects'
import { useComposerAttachments } from '@/clavia/chat/useComposerAttachments'
import { useSharePoint } from '@/clavia/chat/useSharePoint'
import { playDictationSound, useDictation } from '@/clavia/chat/useDictation'
import { DictationRecordingControls, MicrophoneProblemPopover } from '@/clavia/chat/DictationControls'
import {
  applyDictationResult,
  clearDictationTake,
  restartDictationTake,
  splitAtDraft,
  startDictationTake,
  typedDuringTake,
  type DictationTake,
  type DraftRange,
} from '@/data/dictationTake'
import { SharePointPicker } from '@/clavia/chat/SharePointPicker'
import { SHAREPOINT_ROW_TEXT } from '@/data/sharePoint'
import {
  ACCEPT,
  ATTACHMENT_WARNING,
  TOOL_LABEL,
  defaultToolsOf,
  fileGlyph,
  fileTypeName,
  imagesFirst,
  platformOrder,
  toolsOffered,
  type ComposerExtra,
  type ComposerTool,
} from '@/data/composerAttachments'
import { useAgentSkills, useAgentStandardTools } from '@/data/composerPlatform'
import '@/clavia/chat/composer-plus.css'
import Ring, { RingNote } from '@/clavia/shared/Ring'

/* icons in the house style — 24 grid, 1.7 stroke, round caps */
const PI = {
  upload: '<path d="M12 15.5V3.5M8 7.5l4-4 4 4"/><path d="M4 14v5a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-5"/>',
  skills: '<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M8 9.5h8M8 13.5h5"/>',
  web: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.4 2.7 2.4 14.3 0 17M12 3.5c-2.4 2.7-2.4 14.3 0 17"/>',
  deep: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/><path d="M8.5 11.5l1.8 1.8 3.2-3.6"/>',
  doc: '<path d="M6 3.5h8l4.5 4.5v12a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 6 3.5z"/><path d="M13.5 3.5V9h5"/>',
  deck: '<rect x="3" y="4.5" width="18" height="13" rx="2"/><path d="M12 17.5V21M8 21h8"/>',
  sheet: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M9 9.5v10M15 9.5v10"/>',
  artifact:
    '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  agents: '<path d="M12 4.5c.57 4.2 3.28 6.93 7.5 7.5-4.22.57-6.93 3.28-7.5 7.5-.57-4.2-3.28-6.93-7.5-7.5 4.22-.57 6.93-3.28 7.5-7.5z"/>',
  project:
    '<path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h3.4a2 2 0 0 1 1.6.8l1 1.35a2 2 0 0 0 1.6.8H18a2.5 2.5 0 0 1 2.5 2.5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z"/>',
  routine: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.1V12l3.3 2"/>',
  attach: '<path d="M17.5 11.5l-6.4 6.4a4.3 4.3 0 0 1-6.1-6.1l7.1-7.1a2.9 2.9 0 0 1 4.1 4.1l-7.1 7.1a1.4 1.4 0 0 1-2-2l6.4-6.4"/>',
  folderup: '<path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h3.4a2 2 0 0 1 1.6.8l1 1.35a2 2 0 0 0 1.6.8H18a2.5 2.5 0 0 1 2.5 2.5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z"/><path d="M12 17.5v-6M9.5 14l2.5-2.5 2.5 2.5"/>',
  telescope: '<path d="M4.5 13.5l12-6.5 1.8 3.4-12 6.5z"/><path d="M16.5 7l2.2-1.2 1.8 3.4-2.2 1.2"/><path d="M10.5 13.8L8 20.5M11.5 13.3l2.5 7.2"/>',
} as const
const TOOL_ICON: Record<ComposerTool, IconKey> = { deepResearch: 'telescope' }

/**
 * Dictation in the chat boxes. Off: QA asked for the mic to go from every chat box (LB-316),
 * after LB-229 / LB-274 had put it in. The recording code stays, so turning this back on
 * brings the mic back as it was.
 */
const DICTATION = false

/** what a screen reader hears while the agent's skills load: a ring is drawn, not the words */
const AGENT_SKILLS_LOADING = 'Loading skills…'

/** Microsoft's four squares, as the enterprise chat's SvgMicrosoft. */
const MsLogo = () => (
  <svg className="ic ms" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2" y="2" width="9.5" height="9.5" fill="#F25022" />
    <rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00" />
    <rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF" />
    <rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900" />
  </svg>
)
type IconKey = keyof typeof PI

const Ic = ({ k, on }: { k: IconKey; on?: boolean }) => (
  <svg
    className={`ic${on ? ' on' : ''}`}
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    dangerouslySetInnerHTML={{ __html: PI[k] }}
  />
)
const Arw = () => (
  <svg className="arw" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 6l6 6-6 6" />
  </svg>
)
const Tick = ({ size = 14, w = 2.2 }: { size?: number; w?: number }) => (
  <svg className="tick" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
)
const Find = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </svg>
)
const Off = () => (
  <svg className="off" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
  </svg>
)
/** The agent mark (sprite i-agent), in the agent's tint. */
const AgentMark = ({ tint }: { tint: string }) => (
  <svg className="av2" viewBox="0 0 20 20" style={{ color: `var(--agent-${tint})` }} aria-hidden="true">
    <path d="M0 6C0 2.68629 2.68629 0 6 0H14C17.3137 0 20 2.68629 20 6V14C20 17.3137 17.3137 20 14 20H6C2.68629 20 0 17.3137 0 14V6Z" fill="currentColor" />
    <path d="M10 4.5c.5 3.5 2.5 5.5 6 6-3.5.5-5.5 2.5-6 6-.5-3.5-2.5-5.5-6-6 3.5-.5 5.5-2.5 6-6z" fill="#FEFDFB" />
  </svg>
)

const SKILLS = ['Contract review', 'Redline to playbook', 'Negotiation reply', 'Board summary', 'Notice of Non-renewal', 'Template fill']
const TINTS = ['purple', 'blue', 'orange']
const AGENTS = ['NDA Reviewer', 'Contract Redliner', 'Clause Finder', 'Obligation Tracker', 'Due Diligence', 'Privacy Reviewer', 'Legal Research'].map(
  (label, i) => ({ label, tint: TINTS[i % 3]! }),
)
const PROJECTS = SEED_PROJECTS.map((p) => p.name)
// Adding an agent in the chat is not in the first version (LB-361): no @ list of agents and
// no Agents row in the + menu. Flip to bring both back.
const AGENTS_IN_CHAT = false
const APPS = [
  { id: 'imanage', name: 'iManage', on: true },
  { id: 'sharepoint', name: 'SharePoint', on: true },
  { id: 'box', name: 'Box', on: true },
  { id: 'drive', name: 'Google Drive', on: false },
  { id: 'outlook', name: 'Outlook', on: true },
]

const MODELS = [
  { id: 'auto', n: 'Auto', d: 'Picks the right one for each request' },
  { id: 'fable', n: 'Claude Fable 5', d: 'For your hardest thinking' },
  { id: 'sonnet', n: 'Claude Sonnet 5', d: 'Best balance for everyday work' },
  { id: 'gpt', n: 'GPT-5', d: 'Strong all-rounder, widely trusted' },
  { id: 'qwen', n: 'Qwen 3', d: 'Stays inside your own network' },
  { id: 'luna', n: 'Luna', d: 'Fastest and cheapest at high volume' },
]

const CREATE: { c: string; i: IconKey; hint: string }[] = [
  { c: 'Document', i: 'doc', hint: 'A document about what? Say the subject and who reads it.' },
  { c: 'Presentation', i: 'deck', hint: 'A deck about what? Say the subject and who is in the room.' },
  { c: 'Sheet', i: 'sheet', hint: 'A sheet of what? Say the numbers and the period they cover.' },
  { c: 'App', i: 'artifact', hint: 'An app that does what? Say who uses it and what they need from it.' },
  { c: 'Routine', i: 'routine', hint: 'What should it watch or write, and when should it run?' },
]

type PillKind = 'what' | 'who' | 'skill' | 'where' | 'src'
interface Pill {
  kind: PillKind
  label: string
  icon?: IconKey
  tint?: string
  hint?: string
  key?: 'web' | 'deep'
  /** a skill picked with "/" where an agent answers: its record id, sent with the message (LB-870) */
  skillId?: string
  /** a skill's description, shown on its chip's hover */
  description?: string
}
/* a fixed reading order, so the row does not reshuffle as you pick things */
const ORDER: Record<PillKind, number> = { what: 0, who: 1, skill: 2, where: 3, src: 4 }
const HINTS = { skill: 'On what? Attach the document, or describe it.', where: 'What about it?', who: 'What do you need from them?' }
const SRC_LABEL = { web: 'Web search', deep: 'Deep research' } as const

type Cascade = 'apps' | 'skills' | 'agents' | 'projects'

export default function Composer({
  mini = false,
  noModel = false,
  keepSend = false,
  className = '',
  rows,
  placeholder,
  ariaLabel,
  onSend,
  generating = false,
  onStop,
  copilot,
}: {
  mini?: boolean
  /** One thing is answering here (a project's ask box), so there is no model to pick. */
  noModel?: boolean
  /**
   * The send arrow stays in the box, greyed while there is nothing to send, as the reference's
   * Home box has it (LB-495). Off, a copilot box shows it only once there is something to send.
   */
  keepSend?: boolean
  className?: string
  /** The box's starting height; defaults to one line in a thread, two on Home. */
  rows?: number
  placeholder: string
  ariaLabel: string
  /** Return false, or a promise of false, to keep what was typed (the message was not taken). */
  onSend: (text: string, extra?: ComposerExtra) => boolean | void | Promise<boolean | void>
  /** an agent is answering: the send button becomes Stop */
  generating?: boolean
  onStop?: () => void
  /** the agent that answers here: the + menu becomes the enterprise chat's */
  copilot?: { agentId: string }
}) {
  const [text, setText] = useState('')
  const [pills, setPills] = useState<Pill[]>([])
  const [srcs, setSrcs] = useState({ web: false, deep: false })
  const [apps, setApps] = useState(APPS)
  const [plusOpen, setPlusOpen] = useState(false)
  const [casc, setCasc] = useState<Cascade | null>(null)
  const [cascQuery, setCascQuery] = useState('')
  const [model, setModel] = useState('auto')
  const [mdlOpen, setMdlOpen] = useState(false)
  const [tok, setTok] = useState<{ kind: 'who' | 'skill'; from: number; q: string; act: number } | null>(null)

  const box = useRef<HTMLTextAreaElement>(null)
  const plusWrap = useRef<HTMLSpanElement>(null)
  const plusBtn = useRef<HTMLButtonElement>(null)
  const menuEl = useRef<HTMLDivElement>(null)
  const mdlBtn = useRef<HTMLButtonElement>(null)
  const mdlMenu = useRef<HTMLDivElement>(null)
  const cascTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  // the enterprise chat's + menu, when an agent answers here
  const cp = !!copilot
  const files = useComposerAttachments()
  const offered = toolsOffered(useAgentStandardTools(copilot?.agentId))
  // where an agent answers, "/" lists the agent's own skills (LB-870,
  // chat-thread.ask.r.slash-opens-the-skill-library); elsewhere (the Projects ask box) the written list stays
  const agentSkills = useAgentSkills(copilot?.agentId)
  const [tools, setTools] = useState<ReadonlySet<ComposerTool>>(new Set())
  const [warned, setWarned] = useState(false)
  const sp = useSharePoint(cp && plusOpen)
  const [spOpen, setSpOpen] = useState(false)
  // dictation, as the enterprise chat's: what is heard lands at the caret as a grey, italic
  // draft until the recording ends; typing keeps it recording; ✕ or Esc drops the words since
  // the last keystroke, ✓ or Enter keeps them and sends nothing (data/dictationTake.ts)
  const textNow = useRef(text)
  textNow.current = text
  const take = useRef<DictationTake | null>(null)
  const draftNow = useRef<DraftRange | null>(null)
  const [draft, setDraftState] = useState<DraftRange | null>(null)
  const setDraft = (d: DraftRange | null) => {
    draftNow.current = d
    setDraftState(d)
  }
  const failed = useRef(false)
  const mirror = useRef<HTMLDivElement>(null)
  const putCaret = (at: number) =>
    requestAnimationFrame(() => {
      const b = box.current
      if (b && document.activeElement === b) b.setSelectionRange(at, at)
    })
  const dictation = useDictation({
    onResult: (transcript) => {
      if (!take.current) return
      const r = applyDictationResult(textNow.current, take.current, transcript, draftNow.current)
      take.current = r.take
      textNow.current = r.text
      setText(r.text)
      setDraft(r.draft)
      putCaret(r.take.to)
    },
    onRestart: () => {
      if (take.current) take.current = restartDictationTake(take.current)
    },
    onFailure: () => {
      failed.current = true
      playDictationSound('dictation-disconnected')
    },
  })
  const startDictation = () => {
    const b = box.current
    const at = b ? [b.selectionStart, b.selectionEnd] : [text.length, text.length]
    take.current = startDictationTake(text, at[0]!, at[1]!)
    setDraft({ from: take.current.from, to: take.current.from })
    failed.current = false
    dictation.start()
    b?.focus()
  }
  const acceptDictation = () => {
    dictation.stop()
    take.current = null
    setDraft(null)
  }
  const cancelDictation = () => {
    if (take.current) {
      const r = clearDictationTake(textNow.current, take.current, draftNow.current)
      setText(r.text)
      putCaret(r.take.from)
    }
    acceptDictation()
  }
  // a recording that ends on its own (a failure, a blocked mic) leaves what it heard as typed
  useEffect(() => {
    if (!dictation.listening) {
      take.current = null
      setDraft(null)
    }
  }, [dictation.listening])
  // leaving the tab keeps what was said, as Done does
  useEffect(() => {
    if (!dictation.listening) return
    const hidden = () => document.visibilityState === 'hidden' && acceptDictation()
    document.addEventListener('visibilitychange', hidden)
    return () => document.removeEventListener('visibilitychange', hidden)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dictation.listening])
  const drafted = dictation.listening ? splitAtDraft(text, draft) : null
  // the copy that draws the draft sits exactly over the text box, scrolled with it
  useLayoutEffect(() => {
    const b = box.current
    const m = mirror.current
    if (!drafted || !b || !m) return
    const cs = getComputedStyle(b)
    for (const k of ['font', 'letterSpacing', 'lineHeight', 'textIndent', 'padding', 'borderWidth', 'borderStyle', 'boxSizing', 'textTransform', 'wordSpacing', 'tabSize'] as const)
      (m.style as unknown as Record<string, string>)[k] = cs[k] as string
    m.style.top = `${b.offsetTop}px`
    m.style.left = `${b.offsetLeft}px`
    m.style.width = `${b.offsetWidth}px`
    m.style.height = `${b.offsetHeight}px`
    m.scrollTop = b.scrollTop
  })
  const fileIn = useRef<HTMLInputElement>(null)
  const folderIn = useRef<HTMLInputElement>(null)

  const sorted = [...pills, ...(['web', 'deep'] as const).filter((k) => srcs[k]).map((k): Pill => ({ kind: 'src', key: k, icon: k, label: SRC_LABEL[k] }))].sort(
    (a, b) => ORDER[a.kind] - ORDER[b.kind],
  )
  const hinted = [...sorted].reverse().find((p) => p.hint)
  const canSend = !!text.trim() || sorted.length > 0 || (cp && files.files.length > 0)

  // every box grows to fit what is typed, up to the stylesheet's cap (`.ask textarea`), then
  // scrolls; and again whenever its width changes, or a height read while the column was still
  // narrow (a canvas opening beside the thread) is kept once it widens; and when a mode chip
  // comes or goes, as `.hasmode` changes the box's padding
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const fit = () => {
      el.style.height = 'auto'
      const h = el.scrollHeight
      el.style.height = `${h}px`
      // scroll only once the box is at its cap. Below it the height is the words' height rounded
      // to a whole pixel, and a line height such as 26.4px leaves a fraction of a pixel over at
      // some line counts, which put a scroll bar up and took it down again while typing
      el.style.overflowY = h > parseFloat(getComputedStyle(el).maxHeight) + 1 ? 'auto' : 'hidden'
    }
    fit()
    let width = el.clientWidth
    const ro = new ResizeObserver(() => {
      if (el.clientWidth === width) return
      width = el.clientWidth
      fit()
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [text, sorted.length])

  // outside clicks and Escape close whatever is open
  useEffect(() => {
    const close = () => {
      setPlusOpen(false)
      setMdlOpen(false)
      setCasc(null)
      dictation.dismissProblem()
    }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('click', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', esc)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // the + menu hangs below, and flips up (pinned to fit) when the window runs out
  useLayoutEffect(() => {
    const m = menuEl.current
    if (!plusOpen || !m || !plusBtn.current || !plusWrap.current) return
    m.classList.remove('opening', 'up')
    m.style.top = m.style.bottom = ''
    void m.offsetWidth
    const r = plusBtn.current.getBoundingClientRect()
    const h = m.offsetHeight
    // the enterprise chat's menu always opens above +; ours below unless the window runs out
    if (cp || innerHeight - r.bottom < h + 20) m.classList.add('up')
    const want = m.classList.contains('up') ? r.top - 8 - h : r.bottom + 8
    const fit = Math.max(12, Math.min(want, innerHeight - 12 - h))
    m.style.bottom = 'auto'
    m.style.top = `${Math.round(fit - plusWrap.current.getBoundingClientRect().top)}px`
    m.classList.add('opening')
  }, [plusOpen, cp])

  useLayoutEffect(() => {
    const m = mdlMenu.current
    if (!mdlOpen || !m || !mdlBtn.current) return
    m.classList.remove('opening', 'up')
    void m.offsetWidth
    if (innerHeight - mdlBtn.current.getBoundingClientRect().bottom < m.offsetHeight + 20) m.classList.add('up')
    m.classList.add('opening')
  }, [mdlOpen])

  const focusEnd = () =>
    requestAnimationFrame(() => {
      const b = box.current
      if (!b) return
      b.focus()
      b.setSelectionRange(b.value.length, b.value.length)
    })

  /* several colleagues or skills stack; only one thing can be under construction */
  const addPill = (p: Pill) => {
    setPills((ps) => ps.filter((x) => !(x.kind === p.kind && (p.kind === 'what' || x.label === p.label))).concat(p))
    focusEnd()
  }
  const removePill = (p: Pill) => {
    if (p.kind === 'src' && p.key) setSrcs((s) => ({ ...s, [p.key!]: false }))
    else setPills((ps) => ps.filter((x) => x !== p))
    box.current?.focus()
  }
  const pick = (kind: Cascade | 'who', name: string) => {
    if (kind === 'skills') addPill({ kind: 'skill', icon: 'skills', label: name, hint: HINTS.skill })
    else if (kind === 'projects') addPill({ kind: 'where', icon: 'project', label: name, hint: HINTS.where })
    else addPill({ kind: 'who', label: name, hint: HINTS.who, tint: AGENTS.find((a) => a.label === name)?.tint })
  }

  // the hidden pickers, opened from the + menu
  const pickFiles = () => {
    setPlusOpen(false)
    fileIn.current?.click()
  }
  const pickFolder = () => {
    setPlusOpen(false)
    folderIn.current?.click()
  }

  const submit = () => {
    const t = text.trim()
    if (!t && !sorted.length && !(cp && files.files.length)) return
    if (cp && files.held) {
      toast(files.held === 'uploading' ? 'Wait for the files to finish uploading.' : 'Remove or retry the files that failed to upload.')
      return
    }
    // a skill picked with "/" is no word in the line: it rides by its id, and its "/name" leads the
    // words (chat-thread.ask.r.pills-are-flattened-into-the-text, r.a-picked-skill-is-loaded)
    const skillChips = sorted.filter((p) => p.skillId)
    const skillIds = skillChips.map((p) => p.skillId!)
    const extra: ComposerExtra | undefined = cp
      ? {
          // the order the box shows them, pictures first, as the enterprise chat's do
          ...(files.attachments.length ? { attachments: platformOrder(imagesFirst(files.attachments, (x) => x.mimeType.startsWith('image/'))) } : {}),
          ...(defaultToolsOf(tools) ? { defaultTools: defaultToolsOf(tools)! } : {}),
          ...(skillIds.length ? { skillIds } : {}),
        }
      : undefined
    const words = [...skillChips.map((p) => p.label), t].filter(Boolean).join(' ')
    const line = sorted.filter((p) => !p.skillId)
    const m = line.length ? line.map((p) => p.label).join(' · ') : null
    const sent = onSend(m ? `${m} — ${words}` : words, extra)
    if (sent === false) return
    // a send that fails after leaving puts the draft back, unless something new was typed
    if (sent instanceof Promise)
      void sent.then((ok) => {
        if (ok === false) setText((now) => now || t)
      })
    // the files went with it; the tools stay on, as there
    if (cp) files.clear()
    setText('')
    setPills([])
    setSrcs({ web: false, deep: false })
    setTok(null)
  }

  /* @ for an agent (when AGENTS_IN_CHAT), / for a skill: the trigger only counts at the start of a word */
  type TokItem = { n: string; bot?: boolean; tint?: string; id?: string; d?: string }
  const tokItems = (kind: 'who' | 'skill', q: string): TokItem[] => {
    const all: TokItem[] =
      kind === 'who'
        ? [{ n: 'Assistant', bot: true }, ...AGENTS.map((a) => ({ n: a.label, tint: a.tint }))]
        : cp
          ? (agentSkills.data ?? []).map((s) => ({ n: s.name, id: s.id, d: s.description }))
          : SKILLS.map((n) => ({ n }))
    const s = q.trim().toLowerCase()
    return all.filter((x) => !s || x.n.toLowerCase().includes(s))
  }
  const scan = (value: string, caret: number) => {
    const m = (AGENTS_IN_CHAT ? /(^|\s)([@/])([^@/\s]{0,24})$/ : /(^|\s)(\/)([^@/\s]{0,24})$/).exec(value.slice(0, caret))
    if (!m) return setTok(null)
    setTok({ kind: m[2] === '@' ? 'who' : 'skill', from: caret - m[2]!.length - m[3]!.length, q: m[3]!, act: 0 })
  }
  const tokChoose = (item: TokItem) => {
    if (!tok || !box.current) return
    setText(text.slice(0, tok.from) + text.slice(box.current.selectionStart))
    const name = item.n
    // the agent's skill: one "/name" chip that carries its id (LB-870)
    if (item.id) addPill({ kind: 'skill', icon: 'skills', label: `/${name}`, skillId: item.id, description: item.d })
    else if (name !== 'Assistant') pick(tok.kind === 'who' ? 'agents' : 'skills', name)
    setTok(null)
    focusEnd()
  }
  const tokList = tok ? tokItems(tok.kind, tok.q) : []
  // the agent's skill list said plainly when it is empty or could not be read, and a ring while
  // it loads (LB-870); the box still sends either way
  const agentSkillLine =
    tok?.kind === 'skill' && cp
      ? agentSkills.isError
        ? 'Skills could not be loaded. You can still send your message.'
        : agentSkills.isPending
          ? AGENT_SKILLS_LOADING
          : !agentSkills.data?.length
            ? 'No skills are offered here.'
            : null
      : null
  // the highlighted skill's description, in a small card beside its row (as the Word add-in's)
  const [tokCard, setTokCard] = useState<{ text: string; top: number } | null>(null)
  const actItem = tok && !agentSkillLine ? tokList[tok.act] : undefined
  const tokScroll = useRef<HTMLDivElement>(null)
  const placeTokCard = () => {
    const d = actItem?.d
    const list = tokScroll.current
    const row = d && list && tok ? list.querySelectorAll<HTMLButtonElement>('button')[tok.act] : undefined
    setTokCard(d && list && row ? { text: d, top: list.offsetTop + row.offsetTop - list.scrollTop } : null)
  }
  // the arrow keys keep the highlighted row in view, and its card beside it
  useLayoutEffect(() => {
    const row = tok ? tokScroll.current?.querySelectorAll<HTMLButtonElement>('button')[tok.act] : undefined
    row?.scrollIntoView?.({ block: 'nearest' })
    placeTokCard()
  }, [actItem?.d, tok?.act, tok?.q]) // eslint-disable-line react-hooks/exhaustive-deps

  const row = (
    icon: IconKey,
    label: string,
    right: ReactNode,
    { key, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { key?: string; 'data-casc'?: string },
  ) => (
    <button key={key} type="button" {...props}>
      <Ic k={icon} />
      <span className="lbl">
        <span className="nmm">{label}</span>
      </span>
      {right}
    </button>
  )

  const cascadeWrap = (kind: Cascade, icon: IconKey, label: string, right: ReactNode) => {
    const open = casc === kind
    const items =
      kind === 'skills'
        ? SKILLS.map((n) => ({ n, mark: null as ReactNode }))
        : kind === 'projects'
          ? PROJECTS.map((n) => ({ n, mark: <Ic k="project" /> }))
          : AGENTS.map((a) => ({ n: a.label, mark: <AgentMark tint={a.tint} /> }))
    const q = cascQuery.trim().toLowerCase()
    const shown = items.filter((it) => !q || it.n.toLowerCase().includes(q))
    return (
      <span
        className="cascwrap"
        onMouseEnter={() => {
          clearTimeout(cascTimer.current)
          if (casc !== kind) {
            setCasc(kind)
            setCascQuery('')
          }
        }}
        onMouseLeave={() => {
          cascTimer.current = setTimeout(() => setCasc((c) => (c === kind ? null : c)), 260)
        }}
      >
        {row(icon, label, right, {
          'data-casc': kind,
          onClick: (e) => {
            e.stopPropagation()
            setCasc(open ? null : kind)
            setCascQuery('')
          },
        })}
        {kind === 'apps' ? (
          <div className="pmc pmc-apps opening" hidden={!open} onClick={(e) => e.stopPropagation()}>
            <div className="pmc-list">
              {apps.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  className={`approw${a.on ? ' on' : ''}`}
                  title={`${a.on ? 'Disconnect' : 'Connect'} ${a.name}`}
                  onClick={() => setApps((xs) => xs.map((x) => (x.id === a.id ? { ...x, on: !x.on } : x)))}
                >
                  <span className="lbl">
                    <span className="nmm">{a.name}</span>
                  </span>
                  {a.on ? <Tick /> : <span className="appstate">Connect</span>}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="pmc opening" hidden={!open} onClick={(e) => e.stopPropagation()}>
            <div className="pmc-find">
              <Find />
              <input
                type="text"
                placeholder={`Search ${kind}…`}
                spellCheck={false}
                value={open ? cascQuery : ''}
                onChange={(e) => setCascQuery(e.target.value)}
              />
            </div>
            <div className="pmc-list">
              {shown.map((it) => (
                <button
                  key={it.n}
                  type="button"
                  onClick={() => {
                    setPlusOpen(false)
                    setCasc(null)
                    pick(kind, it.n)
                  }}
                >
                  {it.mark}
                  <span className="lbl">
                    <span className="nmm">{it.n}</span>
                  </span>
                </button>
              ))}
              {!shown.length && <div className="none">Nothing matches.</div>}
            </div>
          </div>
        )}
      </span>
    )
  }

  const appCount = apps.filter((a) => a.on).length

  return (
    <div className={`ask${mini ? ' ask-mini' : ''}${sorted.length ? ' hasmode' : ''}${cp && files.files.length > 0 && !warned ? ' has-warn' : ''}${className ? ` ${className}` : ''}`}>
      <div className="modebar" hidden={!sorted.length}>
        {sorted.map((p) => (
          // the chip keeps a skill's description on hover (chat-thread.ask.r.slash-opens-the-skill-library);
          // its icon is its own Remove button, named for the chip's label alone and reached by Tab
          // (screen.composer.pill-remove). The box keeps the focus once the chip is gone.
          <span key={`${p.kind}:${p.label}`} className="modechip" title={p.description || `Remove ${p.label}`} onClick={() => removePill(p)}>
            <button
              type="button"
              className="sw"
              aria-label={`Remove ${p.label}`}
              title={`Remove ${p.label}`}
              onClick={(e) => {
                e.stopPropagation()
                removePill(p)
                box.current?.focus()
              }}
            >
              {p.kind === 'who' ? <AgentMark tint={p.tint ?? 'purple'} /> : <Ic k={p.icon ?? 'skills'} on />}
              <Off />
            </button>
            {p.label}
          </span>
        ))}
      </div>
      {cp && files.files.length > 0 && !warned && (
        <div className="cpa-warn" role="note">
          <span>
            {ATTACHMENT_WARNING.split('15 days')[0]}
            <b>15 days</b>
            {ATTACHMENT_WARNING.split('15 days')[1]}
          </span>
          <button type="button" className="cpa-warn-x" aria-label="Dismiss" onClick={() => setWarned(true)}>
            <Off />
          </button>
        </div>
      )}
      {cp && files.files.length > 0 && (
        <div className="cpa-list" aria-label="Attachments">
          {imagesFirst(files.files, (f) => f.type.startsWith('image/')).map((f) => {
            const folder = files.notes[f.name]
            const image = f.type.startsWith('image/')
            const loading = f.status === 'uploading'
            // while it goes up the enterprise chat shows only a spinner where the picture or
            // icon will be, and the file's type under its name (Spacious/CompactMediaItem)
            const failed = f.status === 'error'
            const sub = failed ? 'File upload failed' : folder ? `ZIP · ${folder.note}` : fileTypeName(f.name, f.type)
            return (
              <span key={f.id} className={`cpa-item${image ? ' is-img' : ''}${loading ? ' is-loading' : ''}${f.status === 'error' ? ' is-err' : ''}`} title={failed ? 'Something went wrong while uploading this file. Try again.' : (folder?.skipped ?? f.name)}>
                {image ? (
                  failed ? (
                    <svg className="cpa-noimg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-label="Upload failed"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" /></svg>
                  ) : loading || !f.previewUrl ? <Ring label="Uploading" className="cpa-ring" /> : <img className="cpa-thumb" src={f.previewUrl} alt={f.name} />
                ) : (
                  <>
                    <span className="cpa-ic">
                      {loading ? <Ring label="Uploading" className="cpa-ring" /> : <img src={fileGlyph(f.name, f.type)} alt="" />}
                    </span>
                    <span className="cpa-txt">
                      <span className="cpa-name">{f.name}</span>
                      <span className="cpa-sub">{sub}</span>
                    </span>
                  </>
                )}
                {failed && <span className="cpa-bang" aria-hidden="true">!</span>}
                <button type="button" className="cpa-btn cpa-x" aria-label={`Remove ${f.name}`} title="Remove item" onClick={() => files.remove(f.id)}>
                  <Off />
                </button>
              </span>
            )
          })}
        </div>
      )}
      <textarea
        ref={box}
        rows={rows ?? (mini ? 1 : 2)}
        aria-label={ariaLabel}
        className={drafted ? 'dict-drafting' : undefined}
        placeholder={dictation.listening ? 'Listening...' : (hinted?.hint ?? placeholder)}
        value={text}
        onScroll={(e) => {
          if (mirror.current) mirror.current.scrollTop = e.currentTarget.scrollTop
        }}
        onChange={(e) => {
          if (dictation.listening && take.current) {
            const t = typedDuringTake(textNow.current, e.target.value, e.target.selectionStart, take.current, draftNow.current)
            take.current = t.take
            setDraft(t.draft)
          }
          setText(e.target.value)
          scan(e.target.value, e.target.selectionStart)
        }}
        onBlur={() => setTimeout(() => setTok(null), 120)}
        onKeyDown={(e) => {
          // while recording, Esc cancels and Enter is Done: nothing is sent
          if (dictation.listening && (e.key === 'Escape' || (e.key === 'Enter' && !e.shiftKey))) {
            e.preventDefault()
            e.stopPropagation()
            if (e.key === 'Escape') cancelDictation()
            else acceptDictation()
            return
          }
          if (tok && tokList.length) {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault()
              const n = tokList.length
              setTok({ ...tok, act: (tok.act + (e.key === 'ArrowDown' ? 1 : n - 1)) % n })
              return
            }
            if (e.key === 'Enter' || e.key === 'Tab') {
              e.preventDefault()
              tokChoose(tokList[tok.act]!)
              return
            }
          }
          if (tok && e.key === 'Escape') {
            e.stopPropagation()
            setTok(null)
            return
          }
          /* backspace at the very start eats the last pill */
          if (e.key === 'Backspace' && sorted.length && e.currentTarget.selectionStart === 0 && e.currentTarget.selectionEnd === 0) {
            e.preventDefault()
            removePill(sorted[sorted.length - 1]!)
            return
          }
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            submit()
          }
        }}
      />
      {drafted && (
        <div className="dict-mirror" ref={mirror} aria-hidden="true">
          {drafted[0]}
          <span className="dict-draft">{drafted[1]}</span>
          {drafted[2]}
          {'\u200B'}
        </div>
      )}
      <div className="askbar">
        <span className="plus" ref={plusWrap}>
          <button
            ref={plusBtn}
            className={`iconbtn${plusOpen ? ' on' : ''}`}
            type="button"
            aria-label={cp ? 'Add attachments' : 'Add'}
            title={cp ? (offered.length ? 'Add files and tools' : 'Add files') : undefined}
            disabled={cp && files.isUploading}
            onClick={(e) => {
              e.stopPropagation()
              setMdlOpen(false)
              setCasc(null)
              setPlusOpen((o) => !o)
            }}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
          {cp && (
            <>
              <input
                ref={fileIn}
                type="file"
                multiple
                accept={ACCEPT}
                hidden
                onChange={(e) => {
                  if (e.target.files?.length) files.addFiles(e.target.files)
                  e.target.value = ''
                }}
              />
              <input
                ref={(el) => {
                  folderIn.current = el
                  el?.setAttribute('webkitdirectory', '')
                  el?.setAttribute('directory', '')
                }}
                type="file"
                multiple
                hidden
                onChange={(e) => {
                  if (e.target.files?.length) void files.addFolder(e.target.files)
                  e.target.value = ''
                }}
              />
            </>
          )}
          {cp && spOpen && sp.baseUrl && (
            <SharePointPicker
              baseUrl={sp.baseUrl}
              maximumCount={files.slotsLeft}
              attachedCount={files.files.length}
              getAccessToken={sp.refetchToken}
              onFiles={files.addFiles}
              onClose={() => setSpOpen(false)}
            />
          )}
          <div className={`plusmenu${cp ? ' cpa-menu' : ''}`} ref={menuEl} hidden={!plusOpen} onClick={(e) => e.stopPropagation()}>
            {cp ? (
              <>
                {row('attach', 'Add photos & files', null, {
                  disabled: files.slotsLeft <= 0,
                  onClick: pickFiles,
                })}
                {row('folderup', 'Upload folder', null, {
                  disabled: files.slotsLeft <= 0,
                  onClick: pickFolder,
                })}
                {/* the organization's SharePoint (dec.2026-11-16.connector-levels): Connect SharePoint opens Settings › Connectors */}
                <button
                  type="button"
                  disabled={sp.row === 'loading' || sp.row === 'unavailable' || sp.row === 'misconfigured' || (sp.row === 'add' && files.slotsLeft <= 0)}
                  onClick={() => {
                    setPlusOpen(false)
                    if (sp.row === 'connect') sp.connect()
                    else if (sp.row === 'add') setSpOpen(true)
                  }}
                >
                  <MsLogo />
                  <span className="lbl">
                    <span className="nmm">{SHAREPOINT_ROW_TEXT[sp.row]}</span>
                  </span>
                  {sp.row === 'loading' && <Ring className="sp-row-spin" />}
                </button>
                {offered.length > 0 && <div className="cpa-rule" />}
                {offered.map((k) =>
                  row(TOOL_ICON[k], TOOL_LABEL[k].menu, <Tick />, {
                    key: k,
                    className: tools.has(k) ? 'on' : '',
                    'aria-pressed': tools.has(k),
                    onClick: () => {
                      setPlusOpen(false)
                      setTools((now) => {
                        const next = new Set(now)
                        if (next.has(k)) next.delete(k)
                        else next.add(k)
                        return next
                      })
                    },
                  }),
                )}
              </>
            ) : (
            <>
            {row('upload', 'Upload file', null, {
              onClick: () => {
                setPlusOpen(false)
                toast('File upload comes with the Vault, in a later phase.')
              },
            })}
            {(['web', 'deep'] as const).map((k) =>
              row(k, SRC_LABEL[k], <Tick />, {
                key: k,
                className: srcs[k] ? 'on' : '',
                onClick: () => setSrcs((s) => ({ ...s, [k]: !s[k] })),
              }),
            )}
            {cascadeWrap('apps', 'artifact', 'Apps', (
              <>
                <span className="cnt">{appCount ? `${appCount} connected` : ''}</span>
                <Arw />
              </>
            ))}
            <div className="sec">Use</div>
            {cascadeWrap('skills', 'skills', 'Skills', <Arw />)}
            {AGENTS_IN_CHAT && cascadeWrap('agents', 'agents', 'Agents', <Arw />)}
            {cascadeWrap('projects', 'project', 'Projects', <Arw />)}
            <div className="sec">Create</div>
            {CREATE.map((c) =>
              row(c.i, c.c, null, {
                key: c.c,
                onClick: () => {
                  setPlusOpen(false)
                  addPill({ kind: 'what', icon: c.i, label: `Create ${c.c.toLowerCase()}`, hint: c.hint })
                },
              }),
            )}
            </>
            )}
          </div>
        </span>
        <span className="srcchips">
          {cp &&
            [...tools].filter((k) => offered.includes(k)).map((k) => (
              <button
                key={k}
                type="button"
                className="cpa-pill"
                aria-label={`Remove ${TOOL_LABEL[k].menu}`}
                title={TOOL_LABEL[k].menu}
                // as ToolPill: removing a pill leaves the text box focused
                onMouseDown={(e) => e.preventDefault()}
                onClick={() =>
                  setTools((now) => {
                    const next = new Set(now)
                    next.delete(k)
                    return next
                  })
                }
              >
                <span className="sw">
                  <Ic k={TOOL_ICON[k]} on />
                  <Off />
                </span>
                {TOOL_LABEL[k].pill}
              </button>
            ))}
        </span>
        {!noModel && <div className="mdl">
          <button
            ref={mdlBtn}
            className={`mdlbtn${mdlOpen ? ' on' : ''}`}
            type="button"
            aria-haspopup="menu"
            aria-expanded={mdlOpen}
            onClick={(e) => {
              e.stopPropagation()
              setPlusOpen(false)
              setMdlOpen((o) => !o)
            }}
          >
            <span className="mdlname">{MODELS.find((m) => m.id === model)!.n}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          <div className="mdlmenu" role="menu" ref={mdlMenu} hidden={!mdlOpen} onClick={(e) => e.stopPropagation()}>
            {MODELS.map((m) => (
              <button
                key={m.id}
                type="button"
                role="menuitemradio"
                aria-checked={model === m.id}
                className={model === m.id ? 'on' : ''}
                onClick={() => {
                  setModel(m.id)
                  setMdlOpen(false)
                }}
              >
                <span>
                  <span className="nmm">{m.n}</span>
                  <span className="dsc">{m.d}</span>
                </span>
                <Tick size={19} w={2.6} />
              </button>
            ))}
          </div>
        </div>}
        {generating && onStop ? (
          <button className="send send-stop" type="button" aria-label="Stop" title="Stop" onClick={onStop}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" fill="currentColor" />
            </svg>
          </button>
        ) : (
          <>
          {cp && dictation.listening ? (
            <DictationRecordingControls onCancel={cancelDictation} onAccept={acceptDictation} failed={failed} />
          ) : cp && DICTATION && dictation.supported && (
            <span className="dict-anchor">
            {dictation.problem && <MicrophoneProblemPopover problem={dictation.problem} onDismiss={dictation.dismissProblem} />}
            <button
              className="iconbtn cpa-mic"
              type="button"
              aria-label="Dictate"
              title="Dictate"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                e.stopPropagation()
                startDictation()
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="3" width="6" height="11" rx="3" />
                <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
              </svg>
            </button>
            </span>
          )}
          {/* the enterprise chat shows send only once there is something to send, and never
              while recording; elsewhere it always stands */}
          {(!cp || ((keepSend || canSend) && !dictation.listening)) && (
            <button className="send" type="button" aria-label="Send message" title={cp ? 'Send message' : undefined} disabled={!canSend || (cp && !!files.held)} onClick={submit}>
              <SendArrow />
            </button>
          )}
          </>
        )}
      </div>
      <div className="tokmenu opening" hidden={!tok}>
        {tok?.kind === 'skill' && <div className="hd">Skills</div>}
        {agentSkillLine === AGENT_SKILLS_LOADING ? (
          <RingNote label={agentSkillLine} />
        ) : agentSkillLine ? (
          <div className="none" role="status">
            {agentSkillLine}
          </div>
        ) : tokList.length ? (
          <div className="toklist" ref={tokScroll} onScroll={placeTokCard}>
          {tokList.map((x, i) => (
            <button
              key={x.id ?? x.n}
              type="button"
              className={i === tok!.act ? 'act' : ''}
              // the mouse over a row makes it the one: one highlight, as the arrow keys move it (LB-870)
              onMouseMove={() => tok && tok.act !== i && setTok({ ...tok, act: i })}
              onMouseDown={(e) => {
                e.preventDefault()
                tokChoose(x)
              }}
            >
              {x.bot ? (
                <span className="tokface tokbot">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 4.5c.57 4.2 3.28 6.93 7.5 7.5-4.22.57-6.93 3.28-7.5 7.5-.57-4.2-3.28-6.93-7.5-7.5 4.22-.57 6.93-3.28 7.5-7.5z" />
                  </svg>
                </span>
              ) : x.tint ? (
                <AgentMark tint={x.tint} />
              ) : null}
              <span className="lbl">
                <span className="nmm">{x.n}</span>
              </span>
            </button>
          ))}
          </div>
        ) : (
          <div className="none">Nothing matches.</div>
        )}
        {tokCard && (
          <div className="tokcard" role="tooltip" style={{ top: tokCard.top }}>
            <span>{tokCard.text}</span>
          </div>
        )}
      </div>
    </div>
  )
}
