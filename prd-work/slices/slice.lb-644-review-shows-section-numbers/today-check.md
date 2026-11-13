---
slice: slice.lb-644-review-shows-section-numbers
kind: today-check
checker: today-checker-lb-644
made_at: 2026-11-13T12:12:21Z
status: done
skill_version: git:b00a46b8 files:ef27b2ec
---

# Today check: each clause in the review list shows its section number

Sample from `check.py --sample`: t.01, t.04 (2 of 8 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | wordActions.ts (branch working copy, one file, no versions): documentText() returns getReviewedText("Current") or body.text, no list numbers; the quote is a substring of the real line ending `body.text \|\| ""`; PARAGRAPHS_CODE is a separate read that loads each paragraph's text and, for an isListItem paragraph, listItemOrNullObject.listString; a failed list sync answers '' (WordApi 1.3), not an error |
| t.04 | yes | yes | yes | sectionNumbers.ts: sectionNumbersFor loops index from the start paragraph down to max(0, at - LOOK_BACK) with LOOK_BACK = 3, returning the first paragraphNumber (list string, else a typed number); the start paragraph's own number wins first; a bullet is not a number; nothing found in 3 gives undefined |
