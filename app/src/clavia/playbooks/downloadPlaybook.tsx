// Download, on a row of the Playbooks list, as the enterprise chat's Playbooks page offers it
// (its row menu's downloadFile, hidden only for an artifact of type application). There it
// fetches the artifact's stored `pageInputs.downloadUrl`, named by the artifact's name. A
// playbook here has no stored file, so the file is made from the playbook itself, the way a
// template's Download makes one (TemplatePage's toWord): a document Word opens, named by the
// playbook. The owner gets the playbook as it reads now; anyone else the version published,
// the only one they were shown.
import { useEffect } from 'react'
import { toast } from 'sonner'
import JSZip from 'jszip'

import { usePlaybookClauses, usePlaybookVersions, type PlaybookRow } from '@/data'
import type { PlaybookSnap } from '@/clavia/data/playbooks'
import { parseSnapshot, toClause } from '@/clavia/playbooks/playbookModel'
import { safeFileName, saveBlob } from '@/lib/saveFile'

// XML 1.0 forbids these wherever they appear, so Word reads a file that holds one as corrupt.
// Text pasted from Word carries \v and \f; they are dropped along with the rest.
// eslint-disable-next-line no-control-regex
const XML_FORBIDDEN = /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g

const esc = (x: string) =>
  x.replace(XML_FORBIDDEN, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Word's own type for a .docx: what the file is saved as, so Word opens it as a document. */
export const PLAYBOOK_DOCX_TYPE = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'

/** One paragraph of body text, carrying one of the file's own paragraph styles (or none). */
const para = (text: string, style?: string) =>
  `<w:p>${style ? `<w:pPr><w:pStyle w:val="${style}"/></w:pPr>` : ''}<w:r><w:t xml:space="preserve">${esc(text)}</w:t></w:r></w:p>`

/** A label and its words as one paragraph, the label bold; nothing at all when the words are empty. */
const line = (label: string, words: string | undefined): string =>
  words?.trim()
    ? `<w:p><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(label)}:</w:t></w:r>` +
      `<w:r><w:t xml:space="preserve"> ${esc(words)}</w:t></w:r></w:p>`
    : ''

/** The file's styles: the title, and the section headings under it. */
const DOCX_STYLES =
  '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
  '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
  '<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Georgia" w:hAnsi="Georgia"/><w:sz w:val="24"/></w:rPr></w:rPrDefault></w:docDefaults>' +
  '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>' +
  '<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:pPr><w:spacing w:after="360"/></w:pPr>' +
  '<w:rPr><w:sz w:val="40"/><w:b w:val="0"/></w:rPr></w:style>' +
  '<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:pPr><w:spacing w:before="360" w:after="120"/></w:pPr>' +
  '<w:rPr><w:sz w:val="28"/></w:rPr></w:style>' +
  '<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:pPr><w:spacing w:before="240" w:after="120"/></w:pPr>' +
  '<w:rPr><w:sz w:val="24"/></w:rPr></w:style>' +
  '</w:styles>'

const CONTENT_TYPES =
  '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
  '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
  '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
  '<Default Extension="xml" ContentType="application/xml"/>' +
  `<Override PartName="/word/document.xml" ContentType="${PLAYBOOK_DOCX_TYPE}.main+xml"/>` +
  '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
  '</Types>'

const ROOT_RELS =
  '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
  '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
  '</Relationships>'

const DOC_RELS =
  '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
  '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
  '</Relationships>'

/** The playbook's body: its title and description, then each section and each clause with its positions. */
function playbookBody(pb: Pick<PlaybookSnap, 'name' | 'description' | 'clauses'>): string {
  const name = pb.name || 'Untitled playbook'
  let section = ''
  return (
    para(name, 'Title') +
    (pb.description?.trim() ? para(pb.description) : '') +
    pb.clauses
      .map((c, i) => {
        const head = (c.section || 'General') !== section ? para((section = c.section || 'General'), 'Heading1') : ''
        return (
          head +
          para(`${i + 1}. ${c.topic || 'Untitled clause'}`, 'Heading2') +
          line('Covers', c.covers) +
          line('Starting position', c.preferred) +
          line('Drafting', c.preferred_language) +
          c.fallbacks.map((f, n) => line(`Fallback ${n + 1}`, f.text) + line('Drafting', f.language)).join('') +
          line('Not acceptable', c.walkaway) +
          line('Drafting', c.walkaway_language)
        )
      })
      .join('')
  )
}

/**
 * The playbook as a Word .docx: a real package holding `word/document.xml` with the playbook's
 * sections and each clause's positions, and `word/styles.xml` for the title and the section
 * headings. Answers the file itself, for the caller to name and save.
 */
export async function playbookAsWord(pb: Pick<PlaybookSnap, 'name' | 'description' | 'clauses'>): Promise<Blob> {
  const document =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' +
    playbookBody(pb) +
    '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr>' +
    '</w:body></w:document>'
  const zip = new JSZip()
  zip.file('[Content_Types].xml', CONTENT_TYPES)
  zip.file('_rels/.rels', ROOT_RELS)
  zip.file('word/document.xml', document)
  zip.file('word/styles.xml', DOCX_STYLES)
  zip.file('word/_rels/document.xml.rels', DOC_RELS)
  return zip.generateAsync({ type: 'blob', mimeType: PLAYBOOK_DOCX_TYPE })
}

/** The file's name: the playbook's, without the characters a file name cannot hold or XML forbids. */
export const playbookFileName = (name: string | undefined) =>
  `${safeFileName((name || '').replace(XML_FORBIDDEN, ''), 'Untitled playbook')}.docx`

function save(pb: Pick<PlaybookSnap, 'name' | 'description' | 'clauses'>) {
  void playbookAsWord(pb)
    .then((file) => saveBlob(file, playbookFileName(pb.name)))
    .catch(() => toast("Couldn't download this playbook. Try again."))
}

/**
 * Reads what one Download needs, saves the file, and says it is done. Mounted for one row at
 * a time by the list; `mine` picks the playbook as it reads now over the version published.
 */
export function PlaybookDownload({ row, mine, onDone }: { row: PlaybookRow; mine: boolean; onDone: () => void }) {
  const { clauses, loading: clausesLoading, error: clausesError } = usePlaybookClauses(mine ? row.playbook_key : undefined)
  const { versions, loading: versionsLoading, error: versionsError } = usePlaybookVersions(mine ? undefined : row.playbook_key)
  const loading = mine ? clausesLoading : versionsLoading
  const error = mine ? clausesError : versionsError
  // the clauses or versions are still being read: say so, so the click is not lost (LB-571)
  useEffect(() => {
    if (!loading) return
    const id = toast('Preparing the download…', { duration: Infinity })
    return () => {
      toast.dismiss(id)
    }
  }, [loading])
  useEffect(() => {
    if (loading) return
    const published = versions.find((v) => v.number === row.published_version)
    const snap = mine
      ? { name: row.name ?? '', description: row.description ?? '', clauses: clauses.map(toClause) }
      : published && parseSnapshot(published, row.name ?? '')
    if (error || !snap || ('unreadable' in snap && snap.unreadable)) toast("Couldn't download this playbook. Try again.")
    else save(snap)
    onDone()
    // one file per mount: the list mounts this again for the next Download
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading])
  return null
}
