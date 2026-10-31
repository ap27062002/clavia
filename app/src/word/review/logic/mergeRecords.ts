import type { ClauseRecords } from '@/word/engine/types'

/**
 * Only the entries this action wrote or cleared reach the live records. An engine answers the whole
 * map from the copy it was given, so saving that map whole would undo another clause's write that
 * finished in the meantime.
 */
export function onlyThisRun(
  live: ClauseRecords,
  before: ClauseRecords,
  after: ClauseRecords,
): ClauseRecords {
  const thisRun = new Set(
    [...Object.keys(before), ...Object.keys(after)].filter((key) => before[key] !== after[key]),
  )
  const standing = Object.entries(live).filter(([key]) => !thisRun.has(key))
  const written = [...thisRun].filter((key) => key in after).map((key) => [key, after[key]] as const)
  return Object.fromEntries([...standing, ...written])
}
