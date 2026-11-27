// Download, on a row of the Playbooks list, as the enterprise chat's Playbooks page offers it
// (its row menu's downloadFile, hidden only for an artifact of type application). There it
// fetches the artifact's stored `pageInputs.downloadUrl`, named by the artifact's name. A
// playbook here has no stored file, so the file is made from the playbook itself, the way a
// template's Download makes one (TemplatePage's toWord): a document Word opens, named by the
// playbook. The owner gets the playbook as it reads now; anyone else the version published,
// the only one they were shown.
import { useEffect } from 'react'
import { toast } from 'sonner'

import { usePlaybookClauses, usePlaybookVersions, type PlaybookRow } from '@/data'
import type { PlaybookSnap } from '@/clavia/data/playbooks'
import { parseSnapshot, toClause } from '@/clavia/playbooks/playbookModel'
import { safeFileName, saveBlob } from '@/lib/saveFile'

const esc = (x: string) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** The playbook as a document Word opens: its sections, and each clause's positions. */
export function playbookAsWord(pb: Pick<PlaybookSnap, 'name' | 'description' | 'clauses'>): string {
  const name = pb.name || 'Untitled playbook'
  const line = (label: string, words: string | undefined) => (words?.trim() ? `<p><b>${label}:</b> ${esc(words)}</p>` : '')
  let section = ''
  const body = pb.clauses
    .map((c, i) => {
      const head = (c.section || 'General') !== section ? `<h2>${esc((section = c.section || 'General'))}</h2>` : ''
      return (
        head +
        `<h3>${i + 1}. ${esc(c.topic || 'Untitled clause')}</h3>` +
        line('Covers', c.covers) +
        line('Starting position', c.preferred) +
        line('Drafting', c.preferred_language) +
        c.fallbacks.map((f, n) => line(`Fallback ${n + 1}`, f.text) + line('Drafting', f.language)).join('') +
        line('Not acceptable', c.walkaway) +
        line('Drafting', c.walkaway_language)
      )
    })
    .join('')
  return (
    `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${esc(name)}</title>` +
    `<style>body{font-family:Georgia,serif;font-size:12pt;line-height:1.5}h1{font-size:20pt;font-weight:normal;margin:0 0 18pt}h2{font-size:14pt;margin:18pt 0 6pt}h3{font-size:12pt;margin:12pt 0 6pt}p{margin:0 0 8pt}</style></head>` +
    `<body><h1>${esc(name)}</h1>${pb.description?.trim() ? `<p>${esc(pb.description)}</p>` : ''}${body}</body></html>`
  )
}

/** The file's name: the playbook's, without the characters a file name cannot hold. */
export const playbookFileName = (name: string | undefined) => `${safeFileName(name, 'Untitled playbook')}.doc`

function save(pb: Pick<PlaybookSnap, 'name' | 'description' | 'clauses'>) {
  saveBlob(new Blob(['﻿' + playbookAsWord(pb)], { type: 'application/msword' }), playbookFileName(pb.name))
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
