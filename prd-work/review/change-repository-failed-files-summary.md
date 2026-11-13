# Change: a summary of failed files, with Retry (2026-11-13)

Branch `repository-failed-files-summary`, cut from origin/main. PR #555 (custom fields) is a separate, unmerged branch: do not depend on its rows.

Request: `prd-work/pm/request-2026-11-13-repository-failed-files.md`, quoted as `pm:request-2026-11-13-repository-failed-files.md "<words>"`, decided by Hitansh Chandra for the PM team. Way 3: one change note, `prd/changes/open/chg.2026-11-13.repository-failed-files-summary.md`, written by the integrator last. Each owner changes only its own pages and runs `check.py prd --changed <page>`. Never edit `.claude/`.

## What the person decided

1. **Files that pass are still added as they pass** ("Added as they pass"). Nothing waits for a choice. `legal-repository-import.check.r.a-pass-starts-the-add` is unchanged.
2. **When a batch is done, its progress card shows a summary of the files that failed** ("On the progress card"). It says these files could not be uploaded, each with its reason, so the person sees them together ("…a summary saying, these files cannot be upload due to xyz reasons…"). It is not a dialog. The exact words are not given: open one two-way question, recommended heading "N files couldn't be uploaded" (singular for one) with a line per file "<file name> · <reason>", default the same.
3. **Retry is offered only on a file Not added with the reason unreadable, "Could not be read"** ("Only 'Could not be read'"). A file Not added as "Not signed by all parties" gets no Retry. `dec.2026-11-12.only-signed-files-enter-with-no-override` and "no override" stand for it.
4. **Retry runs every check again from the start, as a new attempt.** It is never a skip, so `legal-repository-import.check.r.no-one-overrides-a-refusal` still holds for the signature check. Reword that rule: it now allows a retry of an unreadable file, and still no override and no skipped check.
5. **"Skip" is the card's dismiss.** Closing or dismissing the card drops the failed files. Nothing is kept on the server (`legal-repository-import.r.a-file-not-added-keeps-nothing` stands). Once the card is closed or the page is left, there is no way back to retry.

## What retry needs, and the questions to open

- **A device upload:** the browser still holds the file while the card shows, so Retry sends it again. A SharePoint or Google Drive file is copied in again through the company connection.
- **New action** `legal-repository-import.retry` (repository-import-writer):
  - started from a new screen control `screen.repository-upload-progress.retry`;
  - `ours: no-code-yet`;
  - its cases: who-may (the uploader only, since only they see the card), same-time (two clicks start one retry), call-fails (the retry's own failure shows Not added again), empty-input, deleted-link (the file was removed at the source).
- **Open question, two-way,** `q.legal-repository-import-retry-how-many-times`: how many retries per file. Recommended: as many as the person likes while the card shows; each failure shows the line again with Retry.
- **Open question, two-way:** whether the summary offers "Retry all" when more than one file can be retried. Recommended: yes, as one button that retries every unreadable file of the batch.
- **Keep, two-way, engineering:** `q.legal-repository-import-where-a-not-added-line-is-held` already covers where a not-added line lives. Add that a retryable device file is held in the browser until the card closes, and reword its recommended option.

## By owner

- **repository-thing-writer** (`legal-repository-import/00-about.md`):
  - `r.progress-is-one-card-per-batch`: add the end summary (point 2).
  - `r.a-file-not-added-keeps-nothing` and `r.where-a-not-added-line-is-held`: the browser may hold a retryable file while the card shows; the server still keeps nothing.
  - The actions table gains `retry`.
  - Define any state the retry needs, for example a not-added import going back to In process. Read STRUCTURE.md for state rows and the K69/K70/K71 lock checks.
- **repository-import-writer:**
  - check.md: point 4.
  - The new page `legal-repository-import/retry.md`.
  - add-from-device.md and add-from-connection.md: a line that a retried file is sent or copied again.
  - `prd/screens/part-6-vault.md`: the summary on `screen.repository-upload-progress`, and the controls `.retry` (and `.retry-all` if the recommended option stands) and `.dismiss` (if the card has no close control yet). Screen cases for each, per K72/K87/K92.
- **repository-front-pages:**
  - `feature-repository-add.md`: an in scope row `feat.repository-add.scope.failed-files-summary` and a journey step.
  - One two-way decision page, `dec.2026-11-13.failed-files-summary-and-retry`, decided_by Hitansh Chandra, quoting the request lines, with `changes`. Take the `changes` from the other owners' notes.
- **repository-journey-writer (after the others):** Ana's story has an unsigned file and the batch with a SharePoint folder. Make one file Could not be read, show the summary, retry it to Added, and show the unsigned file with no Retry. Run `journeys.py check` until every J line is 0.
- **repository-integrator (last):** the change note, `build.py`, the full check against a clean worktree of origin/main, and a report of blocking lines and where they come from.
