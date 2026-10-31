import { waitForWord } from '../bridge/wordTools';

// The add-in's Word bundle publishes these on the page (the "ua-office" helpers); they write with
// Track Changes on.
interface OfficeHelpers {
  getSelectedText?: () => Promise<string | undefined>;
  replaceSelectionWithTracking?: (args: { replaceWith: string }) => Promise<unknown>;
  searchAndReplaceWithTracking?: (args: {
    target: 'pattern';
    pattern: string;
    replaceWith: string;
  }) => Promise<unknown>;
}

/**
 * Writes a playbook wording into the document as a tracked change: over the reader's selection when
 * there is one, otherwise over the clause's own wording. Answers whether a write was made.
 */
export async function applyToSelection(wording: string, clauseText?: string): Promise<boolean> {
  if (!wording || !(await waitForWord())) return false;
  const helpers = window as Window & OfficeHelpers;
  try {
    const selected = await helpers.getSelectedText?.();
    if (selected?.trim() && helpers.replaceSelectionWithTracking) {
      await helpers.replaceSelectionWithTracking({ replaceWith: wording });
      return true;
    }
    if (!clauseText || !helpers.searchAndReplaceWithTracking) return false;
    await helpers.searchAndReplaceWithTracking({
      target: 'pattern',
      pattern: clauseText,
      replaceWith: wording,
    });
    return true;
  } catch {
    return false;
  }
}
