// What the sheet's save banner says when `LB | playbook.edit` refuses a save. The automation
// words its refusals for whoever calls it, with the inside keys in them ("Refused: No playbook
// found with key playbook-47w46j. Nothing was written."); two of them have the book's own words
// on the screen instead (LB-1236, LB-1270, LB-1272).

/** The playbook was really deleted elsewhere: the save can never land, so nobody is asked to retry. */
export const PLAYBOOK_DELETED =
  'This playbook was deleted, so this change could not be saved. Nothing was written.'

/** The book's words for a save that failed (obj-lb-playbook-clause.edit.t.save-failed). */
export const SAVE_FAILED = 'This change could not be saved.'

/**
 * The banner's words for a refused save, from the automation's sentence:
 * - no playbook with that key: it was deleted
 *   (obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused);
 * - a clause the playbook no longer holds (deleted in another tab): the book's save-failed words
 *   (obj-lb-playbook-clause.edit);
 * - anything else: the automation's own words, as before (not the owner, archived, a blank name …).
 */
export function saveFailureWords(message: string): string {
  if (/\bNo playbook found with key\b/i.test(message)) return PLAYBOOK_DELETED
  if (/\bClause \S+ is not on this playbook\b/i.test(message)) return SAVE_FAILED
  return message
}

/** Whether the banner may ask for another edit: never for a playbook that is gone. */
export const saveCanBeRetried = (words: string) => words !== PLAYBOOK_DELETED
