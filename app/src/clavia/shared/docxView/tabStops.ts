// Ours: Word's tab stops, drawn. docx-preview draws every tab as one em space (its `experimental`
// option measures real stops, but only with a live layout and a timer: the staging tree here is
// never laid out and the frame runs no script, so it cannot work here), so a contents line's page
// number sat beside its title, a header's centred title sat on the left, and a clause's words
// after "(a)" did not line up at its indent.
//
// Two steps, no layout read:
// - on the parsed tree (planTabs): the stop each tab goes to, from the paragraph's own stops and
//   its style's, its indents, the file's default stop, and an estimate of the words before the
//   tab. Each tab is swapped for a run marked with its plan's number; a positional tab (w:ptab,
//   which docx-preview drops) comes through prepareDocx as a marked w:sym (markPositionalTabs).
// - on the drawn page (layoutTabs): the words after each tab put at its stop. A line of labels
//   ("(a)", "1.2") is held to the stop by a minimum width; a short line with a centred or right
//   stop (a header) places its words at the stop; a contents line becomes a row of title, leader
//   and page number.
// Anything the estimate cannot place is left as docx-preview drew it. Every pass is one walk.
import {
  allParagraphs,
  indexLevels,
  indexStyles,
  MAX_DEPTH,
  paragraphIndent,
  paragraphLevel,
  points,
  styleChain,
  type ParsedDocument,
  type ParsedElement,
  type ParsedTabStop,
} from './parsedTree'

export type TabAlign = 'left' | 'center' | 'right'
export type Leader = 'none' | 'dot' | 'hyphen' | 'underscore' | 'middleDot'

export interface Stop {
  /** points from the text's left edge (the page margin, or the cell's) */
  pos: number
  align: TabAlign | 'clear' | 'bar'
  leader: Leader
}

export interface TabPlan {
  align: TabAlign
  /** points from the paragraph's left indent; a percentage of its width for a positional tab */
  at: number
  unit: 'pt' | '%'
  leader: Leader
  /** characters between the previous tab (or the paragraph's start) and this one */
  before: number
  /** characters after this tab to the paragraph's end */
  after: number
  /** where the paragraph's first words start, in points from its left indent (after a list number's box) */
  start: number
  /** a tab right after a right-aligned one, folded into it (collapseAfterRight) */
  collapsed?: boolean
}

/** The class a tab's run is drawn with, and the one holding its plan's number. */
export const TAB_CLASS = 'lbx-tab'
const PLAN_PREFIX = 'lbx-tab-'
/** The font a positional tab's stand-in w:sym names (markPositionalTabs). */
export const PTAB_FONT = 'lbxptab'

const DEFAULT_STOP = 36
// an average character, in points, for Word's usual 10-12pt text: only used to choose a stop
const CHAR_PT = 5.6
const WIDE = /[A-Z0-9MW%@]/

/**
 * The width of `text` as an estimate in points (wide letters and digits count more), on the low
 * side: a label held to a stop too near only grows to fit, where one sent a stop too far opens a gap.
 */
export function estimateWidth(text: string): number {
  let w = 0
  for (const ch of text) w += ch === ' ' ? 2.8 : WIDE.test(ch) ? 7.2 : CHAR_PT
  return w * 0.9
}

function leaderOf(value: string | undefined): Leader {
  switch (value) {
    case 'dot':
      return 'dot'
    case 'middleDot':
      return 'middleDot'
    case 'hyphen':
      return 'hyphen'
    case 'underscore':
    case 'heavy':
      return 'underscore'
    default:
      return 'none'
  }
}

function alignOf(value: string | undefined): Stop['align'] {
  switch (value) {
    case 'center':
      return 'center'
    case 'right':
    case 'end':
    case 'decimal':
      return 'right'
    case 'clear':
      return 'clear'
    case 'bar':
      return 'bar'
    default:
      return 'left'
  }
}

/**
 * A paragraph's tab stops: its style chain's, base first, then its own; a `clear` removes the stop
 * at that position (ECMA-376 §17.3.1.37).
 */
