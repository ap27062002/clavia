// An answer's text on screen: the markdown the agent writes, drawn in the prototype's
// prose. Paragraphs, lists, headings (as bold lines), tables, fenced code, inline code,
// links, **bold**, *italic* and [n] cites — what the platform's Copilot block renders too.
import type { ReactNode } from 'react'
import { Glyph } from '@/clavia/chat/sources'
import type { Cite } from '@/clavia/chat/types'

const SAFE_URL = /^(https?:|mailto:|\/)/i

/* inline marks: `code`, [text](url), **bold**, *italic* / _italic_, [n] cites */
function inline(text: string, cites: Cite[] | undefined, onCite: (c: Cite) => void, key = ''): ReactNode[] {
  const out: ReactNode[] = []
  const re = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|(?<![*\w])\*([^*\n]+)\*(?!\*)|(?<![\w])_([^_\n]+)_(?![\w])|\[(\d+)\]/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const k = `${key}${m.index}`
    if (m[1] != null) out.push(<code key={k} className="prose-code">{m[1]}</code>)
    else if (m[2] != null) {
      const href = m[3]!
      out.push(
        SAFE_URL.test(href) ? (
          <a key={k} className="prose-a" href={href} target="_blank" rel="noreferrer noopener">
            {inline(m[2], cites, onCite, `${k}a`)}
          </a>
        ) : (
          m[2]
        ),
      )
    } else if (m[4] != null) out.push(<b key={k}>{inline(m[4], cites, onCite, `${k}b`)}</b>)
    else if (m[5] != null || m[6] != null) out.push(<i key={k}>{m[5] ?? m[6]}</i>)
    else {
      const c = cites?.[Number(m[7]) - 1]
      if (c)
        out.push(
          <button key={k} className="cite" type="button" title={c.title} aria-label={`Source: ${c.title}`} onClick={() => onCite(c)}>
            <span className="cite-mark" aria-hidden="true">
              <Glyph source={c.source} cls="cite-ic" />
            </span>
            {c.label ?? c.title}
          </button>,
        )
    }
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

const BULLET = /^\s*[-*•+]\s+/
const NUMBERED = /^\s*\d+[.)]\s+/
const HEADING = /^\s*#{1,6}\s+/
const FENCE = /^\s*(```|~~~)/
const RULE = /^\s*([-*_])(\s*\1){2,}\s*$/
const QUOTE = /^\s*>\s?/
const TABLE_SEP = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/
const cells = (row: string) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim())

/**
 * Blank lines make paragraphs; lines led by a dash make a list, as do the agent's markdown
 * lists (`*`, `1.`), even straight after a line of text in the same paragraph.
 */
export function Prose({ text, cites, onCite }: { text: string; cites?: Cite[]; onCite: (c: Cite) => void }) {
  const out: ReactNode[] = []
  const lines = text.replace(/\r\n?/g, '\n').split('\n')
  let para: string[] = []
  let list: { ordered: boolean; items: string[] } | null = null
  let n = 0
  const flush = () => {
    if (para.length) out.push(<p key={n++} className="prose-p">{inline(para.join(' '), cites, onCite)}</p>)
    if (list) {
      const items = list.items.map((l, j) => <li key={j}>{inline(l, cites, onCite)}</li>)
      out.push(list.ordered ? <ol key={n++} className="prose-ol">{items}</ol> : <ul key={n++} className="prose-ul">{items}</ul>)
    }
    para = []
    list = null
  }
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]!
    if (FENCE.test(l)) {
      flush()
      const body: string[] = []
      while (++i < lines.length && !FENCE.test(lines[i]!)) body.push(lines[i]!)
      out.push(
        <pre key={n++} className="prose-pre">
          <code>{body.join('\n')}</code>
        </pre>,
      )
      continue
    }
    // a table: a row of cells over a separator row
    if (l.includes('|') && TABLE_SEP.test(lines[i + 1] ?? '')) {
      flush()
      const head = cells(l)
      const body: string[][] = []
      i += 1
      while (i + 1 < lines.length && lines[i + 1]!.includes('|') && lines[i + 1]!.trim()) body.push(cells(lines[++i]!))
      out.push(
        <div key={n++} className="prose-table">
          <table>
            <thead>
              <tr>{head.map((c, j) => <th key={j}>{inline(c, cites, onCite)}</th>)}</tr>
            </thead>
            <tbody>
              {body.map((r, j) => (
                <tr key={j}>{head.map((_, k) => <td key={k}>{r[k] ? inline(r[k]!, cites, onCite) : '-'}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>,
      )
      continue
    }
    const ordered = NUMBERED.test(l)
    if (!l.trim()) flush()
    else if (RULE.test(l)) {
      flush()
      out.push(<hr key={n++} className="prose-hr" />)
    } else if (ordered || BULLET.test(l)) {
      if (para.length || (list && list.ordered !== ordered)) flush()
      list ??= { ordered, items: [] }
      list.items.push(l.replace(ordered ? NUMBERED : BULLET, ''))
    } else if (HEADING.test(l)) {
      flush()
      para = [`**${l.replace(HEADING, '').trim()}**`]
      flush()
    } else if (QUOTE.test(l)) {
      flush()
      const body = [l.replace(QUOTE, '')]
      while (i + 1 < lines.length && QUOTE.test(lines[i + 1]!)) body.push(lines[++i]!.replace(QUOTE, ''))
      out.push(<blockquote key={n++} className="prose-quote">{inline(body.join(' '), cites, onCite)}</blockquote>)
    } else if (list && /^\s{2,}\S/.test(l)) {
      // a wrapped list item continues the item above it
      const items = (list as { items: string[] }).items
      items[items.length - 1] += ` ${l.trim()}`
    } else {
      if (list) flush()
      para.push(l.trim())
    }
  }
  flush()
  return <div className="prose">{out}</div>
}

/** Markdown with no cites, for a question or a note. */
export function Markdown({ text }: { text: string }) {
  return <Prose text={text} onCite={() => {}} />
}
