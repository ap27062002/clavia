# LB-618: Word add-in scripts review (13 Nov 2026)

What can break in the scripts that change the open Word document (Apply, Undo, Accept, live sync with the request page), read from the code on `origin/main` (`app/src/word/`). Ranked worst first. Paths are under `app/src/word/`.

The ask (Apoorva Ankit): the scripts "break intermittently ... especially in cases where the changes are being made over the text with already made changes". Saumya Pandey: find what breaks, write thorough tests, fix it.

## Wrong edits or lost data

| # | What breaks | Where | Covered by a test? |
|---|---|---|---|
| 1 | **Live sync rewrites whole paragraphs with tracking off.** A page edit deletes the old Word paragraphs untracked and rebuilds them. The other side's tracked changes, comments, fields and real list numbering in them are lost, and the lost comments are then synced to the page. | `live/officePort.ts:221` | No (a test checks the untracked delete on purpose, with no redlines in it) |
| 2 | **Live sync re-writes the other side's changes under the Word user's name.** After one page edit, the counterparty's redlines there look like ours: Apply's accept skips them, and **Undo can reject the counterparty's changes**. | `live/officePort.ts:206`, `engine/undo/collect.ts:122` | No |
| 3 | **"Apply without tracking" over someone else's tracked changes silently removes them**: an accept or reject nobody chose, with no record. | `engine/apply/run/writePhase.ts:66` | No |
| 4 | **No lock between Word writers.** Two Applies at once, or an Apply plus the live sync, interleave. The user's Track Changes setting can be left wrong, and edits can land in the wrong place. | `review/session/useWordActions.ts`, `engine/office.ts` | No (the fake Word cannot interleave) |
| 5 | **Reading a large document can fail**, and it then falls back to text that includes pending deletions while the tracked-changes guard is skipped, so edits are planned on the wrong text. | `engine/apply/word/readDocument.ts:29` | No |
| 6 | **If reading the Track Changes setting fails, an untracked Apply leaves tracking Off.** | `engine/apply/run/trackMode.ts:31` | A test pins today's behaviour |
| 7 | **An Apply that fails after accepting changes says "The document is unchanged."** That is false. | `engine/apply/run/runApply.ts:39`, `unapplied/unapplied.ts:124` | No |
| 8 | **When the Word user cannot be identified, Undo can reject the other side's deletions.** | `engine/undo/collect.ts:55` | No |
| 9 | When no word of a paragraph maps, the whole paragraph is replaced; untracked, that wipes others' redlines and comments. | `engine/apply/word/writePlan.ts:82` | No |
| 10 | Live sync places an edit or comment by the last 60 letters of a paragraph; repeated endings can pick the wrong one. | `live/plan.ts` | No |

## Fails silently

| # | What | Where |
|---|---|---|
| 11 | A live-sync edit whose paragraph is not found is skipped and retried every 2 s forever, while the pane says it is live. | `live/officePort.ts:151` |
| 12 | A comment from the page is placed by a 255-character search that can miss or hit deleted text; a miss is retried forever with no message. | `live/officePort.ts:253` |
| 13 | On older Word, or when the read-back fails, an Apply is shown as done with no check of the text. | `engine/apply/run/writePhase.ts:123` |
| 14 | On older Word, a failed read of tracked changes becomes "no changes", and the analysis runs as if there were none. | `bridge/wordActions.ts:82` |
| 15 | No time limit on the engine's Word calls: on Word on the web with co-authoring, the card can spin forever. | `engine/office.ts` |

## Unused but risky code

16. `replace`, `replaceUntracked`, `comment` in `bridge/wordActions.ts:132` act on the first case-insensitive search hit (which also sees deleted text).
17. `engine/applyToSelection.ts` replaces any selection and reports success even with 0 hits. No screen calls it.

## Lower

18. Clauses inside table cells can read back wrong. 19. An untracked new paragraph on a list item renumbers the list. 20. Undo needs WordApi 1.6, so older desktop Word always fails, but the card still offers Undo. 21. Word on the web flips the Review tab several times per Apply.

## What already holds up (with tests)

Word's 255-character search limit is avoided; smart quotes, non-breaking spaces, soft hyphens and tabs are handled; list labels are dropped; repeated text is refused; a partial write is re-read and reported; Undo rejects one change at a time; a comment on an applied clause lands; a tracked Apply over the other side's tracked changes works.

## The test Word cannot show

It models tracked changes, comments, the 255-character limit and missing items, but not lists, tables, fields, Word on the web's quirks, failures part way, time-outs or two writers at once. Findings 1 to 5, 7, 9, 18 and 19 need small additions to it (an injected failure, an async sync) or a real-Word check on QA.

## Plan

- **Batch 1 (no rule changes):** one lock around every Word write, with live sync paused during an Apply (4); read in chunks and keep the guard when a read fails (5); never leave tracking off by accident (6); an honest message when changes were already accepted (7); refuse Undo when the user cannot be identified (8); time limits, and no false success (13, 15); say why a live edit is waiting (11, 12); remove the unused paths (16, 17). Each with a failing test first.
- **Needs a decision (PM):** findings 3 and 9. When "Apply without tracking" meets someone else's tracked changes, should it refuse, or apply as a tracked change instead?
- **Live sync (1, 2, 10):** LB-535 code, with Naman and Harshal; findings handed to them.
- The engine is a copy from the `www` repo; the fixes should go there too.