export function mergeStops(lists: (ParsedTabStop[] | undefined)[]): Stop[] {
  const at = new Map<number, Stop>()
  for (const list of lists) {
    for (const tab of list ?? []) {
      const pos = points(tab.position)
      if (pos === undefined) continue
      const key = Math.round(pos * 20)
      const align = alignOf(tab.style)
      if (align === 'clear') at.delete(key)
      else at.set(key, { pos, align, leader: leaderOf(tab.leader) })
    }
  }
  return [...at.values()].sort((a, b) => a.pos - b.pos)
}

/**
 * Where a tab at `x` goes (ECMA-376 §17.3.1.37, §17.15.1.25): the first custom stop past it, or the
 * hanging indent when that comes first, or the next default stop when no custom stop is left.
 */
export function nextStop(x: number, stops: Stop[], left: number, firstLine: number, defaultStop: number): Stop {
  let best: Stop | undefined
  for (const s of stops) {
    if (s.align === 'bar' || s.align === 'clear') continue
    if (s.pos > x + 0.5) {
      best = s
      break
    }
  }
  if (firstLine < 0 && left > x + 0.5 && (!best || left < best.pos)) best = { pos: left, align: 'left', leader: 'none' }
  if (best) return best
  const step = defaultStop > 0 ? defaultStop : DEFAULT_STOP
  return { pos: (Math.floor((x + 0.5) / step) + 1) * step, align: 'left', leader: 'none' }
}

export interface ParagraphTabs {
  stops: Stop[]
  left: number
  firstLine: number
  defaultStop: number
  /** the list number's text as drawn ("1.2"), when the paragraph is numbered with a tab after it */
  number?: string
  /** the text before each tab, and after the last */
  segments: string[]
  /** each tab's positional alignment, when it is a w:ptab */
  positional: (TabAlign | undefined)[]
}

export interface ParagraphPlan {
  tabs: (TabPlan | undefined)[]
  /** the list number's box, from the line's start to its tab's stop, in points */
  numberWidth?: number
}

/** Each tab's stop, from where the words before it are estimated to end. */
export function planParagraph(input: ParagraphTabs): ParagraphPlan {
  const { stops, left, firstLine, defaultStop, segments, positional } = input
  const start = left + firstLine
  let x = start
  let numberWidth: number | undefined
  let wordsStart = firstLine
  if (input.number !== undefined) {
    const stop = nextStop(start + estimateWidth(input.number), stops, left, firstLine, defaultStop)
    numberWidth = stop.pos - start
    x = stop.pos
    wordsStart = stop.pos - left
  }
  const tabs: (TabPlan | undefined)[] = []
  const total = segments.reduce((n, s) => n + s.length, 0)
  let seen = 0
  let carry: TabAlign = 'left'
  for (let i = 0; i < segments.length - 1; i++) {
    const words = segments[i]
    seen += words.length
    // words after a right tab end at it; after a centred one, half of them are past it
    x += carry === 'right' ? 0 : carry === 'center' ? estimateWidth(words) / 2 : estimateWidth(words)
    const pos = positional[i]
    if (pos) {
      const at = pos === 'left' ? 0 : pos === 'center' ? 50 : 100
      tabs.push({ align: pos, at, unit: '%', leader: 'none', before: words.length, after: total - seen, start: wordsStart })
      carry = pos
      continue
    }
    const stop = nextStop(x, stops, left, firstLine, defaultStop)
    const align = stop.align === 'center' || stop.align === 'right' ? stop.align : 'left'
    tabs.push({ align, at: stop.pos - left, unit: 'pt', leader: stop.leader, before: words.length, after: total - seen, start: wordsStart })
    x = stop.pos
    carry = align
  }
  return { tabs: collapseAfterRight(tabs), numberWidth }
}

/**
 * Two tabs in a row whose first is planned to a right stop and second past it: the words before
 * were estimated too wide, and Word sent the first tab to an earlier stop and the second to the
 * right one (a contents line, "Waiver<tab><tab>12"). The right stop moves to the second tab.
 */
