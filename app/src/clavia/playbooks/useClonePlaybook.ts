// Clone, the enterprise chat's way (its Artifact | Clone): anyone who can see a playbook may
// copy it. The copy is the cloner's — the duplicate automation runs as them, so the platform
// stamps them as its owner — and it is private, unpublished and has no chat: the automation
// copies the name, the description and the clauses, and none of the sharing fields. It is
// named "<name> copy", as the list's Duplicate names it (PB-19: one rule for both), and opens at once on its own page, where Edit with chat is the way
// to start a chat on it. Once the copy is on screen it says "You're now viewing your copy.",
// as the enterprise chat does (useAnnounceClonedCopy): said by the page that shows the copy,
// not by the one that cloned it.
//
// Someone who is not the owner copies the version the owner published, never the draft the
// owner is still working on: that is the only version they were shown.
import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { ENTITY, useDuplicatePlaybook, useRefresh } from '@/data'

export const VIEWING_COPY = "You're now viewing your copy."

/** A copy's name, for Clone and for the list's Duplicate alike: "<name> copy". */
export const clonedName = (name: string | undefined) => `${(name ?? '').trim() || 'Untitled playbook'} copy`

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
        // the copy's page greets it once: the navigation carries the word (`copied`)
        if (result.playbook_key) navigate(`/playbooks/${result.playbook_key}`, { state: { copied: true } })
      } catch {
        // the enterprise chat's words, artifact and all (CloneArtifact.Failed)
        toast("Couldn't clone this artifact. Try again.")
      } finally {
        setCloning(false)
      }
    },
    [cloning, duplicate, refresh, navigate],
  )

  return { clone, cloning }
}
