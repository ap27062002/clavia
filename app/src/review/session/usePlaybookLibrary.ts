import { useMemo } from 'react'

import { parseSnapshot, toClause } from '@/clavia/playbooks/playbookModel'
import { useSharingConfig } from '@/data/intakeRecords'
import { usePlaybookClauseCounts, usePlaybookClauses, usePlaybooks, usePlaybookVersions } from '@/data/playbooks'
import { sharingOn } from '@/data/sharingConfig'
import { useSignedInUser } from '@/data/signedInUser'

import { type PlaybookRow, toPlaybookRows, visiblePlaybooks } from '../logic/livePlaybooks'
import { toPlaybookClause } from '../logic/storedPlaybook'
import type { PlaybookClause } from '../types'

const NO_CLAUSES: PlaybookClause[] = []

/**
 * The live Legal Brain playbooks this reader may see, each with its clause count. The list
 * is read with the app's own Playbooks reads, so the pane and the app list the same playbooks.
 */
export function usePlaybookLibrary() {
  const live = usePlaybooks('live')
  const me = useSignedInUser()
  // LB-768: the sharing switch lives in Settings (`playbookSharing`) now, read live
  const sharing = sharingOn(useSharingConfig())
  const visible = useMemo(
    () => (me.loading ? [] : visiblePlaybooks(live.playbooks, me.userId, sharing)),
    [live.playbooks, me.loading, me.userId, sharing],
  )
  const keys = useMemo(() => visible.map((row) => row.playbook_key), [visible])
  const counts = usePlaybookClauseCounts(keys)
  const rows = useMemo<PlaybookRow[]>(
    () => toPlaybookRows(visible, counts.counts, counts.complete && !counts.loading),
    [visible, counts.counts, counts.complete, counts.loading],
  )
  return {
    rows,
    loading: live.loading || me.loading,
    error: live.error,
    refetch: live.refetch,
  }
}

/**
 * The chosen playbook's clauses, as the review is scored: its published version's snapshot,
 * which is what "LB | review.analyse_document" scores against. With no readable snapshot (a
 * playbook from the seed), its clause rows as they stand.
 */
export function useChosenPlaybookClauses(row: PlaybookRow | undefined): PlaybookClause[] {
  const { versions } = usePlaybookVersions(row?.id)
  const { clauses } = usePlaybookClauses(row?.id)
  return useMemo(() => {
    if (!row) return NO_CLAUSES
    const published = versions.find((version) => version.number === row.publishedVersion)
    const snapshot = published ? parseSnapshot(published, row.name) : undefined
    const read = snapshot && !snapshot.unreadable && snapshot.clauses.length > 0 ? snapshot.clauses : clauses.map(toClause)
    return read.map(toPlaybookClause)
  }, [row, versions, clauses])
}