export function collapseAfterRight(tabs: (TabPlan | undefined)[]): (TabPlan | undefined)[] {
  for (let i = 1; i < tabs.length; i++) {
    const prev = tabs[i - 1]
    const tab = tabs[i]
    if (!prev || !tab || tab.before !== 0 || prev.align !== 'right' || tab.align !== 'left' || prev.unit !== 'pt') continue
    tabs[i] = { ...prev, before: 0, after: tab.after }
    tabs[i - 1] = { ...prev, align: 'left', collapsed: true }
  }
  return tabs
}

/** The text of a parsed run tree, and each tab element in it, in order (depth-capped). */
function collectTabs(p: ParsedElement): { segments: string[]; tabs: { parent: ParsedElement; index: number; positional?: TabAlign }[] } {
  const segments = ['']
  const tabs: { parent: ParsedElement; index: number; positional?: TabAlign }[] = []
  const visit = (el: ParsedElement, depth: number) => {
    if (depth > MAX_DEPTH) return
    el.children?.forEach((child, index) => {
      if (child.type === 'tab') {
        tabs.push({ parent: el, index })
        segments.push('')
      } else if (child.type === 'symbol' && child.font === PTAB_FONT) {
        const code = String.fromCharCode(child.char ?? 0)
        tabs.push({ parent: el, index, positional: code === 'c' ? 'center' : code === 'r' ? 'right' : 'left' })
        segments.push('')
      } else if (child.type === 'instruction') {
        // a field's code is not drawn
      } else {
        if (typeof child.text === 'string') segments[segments.length - 1] += child.text
        else if (child.type === 'symbol' || child.type === 'footnoteReference') segments[segments.length - 1] += '·'
        visit(child, depth + 1)
      }
    })
  }
  visit(p, 0)
  return { segments, tabs }
}

/** The list number's text with each level's counter as one digit, for its width. */
function numberText(levelText: string): string {
  return levelText.replace(/%\d/g, '8')
}

export interface TabPlans {
  plans: TabPlan[]
  /** the distinct list-number widths in use, in hundredths of a point */
  numberWidths: Set<number>
}

/** The class that gives a list number its box (numberWidthCss). */
export const numberWidthClass = (hundredths: number) => `lbx-numw-${hundredths}`

/**
 * Plans every tab in the document and swaps each for a marked run (its em space kept, so the drawn
 * text is unchanged until layoutTabs), and marks each numbered paragraph with its number's box.
 */
export function planTabs(doc: ParsedDocument): TabPlans {
  const styles = indexStyles(doc)
  const levels = indexLevels(doc)
  const defaultStop = points(doc.settingsPart?.settings?.defaultTabStop) ?? DEFAULT_STOP
  const plans: TabPlan[] = []
  const numberWidths = new Set<number>()
  const { body, other } = allParagraphs(doc)
  for (const p of [...body, ...other]) {
    const level = paragraphLevel(p, styles, levels)
    const def = level?.def
    const numbered = !!def && !def.bullet && !!def.levelText && def.format !== 'none' && (def.suff ?? 'tab') === 'tab'
    const { segments, tabs } = collectTabs(p)
    if (tabs.length === 0 && !numbered) continue
    const chain = styleChain(styles.byId, p.styleName ?? styles.defaultParagraph)
    const stops = mergeStops([...chain.map((s) => s.paragraphProps?.tabs).reverse(), p.tabs])
    const { left, firstLine } = paragraphIndent(p, styles, level)
    const plan = planParagraph({
      stops,
      left,
      firstLine,
      defaultStop,
      number: numbered ? numberText(def?.levelText ?? '') : undefined,
      segments,
      positional: tabs.map((t) => t.positional),
    })
    if (plan.numberWidth !== undefined && plan.numberWidth > 0 && plan.numberWidth < 400) {
      const hundredths = Math.round(plan.numberWidth * 100)
      numberWidths.add(hundredths)
      p.className = [p.className, numberWidthClass(hundredths)].filter(Boolean).join(' ')
    }
    tabs.forEach((tab, i) => {
      const tabPlan = plan.tabs[i]
      if (!tabPlan) return
      const n = plans.push(tabPlan) - 1
      const parent = tab.parent
      if (!parent.children) return
      // a run docx-preview draws as <span class>, with the em space it drew for a tab (none for a
      // positional tab, which it never drew)
      parent.children[tab.index] = {
        type: 'run',
        className: `${TAB_CLASS} ${PLAN_PREFIX}${n}`,
        children: [{ type: 'text', text: tab.positional ? '' : '\u2003' }],
      }
    })
  }
  return { plans, numberWidths }
}

