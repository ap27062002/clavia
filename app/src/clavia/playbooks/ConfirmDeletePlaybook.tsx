// Deleting a playbook asks first. The prototype deletes on the click and offers Undo
// (deleteWithUndo.ts); the team asked for a question before it as well, so a stray click on
// Delete changes nothing. The Undo still follows a confirmed delete.
import { useCallback, useState } from 'react'
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'

/** `ask(name, run)` opens the question; `run` happens only on Delete. Render `dialog` once. */
export function useConfirmDeletePlaybook() {
  const [pending, setPending] = useState<{ name: string; run: () => void } | null>(null)
  const ask = useCallback((name: string | undefined, run: () => void) => setPending({ name: name?.trim() || 'Untitled playbook', run }), [])
  const dialog = pending ? (
    <ClaviaConfirm
      title="Delete Playbook"
      lead={`This will permanently delete “${pending.name}” with its clauses and versions, even if it was published or a contract uses it.`}
      action="Delete"
      onConfirm={pending.run}
      onClose={() => setPending(null)}
    />
  ) : null
  return { ask, dialog }
}
