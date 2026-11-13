# Change: the failed-files summary is grouped by reason (2026-11-13)

Branch: `repository-failed-files-summary`. Source: the section "Grouped summary, in chat" at the foot of `prd-work/pm/request-2026-11-13-repository-failed-files.md`. Quote those lines. Each one replaces the earlier answer it conflicts with. Each owner fixes only its own pages and runs `check.py prd --changed <page>`. Never edit `.claude/`.

## What the person decided

1. **Grouped by reason.** The summary shows one group per reason, headed "X files couldn't be uploaded: <reason>". This replaces the single heading "N files couldn't be uploaded" with a line per file "<file name>: <reason>".
   - Each group has a dropdown that shows the files that failed for that reason.
   - The exact heading words follow the person's sentence. Write them as "X files couldn't be uploaded: <reason>", with "1 file" when there is one. Say this is our reading of "X files couldn't be uploaded for abc reason".
2. **Retry is at the reason level.** It sits on the group, not on each file.
   - Only the "Could not be read" group has Retry ("No Retry" for "Not signed by all parties").
   - The group's Retry retries every file in it that has not been retried yet. "Once only" per file still holds.
   - The per-file Retry control goes.
3. **Bottom right: Retry all and Skip.**
   - Retry all shows whenever any file can still be retried ("Always, if anything can retry"). This replaces "shown when two or more lines can still be retried".
   - Skip drops the failed files and closes the card ("Drop failed files, close card"). The good files stay added, and nothing is kept.
4. **Unchanged:**
   - files are added as they pass;
   - the summary appears only once every file has been checked;
   - closing the finished card drops the failed files (Skip does the same);
   - Retry runs every check again;
   - the card updates in place: a retried file that passes leaves its group, the group's count drops, and an empty group goes.

## By owner

- **repository-thing-writer** (`legal-repository-import/00-about.md`): `r.the-failed-files-summary-words` and `r.progress-is-one-card-per-batch`, with their examples and questions.
- **repository-import-writer** (`retry.md`, `screens/part-6-vault.md`):
  - `retry.r.retry-all` (when it shows) and the reason-level Retry;
  - focus after a keyboard Retry: the next group Retry, then Retry all, then Skip;
  - controls: `screen.repository-upload-progress.retry` is renamed to `.retry-reason` (keep `old_ids`), `.retry-all` stays, and there is a new `.skip`;
  - the group dropdown is `.reason-group`, with a case row for keyboard;
  - screen text rows.
- **repository-front-pages:** the decision page's `chosen`, reason and `changes`; the scope row.
- **repository-journey-writer (after):** Ana's step 3 and the retry steps.
- **repository-integrator (last):** the change note, build, the full check against origin/main, and the PR text.
