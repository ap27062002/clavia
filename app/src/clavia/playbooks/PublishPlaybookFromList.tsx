// Publish from the Playbooks list's row menu: the same dialog the canvas opens, over the
// list. It reads the playbook through the editor, because publishing needs what the editor
// knows — the clauses (for "has it changed since"), the versions, and the save it flushes.
import { useEffect } from 'react'

import { canEdit, useRefresh, useSignedInUser, ENTITY } from '@/data'
import PublishPlaybookDialog from '@/clavia/playbooks/PublishPlaybookDialog'
import { usePlaybookEditor } from '@/clavia/playbooks/usePlaybookEditor'

export default function PublishPlaybookFromList({ playbookKey, onClose }: { playbookKey: string; onClose: () => void }) {
  const { playbook, row, flush, reload, error } = usePlaybookEditor(playbookKey)
  const me = useSignedInUser()
  const refresh = useRefresh()
  const refused = !!row && !me.loading && !canEdit(row, me.userId)
  useEffect(() => {
    if (error || refused) onClose()
  }, [error, refused, onClose])
  if (!playbook || !row || refused) return null
  return (
    <PublishPlaybookDialog
      pb={playbook}
      row={row}
      flush={flush}
      onPublished={() => {
        reload()
        refresh(ENTITY.playbook, ENTITY.playbookVersion)
      }}
      onClose={onClose}
    />
  )
}
