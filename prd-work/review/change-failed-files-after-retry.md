# Change: what happens after Retry (2026-11-13)

Branch: `repository-failed-files-summary`. Source: the section "After a retry, in chat" at the foot of `prd-work/pm/request-2026-11-13-repository-failed-files.md`. Quote its lines. Where they conflict with an earlier answer, they replace it. Each owner fixes only its own pages and runs `check.py prd --changed <page>`. Never edit `.claude/`.

## What the person decided

1. **Pressing Retry or Retry all closes the card** ("Card closes, message after").
   - The retried files are checked again, once each, every check.
   - The card never opens again for them ("it should not again open the cars").
   - This replaces answer C, "Updates in place": a retried file no longer updates a line on the card.
   - It also replaces any rule that brings the summary back after a retry.
   - Files not retried, such as the Not signed group, are dropped when the card closes, the same as Skip.
2. **When the retried files are done, one short message reports the result**, the same kind of message as Intake's (`conv.messages.r.repository-messages-copy-intakes`).
   - If any passed: "X files uploaded successfully" ("1 file uploaded successfully" for one).
   - If any failed again: "N files failed again on retry" ("1 file failed again on retry" for one).
   - If both happened, the message says both, in that order. This is our reading of "1st option but on success tell x files uploaded successfully in the message".
   - Write the exact texts as screen text, decided, with the reading noted.
3. **A file that fails again is dropped.** Retry is "Once only", and nothing is kept.
4. **What this settles or empties:**
   - `q.legal-repository-import-retry-pressed-twice`: the card closes on the first press, so a second press cannot happen. Answer it with this line and drop or answer `retry.r.a-second-press-starts-nothing`.
   - `retry.r.focus-after-a-retry`: once the card closes, focus goes back to where the card was opened from, or the list. Keep "next group's Retry, then Retry all, then Skip" only for moving between the card's controls before pressing. Say this in plain words.
   - `r.where-a-not-added-line-is-held` (still open, engineering): the browser holds a retryable file only until its retry has been sent.
   - The re-sent files take no In process row on the card, because the card is closed. Decide whether the uploader still sees In process rows in the list while they are checked again. Recommended: yes, the same as any upload ("Only the uploader sees them, always at the top"). Open one two-way question.

## By owner

- **repository-thing-writer** (`legal-repository-import/00-about.md`): `r.progress-is-one-card-per-batch` and its examples, `r.where-a-not-added-line-is-held`, and the In process question.
- **repository-import-writer** (`retry.md`, `screens/part-6-vault.md`):
  - `retry.r.retry-is-a-new-attempt-from-the-start`, `.r.a-retry-that-fails-again`, `.r.retry-all`, `.r.focus-after-a-retry` and `.r.a-second-press-starts-nothing`, with their questions;
  - a new rule for the message, with screen text rows `retry.t.uploaded-successfully` and `retry.t.failed-again`;
  - the examples;
  - screen rows `.retry-reason` and `.retry-all` (pressing closes the card), the keyboard row, and the `screen.repository-toast` texts.
- **repository-front-pages:** the decision page (`chosen`, reason, `changes`) and the scope row.
- **repository-journey-writer:** Ana's steps 5 to 7. She presses Retry, the card closes, the scan passes, and the message reads "1 file uploaded successfully". The draft is dropped with the card.
- **repository-integrator:** the change note, build, the full check against origin/main.