/** A list number's box, one rule per width in use: Word puts the words after it at its tab's stop. */
export function numberWidthCss(widths: Iterable<number>, className: string): string {
  return [...widths]
    .map((w) => `.${className} p.${numberWidthClass(w)}::before{display:inline-block;min-width:${(w / 100).toFixed(2)}pt;text-indent:0}`)
    .join('\n')
}

/** Rewrites each w:ptab as a marked w:sym that planTabs turns into a tab (docx-preview drops w:ptab). */
export function markPositionalTabs(xml: string): string {
  if (!xml.includes('<w:ptab')) return xml
  return xml.replace(/<w:ptab\b([^>]*?)\/>/g, (_tag, attrs: string) => {
    const align = /\bw:alignment="(\w+)"/.exec(attrs)?.[1]
    const code = align === 'center' ? '63' : align === 'right' ? '72' : '6C'
    return `<w:sym w:font="${PTAB_FONT}" w:char="${code}"/>`
  })
}

// ---- the drawn page ----

const LEADER_TEXT: Record<Exclude<Leader, 'none' | 'underscore'>, string> = {
  dot: ' .'.repeat(160),
  middleDot: ' ·'.repeat(160),
  hyphen: ' -'.repeat(160),
}

/** The frame's rules for the drawn tabs. */
export function tabCss(className: string): string {
  const c = className
  return [
    // a label wider than its stop keeps a gap before the words, as Word moves them to the next stop
    `.${c} .lbx-tabseg{display:inline-block;text-indent:0;box-sizing:border-box;padding-right:.3em}`,
    `.${c} .${GONE}{display:inline-block;width:0;overflow:hidden;vertical-align:top}`,
    `.${c} .lbx-tababs{position:absolute;text-indent:0}`,
    `.${c} .lbx-strut::before{content:"\\200b"}`,
    // the words before the first stop of a line whose last words flow (flowTail), held at the
    // line's start; an underlined tab's line drawn from those words to the stop
    `.${c} .lbx-tablead{position:absolute;top:0;text-indent:0;display:flex;align-items:baseline}`,
    `.${c} .lbx-tabfill{flex:1 1 0;min-width:0;height:0;align-self:baseline;border-bottom:1px solid currentColor;transform:translateY(.15em)}`,
    // words placed at a stop stay on one line (docx-preview's spans are pre-wrap)
    `.${c} :is(.lbx-tababs, .lbx-tabtail, .lbx-tablead), .${c} :is(.lbx-tababs, .lbx-tabtail, .lbx-tablead) *{white-space:pre}`,
    `.${c} p.lbx-tabrow{display:flex;align-items:baseline}`,
    `.${c} p.lbx-tabrow>.lbx-tabhead{flex:0 1 auto;min-width:0}`,
    `.${c} p.lbx-tabrow>.lbx-tabtail{flex:none;text-indent:0}`,
    `.${c} p.lbx-tabrow>.${TAB_CLASS}{flex:1 1 0;min-width:1em;overflow:hidden;white-space:nowrap;direction:rtl;text-indent:0}`,
    ...Object.entries(LEADER_TEXT).map(([k, text]) => `.${c} .lbx-leader-${k}::before{content:"${text}"}`),
    `.${c} .lbx-leader-underscore{border-bottom:1px solid currentColor}`,
  ].join('\n')
}

