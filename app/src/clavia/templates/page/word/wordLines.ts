// Area E — the pure parts of the Word screens, kept apart so tests run them without a DOM.
import type { WordPara } from '@/clavia/templates/page/word/types-word'

/**
 * Which button the header shows where Open in Word stands, if any: Open in Word in live Word mode for who may open
 * it (legal-template.open-in-editor.r.who-may-and-in-which-mode, r.a-commenter-is-not-offered-open-in-word,
 * r.not-for-a-read-only-template), else Download for who may download (legal-template.download.r.the-header-download-in-clavia-mode).
 */
export function wordButtonKind(live: boolean, can: (a: 'open-in-editor' | 'download') => boolean): 'open' | 'download' | null {
  if (live) return can('open-in-editor') ? 'open' : null
  return can('download') ? 'download' : null
}

/** "You have it open in Word" / "Grace Coleman has it open in Word" / "You and Grace Coleman have it open in Word". */
export function openInWordLine(openedBy: string[], me: string, nameOf: (id: string) => string): string {
  if (!openedBy.length) return ''
  const names = [...openedBy].sort((a, b) => (a === me ? -1 : b === me ? 1 : 0)).map((id) => (id === me ? 'You' : nameOf(id)))
  const who = names.length === 1 ? names[0]! : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
  return `${who} ${names.length === 1 && names[0] !== 'You' ? 'has' : 'have'} it open in Word`
}

/** The Word file as lines of text (a heading starts "# "), and back, for the simulated Word session. */
export const parasToText = (paras: WordPara[]) => paras.map((p) => (p.kind === 'heading' ? `# ${p.text}` : p.text)).join('\n')
export const textToParas = (text: string): WordPara[] =>
  text
    .split('\n')
    .filter((l) => l.trim())
    .map((l) => (l.startsWith('# ') ? { kind: 'heading', text: l.slice(2) } : { kind: 'body', text: l }))
