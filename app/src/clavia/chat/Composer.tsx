// The composer, ported from the reference's composer.js: the ask box with its bar — Add, Tag,
// Improve Prompt, a gap, Dictate and Send, in that order (feat.chat-composer) — the + menu (sources
// that stay ticked, Skills / Projects that cascade into a searchable panel, and things it can make),
// pills that ride in the box, @ to tag a person or a resource and / for a skill. Home uses the full
// box; a thread uses the `mini` box docked under it.
//
// Given `copilot` (an agent answers here), the + menu is the enterprise chat's instead
// (request-2026-10-31-composer-plus-menu): Upload files and Upload folder, which go
// up at once and ride on the message; Deep Research, which stays on as a pill beside + until
// taken off; and Add from SharePoint, on the organization's connection. Each row shows as there: only when the
// agent offers it, or the tenant has what it needs. Only those four of its rows are wanted here
// (Harshal Kotti, 2026-10-31).
import { Fragment, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { SendArrow } from '@/clavia/icons'
import { SEED_PROJECTS } from '@/clavia/data/projects'
import { useComposerAttachments } from '@/clavia/chat/useComposerAttachments'
import { useSharePoint } from '@/clavia/chat/useSharePoint'
import { useCloudDrives } from '@/clavia/chat/useCloudDrives'
import CloudFilePicker, { CloudMenuRows, SubChevron } from '@/clavia/chat/CloudFilePicker'
import DriveSubmenu from '@/clavia/chat/DriveSubmenu'
import { reducedMotion } from '@/clavia/chat/motion'
import { DRIVE_ROWS_ENABLED, cloudRowHasSub, createModeHint, createModeLabel, createRowsFor, createTypeOf, opensSub, sharePointRowHasSub, withCreateMode, type CreateMark } from '@/data/plusMenu'
import { CLOUD_NAME, type CloudApp } from '@/data/cloudDrives'
import { fileMarkSvg } from '@/clavia/chat/input/fileMarks'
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
import { SHAREPOINT_ROW_TEXT, SHAREPOINT_TEXT } from '@/data/sharePoint'
import {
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
import { useAgentCreateTools, useAgentSkills, useAgentStandardTools } from '@/data/composerPlatform'
import '@/clavia/chat/composer-plus.css'
import '@/clavia/chat/chat-input.css'
import Ring, { RingNote } from '@/clavia/shared/Ring'
import {
  IMPROVE_ALREADY,
  IMPROVE_CANNOT,
  IMPROVE_DICTATING,
  IMPROVE_EMPTY,
  IMPROVE_FAILED,
  improveSources,
  useImprovePrompt,
  type ImproveSurface,
} from '@/data/improvePrompt'
import { useComposerEvent } from '@/data/composerEvents'
import RepositoryPicker from '@/clavia/chat/RepositoryPicker'
import SourcePicker, { TagKindIcon } from '@/clavia/chat/SourcePicker'
import { initialsOf, PickIcon } from '@/clavia/chat/input/kindMarks'
import RichInput, { type RichInputHandle } from '@/clavia/chat/input/RichInput'
import SaveAsPrompt from '@/clavia/chat/prompts/SaveAsPrompt'
import ContextChips from '@/clavia/chat/input/ContextChips'
import { chipTarget, chipsFrom } from '@/clavia/chat/input/chipsFrom'
import { atTrigger, editPlain, fromPlain, mentionsOf, plainText, replaceRange, sendText, slashTrigger } from '@/clavia/chat/input/richDoc'
import { atShutsOnNoMatch, atStaysShut, menuLoading, tokStillAt, type AtShut } from '@/clavia/chat/input/atMenu'
import { fromImproveText, toImproveInput } from '@/clavia/chat/input/improveWire'
import { textareaBox, type TextBox } from '@/clavia/chat/input/textBox'
import type { Doc, Mention } from '@/clavia/chat/input/types'
import { tagMenu, tagMentions, useTagSources, type TagItem } from '@/clavia/chat/tagSources'
import { useTagWait } from '@/clavia/chat/tagWait'
import { useRepositoryToChat } from '@/clavia/chat/useRepositoryToChat'
import PromptLibrary from '@/clavia/chat/prompts/PromptLibrary'
import ModelPicker from '@/clavia/chat/ModelPicker'
import { useChatModelPick } from '@/data/chatModels'
import { modelIdForSend } from '@/data/modelPick'
import { useSaveOffer } from '@/clavia/chat/prompts/SaveOffer'
import { usePromptFill } from '@/clavia/chat/prompts/usePromptFill'
import { composerEventsFor, setPromptEventSink } from '@/data/prompts'
import { TruncatedText } from '@/clavia/shared/TruncatedText'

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
  repo: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z"/><path d="M4 9.5h16M9 13.5h6"/>',
  person: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.2-3.3 3.9-5 7-5s5.8 1.7 7 5"/>',
  at: '<circle cx="12" cy="12" r="3.6"/><path d="M15.6 12v1.4a2.6 2.6 0 0 0 5.2 0V12a8.8 8.8 0 1 0-3.4 6.9"/>',
  pencil: '<path d="M4.5 19.5l1-4.2L15.8 5a2 2 0 0 1 2.9 0l.3.3a2 2 0 0 1 0 2.9L8.7 18.5z"/><path d="M13.8 7l3.2 3.2"/>',
  // the chat input prototype's own marks (prototype/chat-input-v1, LB-1562)
  uploadFiles: '<path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13"/>',
  folder: '<path d="M3.5 7.5V17a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V9.5a2 2 0 0 0-2-2h-6.3L10.4 5H5.5a2 2 0 0 0-2 2.5Z"/><path d="M12 16v-5M9.5 13.5 12 11l2.5 2.5"/>',
  repository: '<rect x="3.5" y="4.5" width="17" height="5" rx="1.5"/><path d="M5 9.5v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8M10 13.5h4"/>',
  research: '<circle cx="10.5" cy="10.5" r="6"/><path d="m20 20-5.2-5.2M10.5 7.5v6M7.5 10.5h6"/>',
  context: '<circle cx="12" cy="12" r="3.1"/><path d="M15.1 9.2v3.6a2.3 2.3 0 0 0 4.6 0V12a7.7 7.7 0 1 0-3.2 6.25"/>',
  improve: '<path d="M4 6.5h11M4 11h6M4 15.5h4"/><path d="M16.8 10.2c.4 2.9 1.5 4 4.4 4.4-2.9.4-4 1.5-4.4 4.4-.4-2.9-1.5-4-4.4-4.4 2.9-.4 4-1.5 4.4-4.4Z"/>',
} as const
/** the Add menu's mark for a tool (the pill keeps its own) */
const TOOL_MENU_ICON: Record<ComposerTool, IconKey> = { webSearch: 'web', deepResearch: 'research' }

/**
 * Dictation in the chat boxes: on, the mic before Send as the chat input prototype draws it
 * (proto:chat-input-v1/chat-input.html "aria-label=\"Dictate\""). Harshal Kotti turned it on on
 * 2026-12-01, taking the privacy call that held it off: the audio goes to the browser's own speech
 * service (feat.chat-composer.scope.dictation). Where the browser has none, there is no mic.
 */
const DICTATION = true

/** what a screen reader hears while the agent's skills load: a ring is drawn, not the words */
const AGENT_SKILLS_LOADING = 'Loading skills…'

/** SharePoint's mark, as the chat input prototype's Add menu draws it. */
const SpLogo = () => (
  <svg className="ic ms" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="9.3" cy="7.1" r="4.6" fill="#036C70" />
    <circle cx="15.1" cy="12.1" r="4.9" fill="#1A9BA1" />
    <circle cx="10.2" cy="17.6" r="3.9" fill="#37C6D0" />
    <path d="M4.2 8.4h7.2v9.9H4.2z" fill="#000" opacity=".12" />
    <rect x="1.6" y="7.4" width="9.6" height="9.6" rx="1.2" fill="#03787C" />
    <path d="M8.6 10.3a2.4 2.4 0 0 0-3.4.3c-.5.9.2 1.6 1.1 1.9 1 .4 1.9.9 1.6 1.9-.3.9-1.7 1.2-2.9.5" fill="none" stroke="#fff" strokeWidth="1.05" strokeLinecap="round" />
  </svg>
)
type IconKey = keyof typeof PI

/** A Create row's coloured mark, the prototype's FT(kind) (input/fileMarks.ts). */
function CreateMarkIc({ mark }: { mark: CreateMark }) {
  const uid = useId()
  // the prototype's own fixed drawings, never user text
  return <span className="fti" dangerouslySetInnerHTML={{ __html: fileMarkSvg(mark, 16, uid) }} />
}

/**
 * New Chat's Create mode (chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section), as
 * the "Create image" mode Harshal Kotti gave as the look: the kind's own mark and its words in the
 * link colour, no border, no background. It rides IN the text line at its start, so typed words
 * continue after the words and wrapped lines run under them (LB-1750); the room it takes is measured
 * from the tag itself (MODE_GAP below). The whole of it is the Remove button; pointed at or focused,
 * the mark turns into an x.
 */
function CreateMode({ mark, label, onRemove }: { mark: CreateMark; label: string; onRemove: () => void }) {
  return (
    <button
      type="button"
      className="ci-mode"
      aria-label={`Remove ${label}`}
      // as a chip's Remove: the text box keeps the focus
      onMouseDown={(e) => e.preventDefault()}
      onClick={(e) => {
        e.stopPropagation()
        onRemove()
      }}
    >
      <span className="ci-mode-ic" aria-hidden="true">
        <CreateMarkIc mark={mark} />
        <svg className="ci-mode-x" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
          <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
        </svg>
      </span>
      <span className="ci-mode-t">{label}</span>
    </button>
  )
}

const Ic = ({ k, on, w = 1.7 }: { k: IconKey; on?: boolean; w?: number }) => (
  <svg
    className={`ic${on ? ' on' : ''}`}
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={w}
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
// The model picker and the Apps menu came out with the new bar (dec.2026-11-28.the-new-composer-replaces-the-old-one).

const CREATE: { c: string; i: IconKey; hint: string }[] = [
  { c: 'Document', i: 'doc', hint: 'A document about what? Say the subject and who reads it.' },
  { c: 'Presentation', i: 'deck', hint: 'A deck about what? Say the subject and who is in the room.' },
  { c: 'Sheet', i: 'sheet', hint: 'A sheet of what? Say the numbers and the period they cover.' },
  { c: 'App', i: 'artifact', hint: 'An app that does what? Say who uses it and what they need from it.' },
  { c: 'Routine', i: 'routine', hint: 'What should it watch or write, and when should it run?' },
]

type PillKind = 'what' | 'who' | 'skill' | 'where' | 'tag' | 'src'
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
  /** a thing to make, from New Chat's Create rows: its coloured mark (input/fileMarks.ts) */
  create?: CreateMark
  /** a tag's own id, so two things of one name stay two chips */
  tagId?: string
  /** when it was added, so Backspace takes off the newest chip of any kind */
  seq?: number
}
/* a fixed reading order, so the row does not reshuffle as you pick things */
const ORDER: Record<PillKind, number> = { what: 0, who: 1, skill: 2, where: 3, tag: 4, src: 5 }
const HINTS = { skill: 'On what? Attach the document, or describe it.', where: 'What about it?', who: 'What do you need from them?' }
const SRC_LABEL = { web: 'Web search', deep: 'Deep research' } as const

type Cascade = 'skills' | 'agents' | 'projects'

/** A rewrite cross-fades in (r.improve-prompt-is-never-dead-and-says-why), timed as the prototype's
 *  runImprove (prototype/chat-input-v1): the old words fade out over 240ms, then the new ones fade in
 *  under a one-off sweep, which is cleared 1300ms after they land. */
const IMPROVE_OUT_MS = 240
const IMPROVE_LAND_MS = 1300
/** px: the least height an @ or / menu pinned near the window's foot keeps, its search line, a few rows and View all */
const TOK_MENU_MIN = 180
/** px: the clear space between New Chat's Create tag and the words typed right after it (LB-1750) */
const MODE_GAP = 8

/**
 * The copilot box's floor for a number of text lines: its 26px line (input/rich-input.css) times the
 * lines, plus the 4px under them. The empty New Chat box is one line with the buttons row under it
 * (dec.2026-11-29.new-chat-box-holds-one-line, LB-1642); a host that wants it taller says how many rows.
 */
const richFloor = (lines: number) => 26 * lines + 4
/** px: New Chat's empty home box floor, the prototype's two lines (#ta.cetx min-height 52px), so the
 *  empty box measures the prototype's 113px (Harshal Kotti 2026-12-01; supersedes the one-line floor) */
const HOME_FLOOR = 52

/** The caret's place inside a textarea, read off a copy of it (the @ menu opens there). */
function caretPoint(el: HTMLTextAreaElement, at: number): { top: number; left: number; line: number } {
  const cs = getComputedStyle(el)
  const copy = document.createElement('div')
  for (const k of ['font', 'letterSpacing', 'lineHeight', 'padding', 'borderWidth', 'borderStyle', 'boxSizing', 'textTransform', 'wordSpacing', 'tabSize', 'textIndent'] as const)
    (copy.style as unknown as Record<string, string>)[k] = cs[k] as string
  Object.assign(copy.style, { position: 'absolute', visibility: 'hidden', whiteSpace: 'pre-wrap', overflowWrap: 'break-word', width: `${el.clientWidth}px`, top: '0', left: '-9999px' })
  copy.textContent = el.value.slice(0, at)
  const mark = document.createElement('span')
  mark.textContent = '\u200B'
  copy.appendChild(mark)
  document.body.appendChild(copy)
  const p = { top: mark.offsetTop - el.scrollTop, left: mark.offsetLeft, line: parseFloat(cs.lineHeight) || 20 }
  copy.remove()
  return p
}

export default function Composer({
  mini = false,
  className = '',
  initialText = '',
  rows,
  placeholder,
  ariaLabel,
  onSend,
  generating = false,
  onStop,
  copilot,
  caseId,
  surface,
  modelPicker = false,
  keepTools,
}: {
  mini?: boolean
  /** No longer read: the bar has no model picker (dec.2026-11-28.the-new-composer-replaces-the-old-one). */
  noModel?: boolean
  /** No longer read: Send always stands, greyed while there is nothing to send. */
  keepSend?: boolean
  className?: string
  /**
   * Words the box starts holding, as the textarea's `rows` sets its starting height. Read once, when
   * the box mounts: a host that wants the box to hold something else gives it a new `key`, as the
   * review table's chat does when it opens beside a document
   * (feat.review-table-chat "Ask about this document (⌘J)": "About <document>: ").
   */
  initialText?: string
  /** The box's starting height in text lines, the textarea's and the copilot box's alike; defaults to
   *  one line (dec.2026-11-29.new-chat-box-holds-one-line). */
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
  /** the chat this box writes in, once it is saved: its people head the @ menu */
  caseId?: string
  /** where this box is drawn, sent with Improve Prompt and the metrics; a box with none (the
   *  Projects ask box) sends no metrics, and Improve Prompt counts it a new chat */
  surface?: ImproveSurface
  /** New Chat: the model picker at the right of the row under the box (LB-1562); its pick goes with
   *  each send as `modelId`, Auto sends none */
  modelPicker?: boolean
  /**
   * A screen whose send replaces this box with another (Submit with AI's opening becomes the docked
   * box) passes one holder so a tick set here is still on in the box that takes the next message:
   * the book keeps a tick on after a send
   * (chat-thread.ask.r.pills-are-flattened-into-the-text, LB-1764). Left out, the box owns its own.
   */
  keepTools?: { current: ReadonlySet<ComposerTool> }
}) {
  // what the box holds: words, and where an agent answers the pills inside them (input/richDoc.ts).
  // The doc is the one truth, so a pill is the item that was put there, wherever its words go; the
  // plain text (a pill as `@<label>`) is read from it for everything that reads words
  const [doc, setDoc] = useState<Doc>(() => (initialText ? fromPlain(initialText) : []))
  const text = useMemo(() => plainText(doc), [doc])
  // an edit made on the words alone keeps the pills it did not touch, by place, never by label
  const setText = useCallback((next: string) => setDoc((d) => editPlain(d, next)), [])
  // words that replace the box (a prompt from the library) carry no pills
  const replaceText = useCallback((next: string) => setDoc(fromPlain(next)), [])
  const [pills, setPills] = useState<Pill[]>([])
  const [srcs, setSrcs] = useState({ web: false, deep: false })
  // the order chips arrived in, pills, sources and files alike: Backspace at the start takes off the
  // one added last (dec.2026-11-29.backspace-takes-off-the-chip-added-last)
  const seq = useRef(0)
  const srcAt = useRef<Partial<Record<'web' | 'deep', number>>>({})
  const fileAt = useRef(new Map<string, number>())
  const toolAt = useRef(new Map<ComposerTool, number>())
  const [plusOpen, setPlusOpen] = useState(false)
  const [casc, setCasc] = useState<Cascade | null>(null)
  const [cascQuery, setCascQuery] = useState('')
  const [tok, setTok] = useState<{ kind: 'tag' | 'skill'; from: number; q: string; act: number } | null>(null)
  const [tokAt, setTokAt] = useState<{ top: number; left: number; maxHeight?: number } | null>(null)
  const [repoOpen, setRepoOpen] = useState(false)
  const [sourcesOpen, setSourcesOpen] = useState(false)
  // Improve Prompt (chat-thread.improve-an-ask): working, then landed; what the person wrote, for Cmd+Z
  const [improving, setImproving] = useState(false)
  // the cross-fade: 'out' while the old words fade, 'in' while the rewrite fades in under its sweep
  const [landed, setLanded] = useState<'' | 'out' | 'in'>('')
  const landTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(landTimer.current), [])
  const [shake, setShake] = useState(0)
  const [landings, setLandings] = useState(0)
  const improvedText = useRef<string | null>(null)
  const beforeImprove = useRef<Doc | null>(null)
  // the press whose answer is awaited; a late answer, or one for a box that is gone, is dropped
  const improveRun = useRef(0)
  useEffect(() => () => void (improveRun.current += 1), [])
  const runImprove = useImprovePrompt()
  const sendEvent = useComposerEvent()
  const track: typeof sendEvent = useCallback((...a) => void (surface && sendEvent(...a)), [surface, sendEvent])
  // the prompt library's events go out through the same sender, from a box that sends metrics
  useEffect(() => {
    if (surface) setPromptEventSink((e, detail) => composerEventsFor(e, detail).forEach((name) => sendEvent(name, detail)))
  }, [surface, sendEvent])

  // the box: a <textarea>, or, where an agent answers, the prototype's box with its pills inside
  // the text (prototype/chat-input-v1, LB-1562). Both are a TextBox in plain-text offsets
  const box = useRef<TextBox | null>(null)
  const rich = useRef<RichInputHandle>(null)
  // the doc and the open menu as of now, for the copilot box's caret moves, which can land before
  // the next render
  const docNow = useRef(doc)
  docNow.current = doc
  const tokNow = useRef(tok)
  tokNow.current = tok
  // where the @ was when its menu's View all opened the sources window: the picks go there
  const pickAt = useRef<number | null>(null)
  // the @ the menu closed on for matching nothing after a space, and the words the last @ read was
  // asked for (input/atMenu.ts, LB-1631)
  const atShut = useRef<AtShut | null>(null)
  const atReadFor = useRef<string | null>(null)
  const plusWrap = useRef<HTMLSpanElement>(null)
  const plusBtn = useRef<HTMLButtonElement>(null)
  const menuEl = useRef<HTMLDivElement>(null)
  const tokEl = useRef<HTMLDivElement>(null)
  const cascTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  // the prompt library (chat-thread.use-the-prompt-library): using a prompt fills the box; a sent
  // message may be offered as a prompt under it
  const fillPrompt = usePromptFill(box, replaceText)
  const saveOffer = useSaveOffer()
  // the model picker (LB-1562): Auto unless the person picked a model the tenant still enables; the
  // pick is remembered per person in this browser (data/modelPick.ts) and goes with each send as
  // `modelId`. No models, or a failed read, draws no picker and sends none
  const models = useChatModelPick(modelPicker)

  // the enterprise chat's + menu, when an agent answers here
  const cp = !!copilot
  // New Chat's docked box, as the prototype's (LB-1562): the box holds the words, the mic and Send;
  // Add and Improve Prompt stand on the row under it beside Prompts and the model, and Tag is
  // reached by typing @
  const dockRow = cp && mini && modelPicker
  // uploads and stored copies (Repository, cloud drives) are one list of chips
  const files = useComposerAttachments()
  useEffect(() => {
    for (const f of files.files) if (!fileAt.current.has(f.id)) fileAt.current.set(f.id, ++seq.current)
  }, [files.files])
  const offered = toolsOffered(useAgentStandardTools(copilot?.agentId))
  // where an agent answers, "/" lists the agent's own skills (LB-870,
  // chat-thread.ask.r.slash-opens-the-skill-library); elsewhere (the Projects ask box) the written list stays
  const agentSkills = useAgentSkills(copilot?.agentId)
  // a tick stays on after the message has gone (chat-thread.ask.r.pills-are-flattened-into-the-text):
  // a box that hands the next message to another box (Submit with AI's opening) starts from the
  // holder's set and keeps it current, so the next box draws the same chip and sends the same tool
  const [tools, setTools] = useState<ReadonlySet<ComposerTool>>(() => keepTools?.current ?? new Set())
  useEffect(() => {
    if (keepTools) keepTools.current = tools
  }, [keepTools, tools])
  const [warned, setWarned] = useState(false)
  // the four drive rows are off until the connectors are supported, so nothing reads a connection
  // from this menu (dec.2026-12-01.the-drive-rows-are-plain-names-and-off)
  const sp = useSharePoint(DRIVE_ROWS_ENABLED && cp && plusOpen)
  const [spOpen, setSpOpen] = useState(false)
  const cloud = useCloudDrives(DRIVE_ROWS_ENABLED && cp && plusOpen, files)
  // New Chat's own Add menu (LB-1562; Harshal Kotti, 2026-12-01): a connected drive opens a submenu
  // of its recent files and Browse, and Create rows close the menu; other copilot boxes keep theirs
  const newChat = cp && modelPicker
  // New Chat's Create rows (LB-1750): only the kinds the answering agent has switched on; while the
  // flags are read, or when the read fails, every row is kept, and none on leaves the heading out
  const createRows = createRowsFor(useAgentCreateTools(newChat ? copilot?.agentId : undefined))
  const [driveSub, setDriveSub] = useState<{ key: CloudApp | 'sharepoint'; row: HTMLButtonElement; keys: boolean } | null>(null)
  const driveSubNow = useRef(driveSub)
  driveSubNow.current = driveSub
  const driveSubTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const driveSubId = useId()
  // a submenu the keyboard opened, or one holding the focus, is not moved or closed by the pointer
  const driveSubHasKeys = () => {
    const now = driveSubNow.current
    const active = document.activeElement
    return !!now && (now.keys || (!!active && !!document.getElementById(driveSubId)?.contains(active)))
  }
  const openDriveSub = (key: CloudApp | 'sharepoint', row: HTMLButtonElement, keys: boolean) => {
    if (!keys && driveSubHasKeys()) return
    clearTimeout(driveSubTimer.current)
    setDriveSub((now) => (now?.key === key && now.row === row && !keys ? now : { key, row, keys }))
  }
  const leaveDriveSub = () => {
    if (driveSubHasKeys()) return
    clearTimeout(driveSubTimer.current)
    driveSubTimer.current = setTimeout(() => setDriveSub(null), 260)
  }
  // Left or Escape in the submenu: it closes, and the focus goes back to its row
  const backFromDriveSub = () => {
    const row = driveSubNow.current?.row
    setDriveSub(null)
    row?.focus({ preventScroll: true })
  }
  useEffect(() => {
    if (!plusOpen) setDriveSub(null)
  }, [plusOpen])
  useEffect(() => () => clearTimeout(driveSubTimer.current), [])
  // every origin lands as the same chip, and several at once say how many
  // (chat-thread.attach-context.r.every-attachment-is-the-same-chip)
  const addMany = (list: FileList | File[]) => {
    // the count is what was taken, not what was handed in: a refused file has its own toast
    const n = files.addFiles(list)
    if (n > 1) toast(`${n} files attached`)
  }
  // a Repository pick is copied into chat storage on the server, then lands as the same chips
  // (chat-thread.attach-context.r.every-attachment-is-the-same-chip)
  const { fetchingRepo, addFromRepository } = useRepositoryToChat(files.addUploaded, () => box.current?.focus())
  // the @ menu's people and resources, read only once it opens, searched by what follows the @
  // (chat-thread.tag-in-an-ask); the Source picker makes its own reads
  // where an agent answers the menu lists no people, so they are neither read nor reported there
  const tagReads = useTagSources(caseId, tok?.kind === 'tag', tok?.kind === 'tag' ? tok.q : '', !cp)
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
      if (b && document.activeElement === b.el) b.setSelectionRange(at, at)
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
  // Tag and the @ menu wait while Improve Prompt runs or dictation records
  // (dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy)
  const tagWait = useTagWait(improving || dictation.listening)
  useEffect(() => {
    if (tagWait.busy) setTok((t) => (t?.kind === 'tag' ? null : t))
  }, [tagWait.busy])
  // a prompt from the library replaces the box, so it waits for Improve Prompt's answer
  const takePrompt = (body: string) => {
    if (improving) {
      toast('Wait for Improve to finish.')
      return false
    }
    fillPrompt(body)
    tagWait.clear()
  }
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
      tagWait.clear()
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
  // the grey draft is drawn by a plain-text copy laid over the old textarea; the rich box (pills,
  // New Chat) has no such copy: its words land as typed, as the prototype's mic writes them, since
  // a plain copy over pills draws every word twice, out of line
  const drafted = dictation.listening && !cp ? splitAtDraft(text, draft) : null
  // the copy that draws the draft sits exactly over the text box, scrolled with it
  useLayoutEffect(() => {
    const b = box.current?.el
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
    // the copilot box grows itself, smoothly, as the prototype's does (RichInput)
    const el = cp ? null : box.current?.el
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

  // an outside click closes whatever is open; Escape steps back one level at a time
  // (chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard)
  const cascNow = useRef(casc)
  cascNow.current = casc
  useEffect(() => {
    const close = () => {
      setPlusOpen(false)
      setCasc(null)
      dictation.dismissProblem()
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (cascNow.current) {
        setCasc(null)
        return
      }
      if (driveSubNow.current) {
        const row = driveSubNow.current.row
        setDriveSub(null)
        row.focus({ preventScroll: true })
        return
      }
      if (menuEl.current && !menuEl.current.hidden) {
        setPlusOpen(false)
        plusBtn.current?.focus()
        return
      }
      dictation.dismissProblem()
    }
    document.addEventListener('click', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', esc)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // a menu opens downward; where the window is too short it is pinned to a place that fits and
  // scrolls inside itself, never flipping up (r.every-menu-opens-downward-and-every-list-takes-the-keyboard)
  const placeDown = (m: HTMLElement, anchorTop: number) => {
    m.style.maxHeight = ''
    const h = m.offsetHeight
    const room = innerHeight - 24
    if (h > room) m.style.maxHeight = `${room}px`
    return Math.max(12, Math.min(anchorTop, innerHeight - 12 - Math.min(h, room)))
  }
  // from the docked line at a conversation's foot there is no room below, so the menu sits with its
  // foot just above that line, over the box, and scrolls inside itself when taller than the room
  // (dec.2026-11-29.a-docked-menu-sits-just-above-its-line)
  const placeAbove = (m: HTMLElement, lineTop: number) => {
    m.style.maxHeight = ''
    const h = m.offsetHeight
    const room = lineTop - 12
    if (h > room) m.style.maxHeight = `${room}px`
    return lineTop - Math.min(h, room)
  }
  // the @ and / menus open at the caret, downward. Where there is too little room under the caret
  // (the docked box at the window's foot) the menu is pinned inside the window and scrolls inside
  // itself; it gives up at most the room it needs to stay usable, never standing above the caret at
  // its full height (dec.2026-11-29.a-docked-menu-sits-just-above-its-line,
  // proof.tag-at-the-cursor-lists-no-people-no-web-and-leaves-agents-out step 2)
  const placeAtCaret = (m: HTMLElement, want: number) => {
    m.style.maxHeight = ''
    const h = m.offsetHeight
    const top = Math.max(12, Math.min(want, innerHeight - 12 - Math.min(h, TOK_MENU_MIN)))
    const room = innerHeight - 12 - top
    if (h > room) m.style.maxHeight = `${room}px`
    return top
  }
  useLayoutEffect(() => {
    const m = menuEl.current
    if (!plusOpen || !m || !plusBtn.current || !plusWrap.current) return
    m.classList.remove('opening')
    m.style.top = m.style.bottom = ''
    void m.offsetWidth
    const at = plusBtn.current.getBoundingClientRect()
    const fit = mini ? placeAbove(m, at.top - 6) : placeDown(m, at.bottom + 8)
    m.style.bottom = 'auto'
    m.style.top = `${Math.round(fit - plusWrap.current.getBoundingClientRect().top)}px`
    m.classList.add('opening')
    m.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus({ preventScroll: true })
  }, [plusOpen, mini])
  // the arrows walk the + menu's rows, the focused one kept in view; Enter presses it
  const walkMenu = (e: React.KeyboardEvent<HTMLElement>) => {
    // Right on a row with a submenu opens it, its first row focused (New Chat's drives)
    const on = e.target as HTMLElement
    if (opensSub(e.key) && on.getAttribute('aria-haspopup') === 'menu' && on.dataset.drive) {
      e.preventDefault()
      openDriveSub(on.dataset.drive as CloudApp | 'sharepoint', on as HTMLButtonElement, true)
      return
    }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    setDriveSub(null)
    e.preventDefault()
    const rows = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')].filter((b) => b.offsetParent !== null)
    if (!rows.length) return
    const n = rows.length
    const at = rows.indexOf(document.activeElement as HTMLButtonElement)
    const down = e.key === 'ArrowDown'
    const next = rows[at < 0 ? (down ? 0 : n - 1) : (at + (down ? 1 : n - 1)) % n]!
    next.focus()
    next.scrollIntoView?.({ block: 'nearest' })
  }

  const focusEnd = () =>
    requestAnimationFrame(() => {
      const b = box.current
      if (!b) return
      b.focus()
      b.setSelectionRange(b.value.length, b.value.length)
    })

  /* several colleagues or skills stack; only one thing can be under construction */
  const addPill = (p0: Pill) => {
    const p = { ...p0, seq: ++seq.current }
    // a Create pick (New Chat) is the box's one mode: another kind replaces it, the same kind keeps it
    // (dec.2026-12-01.create-shows-as-a-mode-in-the-box)
    const mode = p.create
    if (mode) {
      setPills((ps) => withCreateMode(ps, { ...p, create: mode }))
      return focusEnd()
    }
    setPills((ps) =>
      ps.filter((x) => !(x.kind === p.kind && (p.kind === 'what' ? !p.create && !x.create : p.kind === 'tag' ? x.tagId === p.tagId : x.label === p.label))).concat(p),
    )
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
    // a pill right after a word goes with a space before it, so the sent turn draws it as one tag
    // (chat-thread.tag-in-an-ask.r.a-sent-tag-stays-one-pill)
    const t = (cp ? sendText(doc) : text).trim()
    if (!t && !sorted.length && !(cp && files.files.length)) return
    if (fetchingRepo > 0) {
      toast('Wait for the Repository documents to finish adding.')
      return
    }
    if (cp && files.held) {
      toast(files.held === 'uploading' ? 'Wait for the files to finish uploading.' : 'Remove or retry the files that failed to upload.')
      return
    }
    // a skill picked with "/" is no word in the line: it rides by its id, and its "/name" leads the
    // words (chat-thread.ask.r.pills-are-flattened-into-the-text, r.a-picked-skill-is-loaded)
    const skillChips = sorted.filter((p) => p.skillId)
    // the pills inside the text are tags too: their words stay where the person put them; exactly
    // the pills in the box go, each item once
    const sentDoc = doc
    const sentMentions = cp ? mentionsOf(doc) : []
    const tagged = [...sorted, ...sentMentions.map((m) => ({ tagId: `${m.kind}:${m.id}`, label: m.label }))]
    const skillIds = skillChips.map((p) => p.skillId!)
    // a Create mode on the message goes as its kind, the platform's messageContext.create.type (LB-1750)
    const createMode = sorted.find((p) => p.create)?.create
    const extra: ComposerExtra | undefined = cp
      ? {
          // the order the box shows them, pictures first, as the enterprise chat's do
          ...(files.attachments.length ? { attachments: platformOrder(imagesFirst(files.attachments, (x) => x.mimeType.startsWith('image/'))) } : {}),
          ...(defaultToolsOf(tools) ? { defaultTools: defaultToolsOf(tools)! } : {}),
          ...(skillIds.length ? { skillIds } : {}),
          ...(createMode ? { create: createTypeOf(createMode) } : {}),
          // the tagged playbooks, templates and artifacts by type and id, for the agent to read; the
          // words below still name them (chat-thread.tag-in-an-ask)
          ...(tagMentions(tagged).length ? { mentions: tagMentions(tagged) } : {}),
          // the picked model, from this message on; Auto sends none, so the agent's own default answers
          // the picked model, or null for Auto; with no picker the key is left out and nothing changes
          ...(models.show ? { modelId: modelIdForSend(models.pick) ?? null } : {}),
        }
      : undefined
    const words = [...skillChips.map((p) => p.label), t].filter(Boolean).join(' ')
    const line = sorted.filter((p) => !p.skillId)
    const m = line.length ? line.map((p) => p.label).join(' · ') : null
    const sent = onSend(m ? (cp && !words ? m : `${m} — ${words}`) : words, extra)
    if (sent === false) return
    // counts only, never the words (data/composerEvents.ts), and only for a send that was taken
    const counts = { surface, attachments: files.files.length, tags: sorted.filter((p) => p.kind === 'tag').length + sentMentions.length, sources: sorted.filter((p) => p.kind === 'src').length }
    const taken = () => {
      track('send', counts)
      saveOffer.sent(t)
    }
    // a send that fails after leaving puts the draft back, unless something new was typed
    if (sent instanceof Promise)
      void sent.then((ok) => {
        if (ok === false) setDoc((now) => (now.length ? now : cp ? sentDoc : fromPlain(t)))
        else taken()
      })
    else taken()
    // the files went with it; the tools stay on, as there
    if (cp) files.clear()
    setDoc([])
    setPills([])
    setSrcs({ web: false, deep: false })
    setTok(null)
    tagWait.clear()
    improvedText.current = beforeImprove.current = null
  }

  /* Improve Prompt is never greyed: with nothing it can do it shakes and says why, or shakes and
     says nothing when a rewrite would change nothing (r.improve-prompt-is-never-dead-and-says-why).
     The rewrite is the model's (data/improvePrompt.ts), which also knows a box already in the
     five-part shape, whoever wrote it */
  const nudge = () => setShake((n) => n + 1)
  const improve = async () => {
    if (improving) return
    const say = (words: string | null, outcome: string) => {
      nudge()
      box.current?.focus()
      if (words) toast(words)
      track('improve', { surface, outcome })
    }
    // a rewrite under live dictation would leave the heard words pointing into the old text
    // (dec.2026-11-29.improve-prompt-while-dictating-shakes-and-says-to-finish)
    if (dictation.listening) return say(IMPROVE_DICTATING, 'dictating')
    if (!text.trim()) return say(IMPROVE_EMPTY, 'empty')
    const before = text
    const beforeDoc = doc
    const run = ++improveRun.current
    setTok(null)
    setImproving(true)
    box.current?.focus({ preventScroll: true })
    let verdict: Awaited<ReturnType<typeof runImprove>> | null = null
    try {
      const base = { mode: 'improve' as const, sources: improveSources(sorted), surface: surface ?? 'new_chat' }
      // where pills sit inside the text they go as tokens, and the files by name, so the rewrite
      // keeps both (backend/docs/features/chat-input/improve-contract.md)
      verdict = await runImprove(
        cp
          ? toImproveInput(beforeDoc, files.files.map((f) => ({ id: f.id, name: f.name, mime: f.type })), base)
          : { ...base, text: before, hasAttachments: files.files.length > 0 },
      )
    } catch {
      verdict = null
    }
    if (run !== improveRun.current) return
    // the box changed while it ran (a prompt used, words heard): the answer is for words no longer there
    if (textNow.current !== before || verdict?.kind !== 'rewrite') setImproving(false)
    if (textNow.current !== before) return
    if (!verdict) return say(IMPROVE_FAILED, 'failed')
    if (verdict.kind === 'already') return say(IMPROVE_ALREADY, 'already_clear')
    if (verdict.kind === 'same') return say(null, 'no_change')
    if (verdict.kind === 'cannot') return say(IMPROVE_CANNOT, 'cannot')
    // the prototype's cross-fade: the old words fade out still sweeping and read-only, then the
    // rewrite fades in under one sweep; with reduced motion it simply lands
    const motion = !reducedMotion()
    clearTimeout(landTimer.current)
    if (motion) {
      setLanded('out')
      await new Promise((r) => setTimeout(r, IMPROVE_OUT_MS))
      if (run !== improveRun.current) return
    }
    setImproving(false)
    // the rewrite lands as it came back: the person's pills come back as pills, and a token the
    // model made up reads as words (input/improveWire.ts)
    const landedDoc = cp ? fromImproveText(verdict.text, mentionsOf(beforeDoc)).doc : fromPlain(verdict.text)
    beforeImprove.current = beforeDoc
    improvedText.current = plainText(landedDoc)
    setDoc(landedDoc)
    tagWait.clear()
    track('improve', { surface, outcome: 'rewritten' })
    // the result lands with the cursor back at the start
    if (motion) {
      setLanded('in')
      landTimer.current = setTimeout(() => setLanded(''), IMPROVE_LAND_MS)
    }
    setLandings((n) => n + 1)
  }
  // the box's classes for it: a sweep across the words while it works (none with reduced motion),
  // then the fade out and the fade in (composer-plus.css)
  const improveFx = [
    improving && !reducedMotion() ? 'is-improving' : '',
    landed === 'out' ? 'is-leaving' : landed === 'in' ? 'is-landed' : '',
  ]
  // the rewrite has landed: the reading starts at its first word, once React has put it in the box
  useLayoutEffect(() => {
    const b = box.current
    if (!landings || !b) return
    b.focus()
    b.setSelectionRange(0, 0)
    b.el.scrollTop = 0
  }, [landings])
  // Cmd+Z straight after a rewrite puts back what the person wrote: setting the text from script
  // empties the browser's own undo, so the one key everyone presses would otherwise do nothing
  const undoImprove = () => {
    if (improving || beforeImprove.current === null || text.trim() !== improvedText.current?.trim()) return false
    const was = beforeImprove.current
    setDoc(was)
    tagWait.clear()
    improvedText.current = beforeImprove.current = null
    putCaret(plainText(was).length)
    track('improve_undo', { surface })
    return true
  }
  // Tag puts an @ at the cursor and opens the @ menu there
  const startTag = () => {
    const b = box.current
    if (!b) return
    if (tagWait.busy) {
      tagWait.refuse()
      return
    }
    const [from, to] = [b.selectionStart, b.selectionEnd]
    const lead = from > 0 && !/\s/.test(text[from - 1]!) ? ' @' : '@'
    const next = text.slice(0, from) + lead + text.slice(to)
    setText(next)
    const at = from + lead.length
    requestAnimationFrame(() => {
      b.focus()
      b.setSelectionRange(at, at)
      scan(next, at)
    })
  }

  /* the chat box's @ menu lists no people (Harshal, 2026-11-30: "@ menu should never have people";
     the prototype's PEOPLE section is a mistake there) */
  /* @ to tag a person or a resource, / for a skill: the trigger only counts at the start of a word.
     The @ menu lists the thread's people first, then two of each resource kind, and never Agents,
     Skills or Projects (chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out) */
  type TokItem = { n: string; id?: string; d?: string; tag?: TagItem; head?: string; viewAll?: boolean }
  const tokItems = (kind: 'tag' | 'skill', q: string): TokItem[] => {
    if (kind === 'tag') {
      return [
        ...tagMenu(cp ? [] : tagReads.people, tagReads.kinds, q).flatMap((k) => k.items.map((t, i) => ({ n: t.label, tag: t, head: i === 0 ? k.label : undefined }))),
        { n: 'View all', viewAll: true },
      ]
    }
    const all: TokItem[] = cp ? (agentSkills.data ?? []).map((s) => ({ n: s.name, id: s.id, d: s.description })) : SKILLS.map((n) => ({ n }))
    const s = q.trim().toLowerCase()
    return all.filter((x) => !s || x.n.toLowerCase().includes(s))
  }
  const scan = (value: string, caret: number, d?: Doc) => {
    let hit: { kind: 'tag' | 'skill'; from: number; q: string } | null = null
    if (d) {
      // the copilot box reads its doc, where a pill is never an @ and never joins a query
      const at = atTrigger(d, caret)
      const sl = at ? null : slashTrigger(d, caret)
      hit = at ? { kind: 'tag', from: at.from, q: at.query } : sl ? { kind: 'skill', from: sl.from, q: sl.query } : null
    } else {
      const m = /(^|\s)([@/])([^@/\s]{0,24})$/.exec(value.slice(0, caret))
      if (m) hit = { kind: m[2] === '@' ? 'tag' : 'skill', from: caret - m[2]!.length - m[3]!.length, q: m[3]! }
    }
    if (!hit) return setTok(null)
    // an @ typed while the box is busy stays plain text
    if (hit.kind === 'tag' && !tagWait.opens(hit.from)) return setTok(null)
    // an @ whose words matched nothing after a space stays shut while they grow (input/atMenu.ts)
    if (hit.kind === 'tag' && atStaysShut(atShut.current, hit.from, hit.q)) return setTok(null)
    if (hit.kind === 'tag') atShut.current = null
    setTok({ ...hit, act: 0 })
  }
  const addTag = (t: TagItem) => addPill({ kind: 'tag', icon: t.kind === 'person' ? 'person' : 'at', label: t.label, description: t.sub, tagId: `${t.kind}:${t.id}` })
  /* where an agent answers a tag is a pill inside the sentence, at the caret, with one space after
     it, as the prototype's atPick and its sources window put it (prototype/chat-input-v1, LB-1562).
     The box draws them and puts its caret at once: a caret put on the next frame would land after
     words typed in between (a whole word inserted at once, as dictation or autocorrect do) and
     send the next pick in front of them */
  const placeTags = (items: readonly TagItem[], from?: number, to?: number) => {
    const b = rich.current
    if (!b) return
    const at0 = from ?? b.selectionStart
    const at1 = to ?? (from ?? b.selectionEnd)
    b.insertMentions(
      items.map((t): Mention => ({ kind: t.kind, id: t.id, label: t.label, ...(t.sub ? { sub: t.sub } : {}) })),
      at0,
      at1,
    )
    b.focus()
  }
  const tokChoose = (item: TokItem) => {
    if (!tok || !box.current || (tok.kind === 'tag' && tagWait.busy)) return
    const caret = box.current.selectionStart
    // a caret moved off the menu's @ since it was read: the pick would take the words in between,
    // so the menu just closes (r.a-tag-is-made-at-the-cursor-and-leaves-agents-out)
    if (!tokStillAt(doc, caret, tok)) return setTok(null)
    // what was typed from the @ or / to the caret goes; a pill before it stays the item it is
    const rest = replaceRange(doc, tok.from, caret, [])
    setTok(null)
    if (item.viewAll) {
      setDoc(rest)
      // the window's picks go where the @ was, not where the redrawn box puts its caret
      pickAt.current = tok.from
      setSourcesOpen(true)
      return
    }
    if (cp && item.tag) {
      placeTags([item.tag], tok.from, caret)
      return
    }
    // choosing replaces what was typed after the @ with the tag, and leaves the rest of the line alone
    setDoc(rest)
    const name = item.n
    if (item.tag) addTag(item.tag)
    // the agent's skill: one "/name" chip that carries its id (LB-870)
    else if (item.id) addPill({ kind: 'skill', icon: 'skills', label: `/${name}`, skillId: item.id, description: item.d })
    else pick('skills', name)
    focusEnd()
  }
  const tokList = tok ? tokItems(tok.kind, tok.q) : []
  // the menu opens at the caret, downward, kept on screen (r.a-tag-is-made-at-the-cursor-and-leaves-agents-out)
  useLayoutEffect(() => {
    const b = box.current
    const m = tokEl.current
    if (!tok || !b || !m) return setTokAt(null)
    const p = b.rectAt(tok.from)
    if (!p) return setTokAt(null)
    const root = b.el.offsetParent?.getBoundingClientRect() ?? { top: 0, left: 0, width: innerWidth }
    const want = p.top + p.height + 4
    const top = placeAtCaret(m, want)
    const left = Math.max(8, Math.min(p.left - root.left - 8, root.width - m.offsetWidth - 8))
    setTokAt({ top: Math.round(top - root.top), left: Math.round(left), maxHeight: m.style.maxHeight ? parseFloat(m.style.maxHeight) : undefined })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tok?.from, tok?.kind, tokList.length])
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
  // an open menu that is loading draws no row to take: Enter there waits (LB-1630)
  const tagRows = tokList.filter((x) => x.tag).length
  const tokLoading = !!tok && menuLoading(tok.kind, { tagLoading: tagReads.loading, tagRows, skillsLoading: agentSkillLine === AGENT_SKILLS_LOADING })
  // where an agent answers, an @ whose words hold a space and match nothing closes, so a sentence
  // typed after a stray @ does not keep the menu up (LB-1631); the check waits for the read asked
  // for these very words, not the rows left over from the last one
  useEffect(() => {
    if (!cp || tok?.kind !== 'tag') return
    if (tagReads.loading) {
      atReadFor.current = tok.q.trim()
      return
    }
    if (atShutsOnNoMatch({ q: tok.q, readFor: atReadFor.current, loading: false, rows: tagRows, problems: tagReads.problems.length })) {
      atShut.current = { from: tok.from, q: tok.q }
      setTok(null)
    }
  }, [cp, tok?.kind, tok?.from, tok?.q, tagReads.loading, tagRows, tagReads.problems.length]) // eslint-disable-line react-hooks/exhaustive-deps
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
    <button key={key} type="button" role="menuitem" {...props}>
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
        {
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
        }
      </span>
    )
  }

  // a chip's x: a file, a tool or a skill (input/chipsFrom.ts)
  const removeChip = (key: string) => {
    const t = chipTarget(key)
    if (t.kind === 'file') files.remove(t.id)
    else if (t.kind === 'tool')
      setTools((now) => {
        const next = new Set(now)
        next.delete(t.tool)
        return next
      })
    else if (t.kind === 'skill') setPills((ps) => ps.filter((p) => p.skillId !== t.skillId))
    box.current?.focus()
  }
  // the box's keys, the same for the textarea and the copilot box
  const onBoxKey = (e: React.KeyboardEvent<HTMLElement>) => {
    // while recording, Esc cancels and Enter is Done: nothing is sent
    if (dictation.listening && (e.key === 'Escape' || (e.key === 'Enter' && !e.shiftKey))) {
      e.preventDefault()
      e.stopPropagation()
      if (e.key === 'Escape') cancelDictation()
      else acceptDictation()
      return
    }
    if ((e.metaKey || e.ctrlKey) && (e.key === 'j' || e.key === 'J')) {
      e.preventDefault()
      void improve()
      return
    }
    if ((e.metaKey || e.ctrlKey) && !e.shiftKey && (e.key === 'z' || e.key === 'Z') && undoImprove()) {
      e.preventDefault()
      return
    }
    if (improving) return
    // an open menu still loading has nothing to pick: Enter picks nothing and sends nothing, and the
    // words stay (LB-1630; standard keys are an engineering call, LB-1331)
    if (tokLoading && e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      return
    }
    if (tok && tokList.length) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        const n = tokList.length
        setTok({ ...tok, act: (tok.act + (e.key === 'ArrowDown' ? 1 : n - 1)) % n })
        return
      }
      const act = tokList[tok.act]!
      // an @ word with nothing listed under it leaves Enter to send; rows still shown while the
      // next search is read are what the person sees, so Enter takes the marked one
      const live = !(tok.kind === 'tag' && act.viewAll && tokList.length === 1)
      if ((e.key === 'Enter' || e.key === 'Tab') && live) {
        e.preventDefault()
        tokChoose(act)
        return
      }
    }
    if (tok && e.key === 'Escape') {
      e.stopPropagation()
      setTok(null)
      return
    }
    /* backspace at the very start takes off the chip added last, a pill or a file */
    /* where an agent answers, backspace at the very start takes off the last chip in the row
       above, whatever it is, as the prototype's CMPX.pop() does */
    const onTools = [...tools].filter((k) => offered.includes(k))
    if (cp && e.key === 'Backspace' && box.current?.selectionStart === 0 && box.current?.selectionEnd === 0) {
      const last = [
        ...onTools.map((k) => ({ key: `tool:${k}`, n: toolAt.current.get(k) ?? 0, go: () => setTools((now) => new Set([...now].filter((x) => x !== k))) })),
        ...sorted.filter((p) => p.skillId || p.create).map((p) => ({ key: p.skillId ?? `create:${p.label}`, n: p.seq ?? 0, go: () => removePill(p) })),
        ...files.files.map((f) => ({ key: f.id, n: fileAt.current.get(f.id) ?? 0, go: () => files.remove(f.id) })),
      ].reduce<{ n: number; go: () => void } | null>((a, c) => (!a || c.n >= a.n ? c : a), null)
      if (last) {
        e.preventDefault()
        last.go()
        box.current?.focus()
        return
      }
    }
    if (e.key === 'Backspace' && (sorted.length || (cp && files.files.length)) && box.current?.selectionStart === 0 && box.current?.selectionEnd === 0) {
      e.preventDefault()
      const at = (p: Pill) => (p.kind === 'src' && p.key ? (srcAt.current[p.key] ?? 0) : (p.seq ?? 0))
      const pill = sorted.reduce<Pill | null>((a, p) => (!a || at(p) >= at(a) ? p : a), null)
      const file = cp
        ? files.files.reduce<{ id: string; n: number } | null>((a, f) => {
            const n = fileAt.current.get(f.id) ?? 0
            return !a || n >= a.n ? { id: f.id, n } : a
          }, null)
        : null
      if (file && (!pill || file.n > at(pill))) {
        files.remove(file.id)
        box.current?.focus()
      } else if (pill) removePill(pill)
      return
    }
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }
  // what is typed, in plain text with pills as `@<label>`, and the caret after it; the copilot box
  // also hands its doc, which is taken as it is
  const onBoxText = (value: string, caret: number, d?: Doc) => {
    if (dictation.listening && take.current) {
      const t = typedDuringTake(textNow.current, value, caret, take.current, draftNow.current)
      take.current = t.take
      setDraft(t.draft)
    }
    if (d) {
      docNow.current = d
      setDoc(d)
    } else setText(value)
    scan(value, caret, d)
  }
  // a caret moved by a click or an arrow while a menu is open reads the @ or / there again, so the
  // menu follows it, or closes where there is none
  const onRichCaret = (caret: number) => {
    const t = tokNow.current
    const d = docNow.current
    // a caret still at the end of the menu's words keeps the row the arrows marked
    if (!t || tokStillAt(d, caret, t)) return
    scan(plainText(d), caret, d)
  }
  const textareaRef = useCallback((el: HTMLTextAreaElement | null) => {
    box.current = el ? textareaBox(el, caretPoint) : null
  }, [])
  const richRef = useCallback((h: RichInputHandle | null) => {
    rich.current = h
    box.current = h
  }, [])

  // the + and its menu; on New Chat's docked box they stand on the row under the box (dockRow)
  const plusEl = (
    <span className="plus" ref={plusWrap}>
      <button
        ref={plusBtn}
        className={`iconbtn${plusOpen ? ' on' : ''}`}
        type="button"
        aria-label={cp && !dockRow ? 'Add files' : 'Add'}
        title={cp ? undefined : 'Add'}
        data-tip={cp && !plusOpen ? (dockRow ? 'Add' : 'Add files') : undefined}
        aria-haspopup="menu"
        aria-expanded={plusOpen}
        disabled={cp && (files.isUploading || fetchingRepo > 0)}
        onClick={(e) => {
          e.stopPropagation()
          setCasc(null)
          setPlusOpen((o) => !o)
        }}
      >
        {cp ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 4.5v15M4.5 12h15" />
          </svg>
        ) : (
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        )}
      </button>
      {cp && (
        <>
          <input
            ref={fileIn}
            type="file"
            multiple
            hidden
            onChange={(e) => {
              if (e.target.files?.length) addMany(e.target.files)
              e.target.value = ''
              box.current?.focus()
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
              box.current?.focus()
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
          onFiles={addMany}
          onClose={() => setSpOpen(false)}
        />
      )}
      {cp && cloud.open && (
        <CloudFilePicker
          app={cloud.open}
          maximumCount={files.slotsLeft}
          onConfirm={(rows) => void cloud.addPicked(cloud.open!, rows)}
          onClose={cloud.close}
        />
      )}
      {cp && repoOpen && <RepositoryPicker maximumCount={files.slotsLeft} onConfirm={(ids) => void addFromRepository(ids)} onClose={() => setRepoOpen(false)} />}
      <div
        className={`plusmenu${cp ? ' cpa-menu' : ''}`}
        role="menu"
        ref={menuEl}
        hidden={!plusOpen}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={walkMenu}
        // a submenu stands level with its row, so a scrolled menu closes it
        onScroll={newChat ? () => setDriveSub(null) : undefined}
      >
        {cp ? (
          <>
            {row('uploadFiles', 'Upload files', null, {
              disabled: files.slotsLeft <= 0,
              onClick: pickFiles,
            })}
            {row('folder', 'Upload folder', null, {
              disabled: files.slotsLeft <= 0,
              onClick: pickFolder,
            })}
            {row('repository', 'Add from Repository', null, {
              disabled: files.slotsLeft <= 0,
              onClick: () => {
                setPlusOpen(false)
                setRepoOpen(true)
              },
            })}
            {offered.length > 0 && <div className="sep" />}
            {offered.map((k) =>
              row(TOOL_MENU_ICON[k], TOOL_LABEL[k].menu, <Tick />, {
                key: k,
                className: tools.has(k) ? 'on' : '',
                // a tool is switched on or off from the menu: a checkable menu row
                role: 'menuitemcheckbox',
                'aria-checked': tools.has(k),
                onClick: () => {
                  setPlusOpen(false)
                  setTools((now) => {
                    const next = new Set(now)
                    if (next.has(k)) next.delete(k)
                    else {
                      next.add(k)
                      toolAt.current.set(k, ++seq.current)
                    }
                    return next
                  })
                },
              }),
            )}
            <div className="sep" />
            {/* the organization's SharePoint (dec.2026-11-16.connector-levels): Connect SharePoint opens Settings › Connectors.
                In New Chat a connected SharePoint opens a submenu with Browse only: our SharePoint path
                reads files only through Microsoft's picker, so it has no recent list to show.
                Off until the connectors are supported, as the three drives are: the four rows read only
                their names and none is choosable (dec.2026-12-01.the-drive-rows-are-plain-names-and-off) */}
            {(() => {
              const disabled = !DRIVE_ROWS_ENABLED || sp.row === 'loading' || sp.row === 'unavailable' || sp.row === 'misconfigured' || (sp.row === 'add' && files.slotsLeft <= 0)
              const hasSub = newChat && !disabled && sharePointRowHasSub(sp.row)
              const open = hasSub && driveSub?.key === 'sharepoint'
              return (
                <button
                  type="button"
                  role="menuitem"
                  disabled={disabled}
                  data-drive={hasSub ? 'sharepoint' : undefined}
                  className={open ? 'is-sub-open' : undefined}
                  aria-haspopup={hasSub ? 'menu' : undefined}
                  aria-expanded={hasSub ? open : undefined}
                  aria-controls={open ? driveSubId : undefined}
                  onMouseEnter={hasSub ? (e) => openDriveSub('sharepoint', e.currentTarget, false) : undefined}
                  onMouseLeave={hasSub ? leaveDriveSub : undefined}
                  onClick={(e) => {
                    if (hasSub) {
                      e.stopPropagation()
                      openDriveSub('sharepoint', e.currentTarget, e.detail === 0)
                      return
                    }
                    setPlusOpen(false)
                    if (sp.row === 'connect') sp.connect()
                    else if (sp.row === 'add') setSpOpen(true)
                  }}
                >
                  <SpLogo />
                  <span className="lbl">
                    <span className="nmm">{DRIVE_ROWS_ENABLED && sp.row !== 'add' ? SHAREPOINT_ROW_TEXT[sp.row] : SHAREPOINT_TEXT.row}</span>
                  </span>
                  {DRIVE_ROWS_ENABLED && sp.row === 'loading' && <Ring className="sp-row-spin" />}
                  {hasSub && <SubChevron />}
                </button>
              )
            })()}
            {/* Google Drive, OneDrive and Dropbox, on the organization's connections */}
            <CloudMenuRows
              rows={cloud.rows}
              full={files.slotsLeft <= 0}
              onPick={(app, state) => {
                setPlusOpen(false)
                cloud.pick(app, state)
              }}
              sub={
                newChat
                  ? {
                      open: driveSub && driveSub.key !== 'sharepoint' ? driveSub.key : null,
                      menuId: driveSubId,
                      has: cloudRowHasSub,
                      onOpen: openDriveSub,
                      onPointerLeave: leaveDriveSub,
                    }
                  : undefined
              }
            />
            {/* the prototype's Create rows, New Chat only: each puts the box in that kind's one Create
                mode, drawn in the text line (CreateMode) with its own empty-line hint. A row is drawn
                only while the answering agent has that kind's capability on (LB-1750) */}
            {newChat && createRows.length > 0 && (
              <>
                <div className="sep" role="separator" />
                <div className="cpa-h" role="presentation">
                  Create
                </div>
                {createRows.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setPlusOpen(false)
                      addPill({ kind: 'what', label: createModeLabel(c), hint: createModeHint(c), create: c.mark })
                    }}
                  >
                    <CreateMarkIc mark={c.mark} />
                    <span className="lbl">
                      <span className="nmm">{c.label}</span>
                    </span>
                  </button>
                ))}
              </>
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
            onClick: () => {
              if (!srcs[k]) srcAt.current[k] = ++seq.current
              setSrcs((s) => ({ ...s, [k]: !s[k] }))
            },
          }),
        )}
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
      {newChat && plusOpen && driveSub && (
        <DriveSubmenu
          key={driveSub.key}
          id={driveSubId}
          name={driveSub.key === 'sharepoint' ? 'SharePoint' : CLOUD_NAME[driveSub.key]}
          app={driveSub.key === 'sharepoint' ? undefined : driveSub.key}
          anchor={driveSub.row}
          menu={menuEl.current}
          wrap={plusWrap.current}
          focusFirst={driveSub.keys}
          onPointerEnter={() => clearTimeout(driveSubTimer.current)}
          onPointerLeave={leaveDriveSub}
          onBack={backFromDriveSub}
          onPick={(row) => {
            const app = driveSub.key as CloudApp
            setPlusOpen(false)
            box.current?.focus()
            void cloud.addPicked(app, [row])
          }}
          onBrowse={() => {
            const key = driveSub.key
            setPlusOpen(false)
            if (key === 'sharepoint') setSpOpen(true)
            else cloud.pick(key, 'add')
          }}
        />
      )}
    </span>
  )
  const improveEl = (
    <button
      key={`improve-${shake}`}
      className={`iconbtn ask-improve${improving ? ' is-working' : ''}${shake ? ' is-nudged' : ''}`}
      type="button"
      aria-label="Improve Prompt"
      title={cp ? undefined : 'Improve Prompt'}
      data-tip={cp ? 'Improve Prompt' : undefined}
      aria-busy={improving || undefined}
      onMouseDown={(e) => e.preventDefault()}
      onClick={(e) => {
        e.stopPropagation()
        setPlusOpen(false)
        void improve()
      }}
    >
      {cp ? <Ic k="improve" w={1.6} /> : <Ic k="pencil" />}
    </button>
  )

  // New Chat's Create mode: IN the text line, at its start (LB-1750), on the home box and the
  // docked one alike. The room it takes on the line is measured from the tag itself, so the words
  // land right after it and wrapped lines run under it (modeRoom below)
  const modePill = newChat ? pills.find((p) => p.create) : undefined
  const createModeEl = modePill?.create ? <CreateMode mark={modePill.create} label={modePill.label} onRemove={() => removePill(modePill)} /> : null
  const askEl = useRef<HTMLDivElement>(null)
  const modeEl = useRef<HTMLSpanElement>(null)
  // the mode as of the last run, so the caret is re-placed on a change and not on every render
  const modeWas = useRef<string | null>(null)
  // The mode is an inline-block tag sitting at the start of the box's first line, and the box gives
  // that line up by the tag's own width (text-indent), so typed words follow the tag and wrapped
  // lines run under it. Every number is measured from the box itself — its padding, its line height
  // and the tag's width — so the opening box and the docked one agree with no offset written down,
  // and a longer label or a wrapped placeholder still lines up.
  //
  // The indent moves the line's text without the browser moving an existing caret, so a caret at
  // the box's start keeps drawing at the far left (where the tag now is) until something changes
  // the selection. Re-placing it here, AFTER the indent has been laid out (the forced reflow below),
  // puts it right after the tag at once (LB-1750, Fix A). The pick's own focusEnd lands at the end of
  // the words, which is the line's start while the box is empty; taking the mode off puts an empty
  // box's caret back at the line's start, and a caret inside words is never moved.
  useLayoutEffect(() => {
    const ask = askEl.current
    const tag = modeEl.current
    const boxed = box.current
    const el = boxed?.el ?? ask?.querySelector<HTMLElement>('.ri-box, textarea') ?? null
    const now = modePill?.create ?? null
    if (!ask) return
    if (!tag || !el) {
      for (const p of ['--ci-mode-l', '--ci-mode-t', '--ci-mode-i', '--ci-mode-h']) ask.style.removeProperty(p)
    } else {
      const a = ask.getBoundingClientRect()
      const b = el.getBoundingClientRect()
      const s = getComputedStyle(el)
      const pad = Number.parseFloat(s.paddingLeft) || 0
      const line = Number.parseFloat(s.lineHeight) || 22
      ask.style.setProperty('--ci-mode-l', `${Math.round(b.left - a.left + pad)}px`)
      ask.style.setProperty('--ci-mode-t', `${Math.round(b.top - a.top)}px`)
      ask.style.setProperty('--ci-mode-i', `${Math.round(tag.getBoundingClientRect().width + MODE_GAP)}px`)
      ask.style.setProperty('--ci-mode-h', `${Math.round(line)}px`)
      // the indent is set but not laid out yet: read a layout number so the caret placed below is
      // measured against the indented line, not the one before it
      void el.offsetWidth
    }
    if (modeWas.current === now) return
    modeWas.current = now
    if (!boxed) return
    // the mode on: the caret goes after the words (the line's start while the box is empty); the
    // mode off: only an empty box's caret is moved, back to the line's start, never one inside words
    const at = now ? boxed.value.length : boxed.value.length ? null : 0
    if (at !== null) boxed.setSelectionRange(at, at)
  }, [modePill?.create, mini])

  return (
    <>
    <div ref={askEl} className={`ask${mini && !dockRow ? ' ask-mini' : ''}${cp && (!mini || dockRow) ? ' ci' : ''}${dockRow ? ' ci-dock' : ''}${sorted.length ? ' hasmode' : ''}${createModeEl ? ' has-create' : ''}${cp && files.files.length > 0 && !warned ? ' has-warn' : ''}${className ? ` ${className}` : ''}`}>
      {/* where an agent answers, the prototype's one row of chips, tools, skills and files in the
          order added, so the last one is what Backspace takes off (input/ContextChips.tsx); tags are
          pills inside the text, and a Create pick is the box's mode in the bar (CreateMode) */}
      {cp && (
        <ContextChips
          chips={chipsFrom({
            tools: [...tools].filter((k) => offered.includes(k)),
            skills: sorted.filter((p) => p.skillId),
            files: files.files,
            notes: files.notes,
            addedAt: (key) => {
              const t = chipTarget(key)
              if (t.kind === 'tool') return toolAt.current.get(t.tool)
              if (t.kind === 'skill') return sorted.find((p) => p.skillId === t.skillId)?.seq
              // a file is numbered by the effect after it lands, so one not numbered yet is the newest
              return fileAt.current.get(t.id) ?? Number.MAX_SAFE_INTEGER
            },
          })}
          onRemove={removeChip}
        />
      )}
      <div className="modebar" hidden={cp || !sorted.length}>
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
      {/* New Chat's Create mode, IN the text line at its start (LB-1750): an inline-block tag the
          box's first line indents past, so typed words follow it and wrapped lines run under it */}
      {createModeEl && (
        <span className="ci-mode-in" ref={modeEl}>
          {createModeEl}
        </span>
      )}
      {cp ? (
        <RichInput
          ref={richRef}
          value={doc}
          ariaLabel={ariaLabel}
          className={[drafted ? 'dict-drafting' : '', ...improveFx].filter(Boolean).join(' ') || undefined}
          placeholder={dictation.listening ? 'Listening...' : (hinted?.hint ?? placeholder)}
          readOnly={improving}
          busy={improving}
          minHeight={mini ? 26 : rows ? richFloor(rows) : HOME_FLOOR}
          onChange={(d) => {
            const v = plainText(d)
            onBoxText(v, rich.current?.caret() ?? v.length, d)
          }}
          onCaret={onRichCaret}
          onBlur={() => setTimeout(() => setTok(null), 120)}
          onKeyDown={onBoxKey}
        />
      ) : (
      <textarea
        ref={textareaRef}
        rows={rows ?? 1}
        aria-label={ariaLabel}
        className={[drafted ? 'dict-drafting' : '', ...improveFx].filter(Boolean).join(' ') || undefined}
        placeholder={dictation.listening ? 'Listening...' : (hinted?.hint ?? placeholder)}
        value={text}
        readOnly={improving}
        aria-busy={improving || undefined}
        onScroll={(e) => {
          if (mirror.current) mirror.current.scrollTop = e.currentTarget.scrollTop
        }}
        onChange={(e) => onBoxText(e.target.value, e.target.selectionStart)}
        onBlur={() => setTimeout(() => setTok(null), 120)}
        onKeyDown={onBoxKey}
      />
      )}
      {drafted && (
        <div className="dict-mirror" ref={mirror} aria-hidden="true">
          {drafted[0]}
          <span className="dict-draft">{drafted[1]}</span>
          {drafted[2]}
          {'\u200B'}
        </div>
      )}
      <div className="askbar">
        {!dockRow && plusEl}
        {!dockRow && (
          <button
            key={`tag-${tagWait.shake}`}
            className={`iconbtn ask-tag${tok?.kind === 'tag' ? ' on' : ''}${tagWait.shake ? ' is-nudged' : ''}`}
            type="button"
            aria-label={cp ? 'Add context' : 'Tag'}
            title={cp ? undefined : 'Tag'}
            data-tip={cp ? 'Add context' : undefined}
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => {
              e.stopPropagation()
              setPlusOpen(false)
              // the prototype's Add context opens the sources window; elsewhere Tag starts an @ at the caret
              // while Improve Prompt runs or dictation records it shakes and opens nothing
              // (dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy, LB-1648)
              if (cp) {
                if (tagWait.busy) return tagWait.refuse()
                pickAt.current = null
                setSourcesOpen(true)
              } else startTag()
            }}
          >
            {cp ? <Ic k="context" w={1.6} /> : <Ic k="at" />}
          </button>
        )}
        {!dockRow && improveEl}
        {/* the prototype's Save as prompt, after Improve Prompt (prototype/chat-input-v1) */}
        {cp && <SaveAsPrompt text={text} docked={mini} disabled={improving} />}
        {/* outside New Chat, Prompts keeps its place: under the box, or on the docked line */}
        {!modelPicker && <PromptLibrary docked={mini} onUse={takePrompt} />}
        {/* tools sit in the chip row above the text (ContextChips); the span keeps Send at the right */}
        <span className="srcchips" />
        {generating && onStop ? (
          <button className="send send-stop" type="button" aria-label="Stop" title={cp ? undefined : 'Stop'} data-tip={cp ? 'Stop' : undefined} onClick={onStop}>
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
              title={cp ? undefined : 'Dictate'}
              data-tip={cp ? 'Dictate' : undefined}
              // Improve Prompt's answer replaces the box; words heard meanwhile would be lost
              disabled={improving}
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
          {/* Send always stands at the far right, greyed while there is nothing to send, so nothing
              moves as the person types (r.the-bar-keeps-its-order-and-send-never-moves); no
              tooltip, as the prototype draws it (proto:chat-input-v1/chat-input.html "aria-label=\"Send\"") */}
          <button className="send" type="button" aria-label="Send" disabled={!canSend || dictation.listening || improving || fetchingRepo > 0 || (cp && !!files.held)} onClick={submit}>
            {cp ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 19V5M6 11l6-6 6 6" />
              </svg>
            ) : (
              <SendArrow />
            )}
          </button>
          </>
        )}
      </div>
      <div
        ref={tokEl}
        className={`tokmenu opening${tok?.kind === 'tag' ? ' tagmenu' : ''}${tok?.kind === 'tag' && cp ? ' atmenu' : ''}`}
        hidden={!tok}
        style={tokAt ? { top: tokAt.top, left: tokAt.left, bottom: 'auto', maxHeight: tokAt.maxHeight } : undefined}
      >
        {tok?.kind === 'skill' && <div className="hd">Skills</div>}
        {/* what is typed after the @ is mirrored as the menu's search line */}
        {/* where an agent answers the menu lists no people, so its empty line says so too, in the Add
            context window's words (screen.composer.source-window, LB-1631) */}
        {tok?.kind === 'tag' && (
          <div className="tagq" aria-hidden="true">
            <Find />
            <span className={tok.q ? undefined : 'ph'}>{tok.q || (cp ? 'Search your playbooks, templates and documents' : 'Search people and sources')}</span>
          </div>
        )}
        {tok?.kind === 'tag' && tagReads.loading && !tokList.some((x) => x.tag) ? (
          <RingNote label="Loading…" />
        ) : agentSkillLine === AGENT_SKILLS_LOADING ? (
          <RingNote label={agentSkillLine} />
        ) : agentSkillLine ? (
          <div className="none" role="status">
            {agentSkillLine}
          </div>
        ) : tokList.length ? (
          <div className="toklist" ref={tokScroll} onScroll={placeTokCard}>
          {/* a list that could not be read says why, never "Nothing matches." (k.a-read-fails) */}
          {tok?.kind === 'tag' && tagReads.problems.map((p) => (
            <div key={p} className="none" role="alert">
              {p}
            </div>
          ))}
          {tok?.kind === 'tag' && !tokList.some((x) => x.tag) && !tagReads.problems.length && (
            <div className="none">{cp && tok.q ? `Nothing matches “${tok.q}”` : 'Nothing matches.'}</div>
          )}
          {tokList.map((x, i) => (cp && x.viewAll ? null : (
            <Fragment key={x.tag ? `${x.tag.kind}:${x.tag.id}` : (x.id ?? x.n)}>
            {x.head && <div className="hd">{x.head}</div>}
            <button
              type="button"
              className={`${i === tok!.act ? 'act' : ''}${x.viewAll ? ' tagall' : ''}`}
              // the mouse over a row makes it the one: one highlight, as the arrow keys move it (LB-870)
              onMouseMove={() => tok && tok.act !== i && setTok({ ...tok, act: i })}
              onMouseDown={(e) => {
                e.preventDefault()
                tokChoose(x)
              }}
            >
              {/* the copilot box's menu: a person wears their initials, a source its own mark, as the
                  prototype's atDraw rows (prototype/chat-input-v1, LB-1562) */}
              {x.tag && cp && x.tag.kind === 'person' ? (
                <span className="av" aria-hidden="true">{initialsOf(x.n)}</span>
              ) : x.tag && cp ? (
                <PickIcon kind={x.tag.kind} />
              ) : x.tag ? (
                <TagKindIcon kind={x.tag.kind} className="ic" />
              ) : null}
              <span className="lbl">
                <TruncatedText className="nmm" text={x.n} side="right" />
              </span>
              {x.tag?.sub && !cp && <span className="cnt">{x.tag.sub}</span>}
            </button>
            </Fragment>
          )))}
          </div>
        ) : (
          <div className="none">Nothing matches.</div>
        )}
        {/* View all sits under the list, outside its scroll, as the prototype's foot */}
        {tok?.kind === 'tag' && cp && (() => {
          const i = tokList.findIndex((x) => x.viewAll)
          return i < 0 ? null : (
            <div className="foot">
              <button
                type="button"
                // alone, View all is not the pick: Enter sends there, so it is not drawn as marked
                className={`va${i === tok.act && tokList.length > 1 ? ' act' : ''}`}
                onMouseMove={() => tok.act !== i && setTok({ ...tok, act: i })}
                onMouseDown={(e) => {
                  e.preventDefault()
                  tokChoose(tokList[i]!)
                }}
              >
                <span className="lbl">
                  <span className="nmm">View all</span>
                </span>
              </button>
            </div>
          )
        })()}
        {tokCard && (
          <div className="tokcard" role="tooltip" style={{ top: tokCard.top }}>
            <span>{tokCard.text}</span>
          </div>
        )}
      </div>
      {saveOffer.node}
      {/* the prototype's ink: always drawn so it fades in and out; the line and its glow sweep while it runs */}
      <span
        className={`ask-ink${improving && !reducedMotion() ? ' on' : ''}`}
        {...(improving ? { role: 'progressbar', 'aria-label': 'Improving the prompt' } : { 'aria-hidden': true })}
      >
        <i />
      </span>
      {fetchingRepo > 0 && <div className="ask-progress" role="progressbar" aria-label={`Adding ${fetchingRepo} from the Repository`} />}
      {sourcesOpen && (
        <SourcePicker
          caseId={caseId}
          onClose={() => {
            setSourcesOpen(false)
            pickAt.current = null
            box.current?.focus()
          }}
          onConfirm={(items) => {
            setSourcesOpen(false)
            const at = pickAt.current ?? undefined
            pickAt.current = null
            if (cp) placeTags(items, at)
            else items.forEach(addTag)
          }}
        />
      )}
    </div>
    {/* New Chat's row under the box, as the prototype's .cmpu: "Prompts ⌄" at the left, the model at
        the right (LB-1562). It keeps its height while either is loading, so nothing jumps */}
    {modelPicker && (
    <div className={`ask-under${mini ? ' is-docked' : ''}`}>
      {dockRow && plusEl}
      {dockRow && improveEl}
      <PromptLibrary docked={mini} inRow onUse={takePrompt} />
      <span className="ask-under-sp" />
      {models.show && <ModelPicker models={models.models} pick={models.pick} onPick={models.setPick} />}
    </div>
    )}
    </>
  )
}
