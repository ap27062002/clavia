// Deleting a playbook asks first, so a stray click on Delete changes nothing. A confirmed
// delete goes out at once, with no Undo after it (LB-599, deletePlaybook.ts).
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