/**
 * Brings a tab out to be a child of its paragraph, splitting each element it sits in (a run, a link,
 * a tracked change) into the part before it and a shallow copy holding the part after. Nodes are
 * moved by hand: a Range per tab is updated on every later change to the tree, which made a file of
 * many tabs quadratic. Each move is of the tab's own following siblings, so the work is linear.
 */
function hoist(tab: HTMLElement, p: HTMLElement) {
  let depth = 0
  while (tab.parentElement && tab.parentElement !== p && depth++ < 16) {
    const parent = tab.parentElement
    if (tab.nextSibling) {
      const rest = parent.cloneNode(false) as HTMLElement
      rest.removeAttribute('id')
      while (tab.nextSibling) rest.appendChild(tab.nextSibling)
      parent.after(rest)
    }
    parent.after(tab)
    if (!parent.hasChildNodes() && !parent.id) parent.remove()
  }
}

/** The paragraph's children between two of its child tabs (or its start or end) moved into a span. */
function wrap(p: HTMLElement, after: Node | null, before: Node | null, className: string): HTMLElement {
  const span = p.ownerDocument.createElement('span')
  span.className = className
  let at = after ? after.nextSibling : p.firstChild
  p.insertBefore(span, at)
  while (at && at !== before) {
    const next = at.nextSibling
    span.appendChild(at)
    at = next
  }
  return span
}

function planOf(tab: Element, plans: TabPlan[]): TabPlan | undefined {
  for (const name of tab.classList) {
    if (name.startsWith(PLAN_PREFIX)) return plans[Number(name.slice(PLAN_PREFIX.length))]
  }
  return undefined
}

// a tab whose words were moved to its stop: its em space kept for copying, at no width
const GONE = 'lbx-tab-gone'
const MAX_TABS_LAID = 20000
const MAX_TABS_IN_PARAGRAPH = 64
const LABEL_MAX = 40
const SHORT_LINE_MAX = 120
const TAIL_MAX = 40

/** Puts each tab's words at its stop on the drawn pages (see the note at the top). */
export function layoutTabs(root: HTMLElement, plans: TabPlan[]): void {
  if (plans.length === 0) return
  const byParagraph = new Map<HTMLElement, HTMLElement[]>()
  for (const tab of root.querySelectorAll<HTMLElement>(`span.${TAB_CLASS}`)) {
    const p = tab.closest('p')
    if (!p) continue
    const list = byParagraph.get(p)
    if (list) list.push(tab)
    else byParagraph.set(p, [tab])
  }
  let budget = MAX_TABS_LAID
  for (const [p, tabs] of byParagraph) {
    // a paragraph of very many tabs, or tabs past the budget, are left as docx-preview drew them
    if (tabs.length > MAX_TABS_IN_PARAGRAPH || (budget -= tabs.length) < 0) continue
    const tabPlans = tabs.map((t) => planOf(t, plans))
    if (tabPlans.some((t) => !t)) continue
    layoutParagraph(p, tabs, tabPlans as TabPlan[])
  }
}

/** Whether a tab's run is underlined (read before the tab is brought out of it). */
function underlined(tab: HTMLElement, p: HTMLElement): boolean {
  for (let el: HTMLElement | null = tab; el && el !== p; el = el.parentElement) {
    if (/text-decoration[^;]*underline/.test(el.getAttribute('style') ?? '')) return true
  }
  return false
}

