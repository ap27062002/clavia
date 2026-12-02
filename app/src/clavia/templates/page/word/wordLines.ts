// Area E — the pure parts of the Word screens, kept apart so tests run them without a DOM.
import type { TemplateStatus } from '@/clavia/data/templates'
import { serverMay, type GetAnswer } from '@/clavia/templates/page/pageRead'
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

/**
 * The header's button with the company's SharePoint connection maybe down (`down`): still Open in Word in Word mode,
 * for who may change the template now (`readOnlyForMe` false: the owner, a Legal Admin or an Editor, not read only);
 * pressing it asks to sign in
 * (legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in). Never Download in Word mode.
 */
export function headerWordKind(live: boolean, down: boolean, readOnlyForMe: boolean, may: (a: 'open-in-editor' | 'download') => boolean) {
  return wordButtonKind(live, (a) => (a === 'open-in-editor' && down ? !readOnlyForMe : may(a)))
}

/**
 * What the header asks before it draws that button: the page's `can`, except Download on a template the server read,
 * which the server's rights alone decide, as the row's Download does (legal-template.download.r.who-may). So an older
 * version on show does not take the header's Download away: the file is still the draft or the published version
 * (legal-template.download.r.the-header-download-in-clavia-mode, r.who-gets-which-version), never the older one.
 */
export function headerMay(
  can: (a: 'open-in-editor' | 'download') => boolean,
  serverRead: Pick<GetAnswer, 'rights'> | undefined,
  status: TemplateStatus,
): (a: 'open-in-editor' | 'download') => boolean {
  return (a) => (a === 'download' && serverRead ? serverMay('download', serverRead.rights, status) : can(a))
}

/** Word mode with SharePoint down: the content stays read only, never moved to Clavia's editor, until it is back
 *  (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). */
export const SHAREPOINT_DOWN_LINE = 'Templates are edited in Word, and SharePoint is not connected. The wording stays read only here until it is connected again.'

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
