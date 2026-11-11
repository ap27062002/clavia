// Every open editor that holds typing it has not saved yet, so one place can save them all:
// sign out does, before the session ends (LB-573, pm: "save what is unsaved first and then
// sign out ... always ask \"are you sure\"").
//
// Module-level on purpose, like pendingDelete: the rail's sign out sits far from the editors,
// and each editor already has its own save; this only lends it out while the editor is mounted.

/** Saves what is unsaved; resolves true when nothing is left unsaved. */
type Save = () => Promise<boolean>

const savers = new Set<Save>()

/** Lend an editor's save while it is mounted. Returns the undo, for the unmount. */
export function registerUnsavedWork(save: Save) {
  savers.add(save)
  return () => void savers.delete(save)
}

/** Save every open editor now. True when all of them saved; a save that throws counts as not saved. */
export async function saveAllUnsavedWork(): Promise<boolean> {
  const results = await Promise.allSettled([...savers].map((save) => save()))
  return results.every((r) => r.status === 'fulfilled' && r.value)
}