function layoutParagraph(p: HTMLElement, tabs: HTMLElement[], plans: TabPlan[]) {
  const lines = tabs.map((t) => underlined(t, p))
  for (const tab of tabs) hoist(tab, p)
  if (tabs.some((t) => t.parentElement !== p)) return
  const last = plans[plans.length - 1]
  const allLeftBefore = plans.slice(0, -1).every((t) => t.align !== 'center' && t.unit === 'pt')
  const numbered = /\bdocx-num-/.test(p.className)
  const total = plans[0].before + plans[0].after
  if (last.align === 'right' && last.unit === 'pt' && last.after <= TAIL_MAX && allLeftBefore) {
    // a contents line (or any line ending in a right stop): labels, then the words, a leader if
    // the stop has one, and the last words ending at the stop; the words before never run under them
    holdLabels(p, tabs.slice(0, -1), plans.slice(0, -1))
    contentsRow(p, tabs[tabs.length - 1], last, numbered)
  } else if (total <= SHORT_LINE_MAX && plans.some((t) => t.align !== 'left' || t.unit === '%')) {
    placeOnLine(p, tabs, plans, lines, numbered)
  } else {
    holdLabels(p, tabs, plans)
  }
}

/** Each label before a left stop held to the stop by a minimum width, while labels are short. */
function holdLabels(p: HTMLElement, tabs: HTMLElement[], plans: TabPlan[]) {
  // the first label starts where the first line's words start: after a list number's box
  let from = plans[0]?.start ?? 0
  let prev: Node | null = null
  for (let i = 0; i < tabs.length; i++) {
    const plan = plans[i]
    if (plan.collapsed) {
      tabs[i].classList.add(GONE)
      continue
    }
    if (plan.align === 'right' && plan.unit === 'pt') {
      // words after a right stop that cannot end at it start where the words before end, as in
      // Word ("1.ESTABLISHING THE ACADEMY" with its number's stop at 24pt): the tab takes no room
      const after = (plans[i + 1]?.before ?? plan.after) * CHAR_PT * 0.9
      if (after > plan.at - from) tabs[i].classList.add(GONE)
      return
    }
    if (plan.align !== 'left' || plan.unit !== 'pt' || plan.before > LABEL_MAX) return
    const width = plan.at - from
    if (width <= 0) return
    const seg = wrap(p, prev, tabs[i], 'lbx-tabseg')
    seg.style.minWidth = `${width.toFixed(2)}pt`
    tabs[i].classList.add(GONE)
    from = plan.at
    prev = tabs[i]
  }
}

/** A contents line: [title][leader][page number], the number ending at the stop. */
function contentsRow(p: HTMLElement, tab: HTMLElement, plan: TabPlan, numbered: boolean) {
  const head = wrap(p, null, tab, 'lbx-tabhead')
  const tail = wrap(p, tab, null, 'lbx-tabtail')
  if (numbered) head.style.textIndent = '0'
  if (plan.leader !== 'none') tab.classList.add(`lbx-leader-${plan.leader}`)
  p.replaceChildren(head, tab, tail)
  p.classList.add('lbx-tabrow')
  // a stop past the text's edge ends at the edge
  p.setAttribute('style', `${p.getAttribute('style') ?? ''};max-width:min(${plan.at.toFixed(2)}pt, 100%)`)
}

// a generous width per character, to keep words placed at a stop clear of the words before them
const CHAR_WIDE_PT = 6.5
// the text width assumed for a positional tab's percentage (a portrait page's text, in points)
const LINE_PT = 450

/**
 * Whether every placed run of words starts after the words before it, by a generous estimate: a
 * line where they might overlap is left as docx-preview drew it.
 */
export function fitsOnLine(plans: TabPlan[]): boolean {
  let x = (plans[0]?.start ?? 0) + plans[0].before * CHAR_WIDE_PT
  for (let i = 0; i < plans.length; i++) {
    const plan = plans[i]
    if (plan.collapsed) continue
    const words = (plans[i + 1]?.before ?? plan.after) * CHAR_WIDE_PT
    const at = plan.unit === '%' ? (plan.at / 100) * LINE_PT : plan.at
    const from = plan.align === 'right' ? at - words : plan.align === 'center' ? at - words / 2 : at
    if (from < x + 2) return false
    x = from + words
  }
  return true
}

