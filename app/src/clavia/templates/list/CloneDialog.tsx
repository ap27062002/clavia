// Area A — the Clone dialog: title "Clone template", Name "<name> (copy)", Cancel and Clone
// (feat.templates-list.scope.clone, legal-template.clone.r.the-name-starts-as-a-copy,
// legal-template.clone.r.the-copy-sits-under-the-original-highlighted, legal-template.r.a-dialog-while-its-call-runs).
import { useCallback, useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import Ring from '@/clavia/shared/Ring'
import { cloneNameFor, cloneTemplate } from '@/clavia/templates/api/list'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { flashTemplate, placeCopyUnder } from '@/clavia/templates/list/listUi'

/** `of`: the row cloned; `taken`: the names the list has loaded, for "(copy 2)". */
export default function CloneDialog({ of, taken, onClose }: { of: { id: string; key: string; name: string }; taken: readonly string[]; onClose: () => void }) {
  const [name, setName] = useState(() => cloneNameFor(of.name, taken))
  const [busy, setBusy] = useState(false)
  const [refused, setRefused] = useState<string | null>(null)
  const sent = useRef(false)
  const [opener] = useState(() => document.activeElement as HTMLElement | null)
  useEffect(() => () => void (opener?.isConnected && opener.focus()), [opener])
  const typed = name.trim()

  const run = async (close: () => void) => {
    // off while Name is empty: Enter then does nothing and the dialog stays open
    if (!typed || sent.current) return
    sent.current = true
    setBusy(true)
    setRefused(null)
    try {
      const copy = await cloneTemplate(of.id, typed)
      setBusy(false)
      close()
      // under the original, highlighted once; the page stays on the list
      // a copy the server named no key for still landed: the list's re-read shows it, unplaced
      if (copy.key) {
        placeCopyUnder(copy.key, of.key)
        flashTemplate(copy.key)
      }
      toast(`Cloned as “${copy.name}”`)
    } catch (e) {
      sent.current = false
      setBusy(false)
      setRefused(isTemplateError(e) ? e.message : 'That did not go through. Try again.')
    }
  }

  // the name selected on opening, so typing replaces it (as Rename Playbook does)
  const input = useRef<HTMLInputElement | null>(null)
  const selectOnOpen = useCallback((el: HTMLInputElement | null) => {
    if (el && !input.current) requestAnimationFrame(() => (el.focus(), el.select()))
    input.current = el
  }, [])

  return (
    <ClaviaDialog label="Clone template" className="pb-confirm tpl-clone" onClose={onClose} busy={busy}>
      {(close) => (
        <>
          <h2 className="pb-dlg-t">Clone template</h2>
          {/* the prototype's tplCloneDialog: one field under the title, its label above it */}
          <label className="tpl-clone-l">
            <span>Name</span>
            <input
              ref={selectOnOpen}
              className="tpl-clone-in"
              type="text"
              value={name}
              aria-label="Name of the clone"
              spellCheck={false}
              disabled={busy}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  void run(close)
                }
              }}
            />
          </label>
          {refused && (
            <p className="pb-confirm-lead" role="alert" style={{ color: 'var(--danger, #B4472F)' }}>
              {refused}
            </p>
          )}
          <footer className="pb-confirm-foot">
            <button className="pb-btn" type="button" onClick={close} disabled={busy}>
              Cancel
            </button>
            <button className="pb-btn pb-btn--primary" type="button" disabled={!typed || busy} aria-busy={busy} onClick={() => void run(close)}>
              {busy && <Ring label="Cloning…" />}
              Clone
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}
