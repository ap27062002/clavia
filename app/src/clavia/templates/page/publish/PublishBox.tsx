// Area B — the small publish box under Publish (legal-template-version.open-publish-box): first time, replacing,
// a Draft brought back from the archive, already published, and the line for suggestions still waiting.
// LB-1546: opening it makes no call (the book): its words are drawn from the page's Read get, which says what Publish
// would do (publishBoxOf). Publish vN in it is Manage publish (legal-template-version.publish); Cancel closes it and
// changes nothing. A refusal shows the server's own words in the box, which stays open: a taken name, an archived
// template, or a publish whose second write failed and which the server put back
// (dec.2026-11-29.a-half-done-publish-is-undone).
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import type { Template } from '@/clavia/data/templates'
import { Popover } from '@/clavia/shared/Menus'
import { RingWords } from '@/clavia/shared/Ring'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { publish, publishBoxOf } from '@/clavia/templates/api/publish'
import type { GetAnswer } from '@/clavia/templates/page/pageRead'
import { lookAgain } from '@/clavia/templates/page/publish/lookAgain'
import { isNoAnswer, templateWritten } from '@/data/templateCall'
import './publish.css'
import { rereadWording } from '@/clavia/templates/api/editorDoc'

type Phase = { kind: 'idle' } | { kind: 'publishing' } | { kind: 'looking' } | { kind: 'refused'; words: string }

/** legal-template-version.publish.r.a-lost-answer-looks-again: still not there after 30 seconds. */
const DID_NOT_GO_THROUGH = 'The publish did not go through. Try again.'

export default function PublishBox({
  t,
  server,
  anchor,
  onClose,
  onBusy,
}: {
  t: Template
  server: GetAnswer
  anchor: HTMLElement
  onClose: () => void
  /** told while a publish is going, so the header's button does not close the box under it */
  onBusy?: (busy: boolean) => void
}) {
  const [phase, setPhase] = useState<Phase>({ kind: 'idle' })
  // drawn again on every read of the page (every write re-reads it), so the number and the count are those of now
  const box = publishBoxOf(server)
  const busy = phase.kind === 'publishing' || phase.kind === 'looking'
  useEffect(() => {
    onBusy?.(busy)
    return () => onBusy?.(false)
  }, [busy, onBusy])

  const press = async () => {
    const number = box.number
    setPhase({ kind: 'publishing' })
    try {
      const v = await publish(t.id)
      toast(`v${v.number || number} is published.`)
      onClose()
    } catch (e) {
      if (!isNoAnswer(e)) return setPhase({ kind: 'refused', words: isTemplateError(e) ? e.message : DID_NOT_GO_THROUGH })
      // the answer was lost (the call never landed, or came back empty): read again before saying nothing was made
      // (r.a-lost-answer-looks-again)
      setPhase({ kind: 'looking' })
      const made = await lookAgain(t.id, number)
      // either way the page reads again: the header, Details and the list show the template as the server has it
      templateWritten()
      void rereadWording(t.id).catch(() => undefined)
      if (made) {
        toast(`v${number} is published.`)
        onClose()
      } else setPhase({ kind: 'refused', words: DID_NOT_GO_THROUGH })
    }
  }

  return (
    <Popover anchor={anchor} onClose={() => !busy && onClose()} className="tpl-pub" label="Publish" alignRight>
      <p className="tpl-pub-t">{box.title}</p>
      {box.lines.map((l) => (
        <p key={l} className={l.includes('suggested change') ? 'tpl-pub-l is-warn' : 'tpl-pub-l'}>
          {l}
        </p>
      ))}
      {phase.kind === 'refused' && (
        <p className="tpl-pub-err" role="alert">
          {phase.words}
        </p>
      )}
      {box.case !== 'already-published' && (
        <div className="tpl-pub-foot">
          {busy && <RingWords label={phase.kind === 'looking' ? 'Still publishing…' : 'Publishing…'} />}
          <span className="pb-grow" />
          <button className="btn btn-quiet" type="button" disabled={busy} onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn--primary" type="button" disabled={busy} onClick={() => void press()}>
            Publish v{box.number}
          </button>
        </div>
      )}
    </Popover>
  )
}