/**
 * A short line: the words after each tab placed at their stop (a header's centre and right). When
 * the last stop is a left one (and no list number is drawn first), its words stay in the paragraph's
 * flow instead (flowTail), so they wrap at the text's edge as Word wraps them.
 */
function placeOnLine(p: HTMLElement, tabs: HTMLElement[], plans: TabPlan[], lines: boolean[], numbered: boolean) {
  if (!fitsOnLine(plans)) return
  let last = plans.length - 1
  while (last > 0 && plans[last].collapsed) last--
  if (!numbered && !plans[last].collapsed && plans[last].align === 'left' && plans[last].unit === 'pt') {
    flowTail(p, tabs, plans, lines, last)
    return
  }
  const doc = p.ownerDocument
  p.style.position = 'relative'
  // a line with no words before its first tab keeps its height with a strut drawn by CSS: a
  // character in the text would be copied with it
  if (plans[0].before === 0) {
    const strut = doc.createElement('span')
    strut.className = 'lbx-strut'
    p.prepend(strut)
  }
  tabs.forEach((tab, i) => {
    const plan = plans[i]
    tab.classList.add(GONE)
    if (plan.collapsed) return
    const seg = wrap(p, tab, tabs[i + 1] ?? null, 'lbx-tababs')
    // a stop past the text's edge is held at the edge
    const left = plan.unit === '%' ? `${plan.at.toFixed(2)}%` : `min(${plan.at.toFixed(2)}pt, 100%)`
    const shift = plan.align === 'left' ? '' : `;transform:translateX(${plan.align === 'center' ? -50 : -100}%)`
    seg.setAttribute('style', `left:${left}${shift}`)
  })
}

/**
 * A line whose last words follow a left stop: the paragraph's first line starts at that stop
 * (text-indent), so the words after it flow and wrap back to the paragraph's indent, as in Word
 * (loop2: "IC estimates that<tab><tab> person-years of effort …" ran off the page in one unbroken
 * line). The words before it are held where they were placed, out of the flow: the first ones at the
 * line's start in a box as wide as the stop, any between at their own stops. When every tab up to the
 * stop is underlined and no words sit between them, the box draws the tabs' line to the stop.
 */
function flowTail(p: HTMLElement, tabs: HTMLElement[], plans: TabPlan[], lines: boolean[], last: number) {
  const doc = p.ownerDocument
  const stop = plans[last]
  const start = plans[0]?.start ?? 0
  p.style.position = 'relative'
  const lead = wrap(p, null, tabs[0], 'lbx-tablead')
  // a stop past the text's edge is held at the edge (review of #623): the words after it then start
  // on the next line, as Word wraps a word that does not fit after a tab
  lead.setAttribute('style', `left:${start.toFixed(2)}pt;width:min(${Math.max(0, stop.at - start).toFixed(2)}pt, 100%)`)
  let between = ''
  tabs.forEach((tab, i) => {
    tab.classList.add(GONE)
    if (i === last) return
    if (i > last || plans[i].collapsed) return
    const seg = wrap(p, tab, tabs[i + 1] ?? null, 'lbx-tababs')
    between += seg.textContent ?? ''
    const plan = plans[i]
    const left = plan.unit === '%' ? `${plan.at.toFixed(2)}%` : `min(${plan.at.toFixed(2)}pt, 100%)`
    const shift = plan.align === 'left' ? '' : `;transform:translateX(${plan.align === 'center' ? -50 : -100}%)`
    // on the first line: its place in the flow is after the indent, which may be the next line
    seg.setAttribute('style', `top:0;left:${left}${shift}`)
    if (!seg.hasChildNodes()) seg.remove()
  })
  wrap(p, tabs[last], null, 'lbx-tabflow')
  if (between.trim() === '' && lines.slice(0, last + 1).every(Boolean)) {
    const fill = doc.createElement('span')
    fill.className = 'lbx-tabfill'
    lead.append(fill)
  }
  p.setAttribute('style', `${p.getAttribute('style') ?? ''};text-indent:min(${stop.at.toFixed(2)}pt, 100%)`)
}
