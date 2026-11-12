// A version's words when its Word preview fails (LB-580). A .docx version is drawn from its file;
// `Legal Intake | List Documents` no longer sends the words of a version it has a file to show
// by, so when the preview cannot fetch or draw that file, the words the page falls back to are
// read here instead: the live doc at the version's named revision (`GET /api/doc/<id>?atRev=<n>`),
// the same read the list used to make for every version on every read.
import { useEffect, useRef, useState } from 'react'
import type { DocBlock } from '@/clavia/data/intake'
import { useDocApi } from '@/data'
import { markdownAsPlainText } from '@/data/intakeRecords'
import { readFullDoc } from '@/data/liveDocMd'

/** The doc's answer as the plain paragraphs the words-only view draws, or null when it is not a document. */
export function versionWordsOf(body: unknown): DocBlock[] | null {
  const blocks = readFullDoc(body)
  if (!blocks) return null
  return blocks
    .flatMap((b) => markdownAsPlainText(b.md).split(/\n{2,}/))
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => ({ t: 'p' as const, v: part }))
}

/** Words read, by `<artifactId>@<revision>`: a named revision never changes, so one read serves the page. */
const asked = new Map<string, Promise<DocBlock[] | null>>()
/** How many versions' words are kept; the oldest read goes first. */
const WORDS_KEPT = 50

/**
 * The words of the version at `revision` of the live doc `artifactId`, read only while `want` is
 * true. `blocks` is undefined until they land, and stays undefined when they cannot be read: the
 * page then says what it said before, that the version is a file to download.
 */
export function useVersionWords(artifactId: string | undefined, revision: number | undefined, want: boolean) {
  const { callDoc } = useDocApi()
  // the Doc API hook's function changes from render to render: read from a ref, so the read runs once per version
  const doc = useRef(callDoc)
  doc.current = callDoc
  const key = want && artifactId && typeof revision === 'number' ? `${artifactId}@${revision}` : null
  const [got, setGot] = useState<{ key: string; blocks: DocBlock[] | null } | null>(null)

  useEffect(() => {
    if (!key || !artifactId) return
    let live = true
    let read = asked.get(key)
    if (!read) {
      read = doc.current({ method: 'GET', path: `/api/doc/${artifactId}?atRev=${revision}` }).then(versionWordsOf)
      asked.set(key, read)
      while (asked.size > WORDS_KEPT) asked.delete(asked.keys().next().value!)
      // a failed read is not kept: the next time the preview fails it is read again
      read.catch(() => asked.get(key) === read && asked.delete(key))
    }
    read.then(
      (blocks) => live && setGot({ key, blocks }),
      () => live && setGot({ key, blocks: null }),
    )
    return () => {
      live = false
    }
  }, [key, artifactId, revision])

  const mine = got && got.key === key ? got : null
  return { blocks: mine?.blocks?.length ? mine.blocks : undefined, loading: !!key && !mine }
}
