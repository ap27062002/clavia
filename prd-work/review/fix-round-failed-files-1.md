# Fix round after review round-failed-files-1

Findings: `prd-work/review/round-failed-files-1.md` (r1.01-r1.16). New answers: the last four lines of `prd-work/pm/request-2026-11-13-repository-failed-files.md`; quote them. Branch `repository-failed-files-summary`. Each owner fixes only its own pages and runs `check.py prd --changed <page>`. Never edit `.claude/`.

## The person's new answers, in plain words

- **A. Closing the finished card drops the failed files** ("Drops the failed files"). This is the "skip", now quoted, not guessed. It settles r1.04 and r1.06 for a card whose batch has finished.
- **B. The failed-files summary appears only once every file of the batch has been processed and checked** ("The card should appear only after all the files are processed and evaluated"). If the person closed the card while files were still being checked, the summary appears when the batch finishes; a failure is never missed. Read the answer with the earlier "Close hides it, imports go on" (request 2026-11-12): closing while running only hides. This settles r1.07. A retry is part of the batch, so closing while a retry runs hides the card, and the summary comes back when the retry finishes.
- **C. When a retried file passes, the card updates in place** ("Updates in place"). The file leaves the summary and becomes an Added line; the totals update ("3 added · 1 not added"); the summary heading counts only the files still failed. This settles r1.08.
- **D. Retry runs every check again from the first step, the signature check included** ("Every check again"). Quote it, plus the 2026-11-12 line "Every file from an upload, SharePoint or Google Drive goes through these checks before it is added." This settles r1.02's quote gap.

## Lead's dispositions for the rest

- **r1.01:**
  - The browser holds a retryable device file in page memory only, until the card is closed or the page is left; nothing is held on the server.
  - The engineering question's option that keeps the file on the server is struck, because it would break the one-way "Nothing" decision.
  - Make the question's options all browser-only.
  - The keep row ends "or the page is left".
- **r1.09:** a not-signed file gets no Retry because the card shows none. If the same file is sent again, it is checked again and refused again. The server keeps no reason it could refuse a call with.
- **r1.03 and r1.05:**
  - `check.r.no-one-overrides-a-refusal` keeps its 2026-11-12 decision for "no override".
  - The retry part is a separate sentence, or a rule that names `dec.2026-11-13.failed-files-summary-and-retry`. Do whichever K68/R17 accept.
  - The decision's `changes` then lists every row it changed, as the reviewer lists them.
- **r1.10:** the who-may case points at a rule that says only the uploader sees the card and its Retry, so only they may retry.
- **r1.13:** an unreadable Clavia import has no card and so no Retry. Say so on retry.md.
- **r1.12, r1.14, r1.15 and r1.16:** fix as the reviewer says, where the fix sits on your own page.

## By owner

- **repository-thing-writer** (`legal-repository-import/00-about.md`): r1.01, r1.06 with A, r1.07 with B, r1.08 with C (the rule; the screens figures row belongs to the import writer), and r1.15.
- **repository-import-writer** (check.md, retry.md, add-from-*.md, screens):
  - r1.02 with D, r1.03, r1.09, r1.10, r1.12, r1.13 and r1.14;
  - the screens close row (A and B);
  - the progress card's figures and how-records-open rows (C).
- **repository-front-pages:**
  - r1.04: the `chosen` and the scope row quote A and D;
  - r1.05: the full `changes` list;
  - quote the four new answers in the reason.
- **repository-journey-writer:** r1.16, and step 7 per C.
- **repository-integrator (last):** r1.11 and every id added since, then build and the full check against origin/main.
