// Area B — the small publish box under Publish (legal-template-version.open-publish-box): first time, replacing,
// a Draft brought back from the archive, already published, and the line for suggestions still waiting.
// Opening it makes no call: it is drawn from what the page has read (publishBoxOf). Publish vN in it is
// legal-template-version.publish; Cancel closes it and changes nothing.
import { useState } from 'react'
import { toast } from 'sonner'
import { useTemplateStore } from '@/clavia/data/templateStore'
import type { Template } from '@/clavia/data/templates'
import { Popover } from '@/clavia/shared/Menus'
import { RingWords } from '@/clavia/shared/Ring'
import { isTemplateError, nowIso } from '@/clavia/templates/api/_shared'
import { publish, publishBoxOf } from '@/clavia/templates/api/publish'
import { lookAgain } from '@/clavia/templates/page/publish/lookAgain'
import './publish.css'

type Phase = { kind: 'idle' } | { kind: 'publishing' } | { kind: 'looking' } | { kind: 'refused'; words: string }

export default function PublishBox({ t, anchor, onClose }: { t: Template; anchor: HTMLElement; onClose: () => void }) {
  const suggestions = useTemplateStore((s) => s.suggestions)
  const [phase, setPhase] = useState<Phase>({ kind: 'idle' })
  // worked out again on every read, so the number and the count are those at the press (r.the-draft-as-it-stands-at-the-press)
  const box = publishBoxOf(t, suggestions)
  const busy = phase.kind === 'publishing' || phase.kind === 'looking'

  const press = async () => {
    const number = box.number
    const pressedAt = nowIso()
    setPhase({ kind: 'publishing' })
    try {
      const v = await publish(t.id)
      toast(`v${v.number} is published.`)
      onClose()
    } catch (e) {
      if (isTemplateError(e)) return setPhase({ kind: 'refused', words: e.message })
      // the answer was lost: read again before saying nothing was made (r.a-lost-answer-looks-again)
      setPhase({ kind: 'looking' })
      if (await lookAgain(t.id, number, pressedAt)) {
        toast(`v${number} is published.`)
        onClose()
      } else setPhase({ kind: 'refused', words: 'The publish did not go through. Try again.' })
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
          <button className="btn" type="button" disabled={busy} onClick={onClose}>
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
