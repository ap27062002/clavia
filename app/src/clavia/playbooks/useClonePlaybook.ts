// Clone, the enterprise chat's way (its Artifact | Clone): anyone who can see a playbook may
// copy it. The copy is the cloner's — the duplicate automation runs as them, so the platform
// stamps them as its owner — and it is private, unpublished and has no chat: the automation
// copies the name, the description and the clauses, and none of the sharing fields. It is
// named "<name> (Cloned)" and opens at once on its own page, where Edit with Chat is the way
// to start a chat on it.
//
// Someone who is not the owner copies the version the owner published, never the draft the
// owner is still working on: that is the only version they were shown.
import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { ENTITY, useDuplicatePlaybook, useRefresh } from '@/data'

export const clonedName = (name: string | undefined) => `${(name ?? '').trim() || 'Untitled playbook'} (Cloned)`

export function useClonePlaybook() {
  const { duplicate } = useDuplicatePlaybook()
  const refresh = useRefresh()
  const navigate = useNavigate()
  const [cloning, setCloning] = useState(false)

  const clone = useCallback(
    async (source: { playbookKey: string; name?: string; fromVersion?: number }) => {
      if (cloning) return
      setCloning(true)
      try {
        const result = await duplicate({
          sourcePlaybookKey: source.playbookKey,
          name: clonedName(source.name),
          fromVersion: source.fromVersion,
        })
        refresh(ENTITY.playbook, ENTITY.playbookClause, ENTITY.playbookVersion)
        if (result.playbook_key) navigate(`/playbooks/${result.playbook_key}`)
      } catch {
        toast("Couldn't clone this playbook. Try again.")
      } finally {
        setCloning(false)
      }
    },
    [cloning, duplicate, refresh, navigate],
  )

  return { clone, cloning }
}
