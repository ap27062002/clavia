---
slice: slice.late-comment-undo
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-latecomment
made_at: 2026-11-16T18:40:00Z
status: draft
slice_kind: bug
skill_version: git:746d10f0 files:882d9a07
---

# Today: a late comment on an applied card no longer makes Undo refuse (late-comment-undo)

The code was read on this branch (fix/late-comment-undo), merge base origin/main (HEAD 41406bec,
built on fcbd698a: "A late comment on an applied card no longer makes Undo refuse, and Undo takes
away every comment the card wrote").

## 1. The ask
> QA, real Word on the web, 16 Nov 2026 (v113, NDA copy C, clause 2.1), found by the Addin test
> session for Sujal: Apply with comment, then Add comment on the applied card, then Undo was
> refused as "This clause changed in the document since it was applied", though no word of the
> clause had changed. Behind the refusal: Undo removed only the latest comment, because a late
> comment replaced the record's `commentText` instead of adding to it. No Atlas ticket.

Seeds given to `find_touched.py`: legal-document.undo-suggestion.r.undo-takes-the-apply-back (Undo
must take back "the words and their comment, whichever it wrote" — all of it, not only the last),
legal-document.undo-suggestion.r.a-changed-clause-is-not-undone (the false "changed since" refusal),
legal-document.apply-suggestion.r.the-comment-is-a-thread (Add comment on an applied card is this
same rule, applied a second time: `applyClause` is called again with `mode: 'tracked+comment'` and
takes the `comment-only` path since the clause's words already read as proposed).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-10.a-changed-clause-is-not-overwritten | decisions/dec.2026-11-10.a-changed-clause-is-not-overwritten.md | reads | decision `legal-document.undo-suggestion.r.a-changed-clause-is-not-undone` cites; unchanged | n/a: not touched by this slice |
| dec.2026-11-10.apply-with-comment-starts-a-thread | decisions/dec.2026-11-10.apply-with-comment-starts-a-thread.md | reads | decision `legal-document.apply-suggestion.r.the-comment-is-a-thread` cites; unchanged | n/a: not touched by this slice |
| dec.2026-11-10.apply-writes-into-the-live-document | decisions/dec.2026-11-10.apply-writes-into-the-live-document.md | reads | decision `legal-document.undo-suggestion.r.undo-takes-the-apply-back` cites; unchanged | n/a: not touched by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | thing of all three seed rules | n/a: not touched by this slice |
| legal-document.apply-suggestion | part-4-requests/legal-document/apply-suggestion.md | not touched | action of seed 3 | n/a: not touched by this slice |
| legal-document.apply-suggestion.k.part-done | part-4-requests/legal-document/apply-suggestion.md | not touched | named by seed 3's cases list | n/a: not touched by this slice |
| legal-document.apply-suggestion.r.the-comment-is-a-thread | part-4-requests/legal-document/apply-suggestion.md | reads | seed; "Add comment" on an applied card still opens a second Word comment thread correctly (this rule's own text and behaviour are unaffected); the bug is only in what the Word add-in's record remembers afterwards for Undo (legal-document.undo-suggestion.r.undo-takes-the-apply-back), not in how the comment itself is added | t.01, t.02, t.05 |
| legal-document.apply-suggestion.x.a-comment-left-empty | part-4-requests/legal-document/apply-suggestion.md | reads | example of the comment rule; unaffected by this fix (Add comment on an applied card, not the first apply) | n/a: not touched by this slice |
| legal-document.apply-suggestion.x.ana-applies-with-a-comment | part-4-requests/legal-document/apply-suggestion.md | reads | example of the comment rule; unaffected by this fix | n/a: not touched by this slice |
| legal-document.f.artifact-id | part-4-requests/legal-document/00-about.md | not touched | named by both undo-suggestion seed rules' `uses:` | n/a: not touched by this slice |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | named by both undo-suggestion seed rules' `states:` | n/a: not touched by this slice |
| legal-document.undo-suggestion | part-4-requests/legal-document/undo-suggestion.md | not touched | action of seeds 1 and 2 | n/a: not touched by this slice |
| legal-document.undo-suggestion.k.changed-while-open | part-4-requests/legal-document/undo-suggestion.md | not touched | named by seed 2's cases list | n/a: not touched by this slice |
| legal-document.undo-suggestion.k.same-time | part-4-requests/legal-document/undo-suggestion.md | not touched | named by seed 2's cases list | n/a: not touched by this slice |
| legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | part-4-requests/legal-document/undo-suggestion.md | changes | seed; the Word add-in's changed-since guard (both the apply-time keys and the Undo-time read-back) now leaves Word's own comment-anchor control characters out, so a later comment is not read as a changed word | t.03, t.04, t.06, t.07 |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | part-4-requests/legal-document/undo-suggestion.md | reads | seed; its own text ("the words and their comment, whichever it wrote") already fully covers the fix — the code now follows it, with no change to the rule's words; carried as a disagreement (d.02) under the `a-changed-clause-is-not-undone` row in chg.md, not as its own changed row (its unchanged sentence quotes "who may", which would otherwise flag this short-path slice as a permissions change by accident) | t.01, t.02, t.05, t.07 |
| legal-document.undo-suggestion.t.undo | part-4-requests/legal-document/undo-suggestion.md | not touched | screen text of the Undo control; not changed by this fix | n/a: not touched by this slice |
| legal-document.undo-suggestion.x.ana-undoes-fallback-1 | part-4-requests/legal-document/undo-suggestion.md | reads | the main-path Undo example; the fix's new tests are this example with a late comment added first, in Word | t.07 |
| legal-document.undo-suggestion.x.ben-accepted-it-first | part-4-requests/legal-document/undo-suggestion.md | reads | existing changed-since example; unaffected: an accepted tracked change still differs from the recorded keys the same way after this fix (open point carried from slice.b1-11-a-changed-clause-is-refused, not reopened here) | n/a: not touched by this slice |
| legal-document.undo-suggestion~legal-document.l.artifact | part-4-requests/legal-document/undo-suggestion.md | not touched | ripple row of the thing's own link; not touched (no write to the artifact link itself) | n/a: not touched by this slice |
| q.legal-document-apply-suggestion-clause-changed-since | part-4-requests/legal-document/apply-suggestion.md | not touched | question behind seed 2's decision; already answered | n/a: not touched by this slice |
| q.legal-document-apply-suggestion-comment-is-a-thread | part-4-requests/legal-document/apply-suggestion.md | not touched | question behind seed 3's decision; already answered | n/a: not touched by this slice |
| q.legal-document-apply-suggestion-writes-the-document | part-4-requests/legal-document/apply-suggestion.md | not touched | question behind seed 1's decision; already answered | n/a: not touched by this slice |
| q.legal-document-run-playbook-same-as-word | part-4-requests/legal-document/apply-suggestion.md | not touched | question behind seed 1's decision; already answered | n/a: not touched by this slice |

`find_touched.py`'s code-file grep (table names `legal_document`/`legal_request`/`legal_comment`)
found 0 files: this worktree's `prd-work/inventory.json` was made in a different session's
worktree (`sources[].root` points at `.../harshalkotti/.../lb-629-settings/...`, not present on
this disk), so its grep over the code roots ran over nothing. This bug touches no backend table
in any case (the Word add-in's in-memory engine only), so the empty grep result changes nothing
here; "Code read" below lists every file this commit (fcbd698a, extended by 41406bec) actually
changes, read directly from the diff and the file on disk.

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:word/engine/text/normalize.ts | n/a | n/a | yes | new export `controls(value)`: strips the control characters Word writes into a paragraph's text and not into its words (`\x00`-`\x08`, `\x0E`-`\x1F`, `\x7F`; tabs and line breaks are kept) — "Control characters Word writes into a paragraph's text and not into its words: \u0005 where a comment is anchored" |
| fe:word/engine/apply/run/locatePhase.ts | n/a | n/a | yes | `changedSinceRun` now normalises both sides through `controls(...)` before the substring compare: "a comment added since changes no word" — `atRun = squash(invisible(controls(documentAtRun)))`, `now = squash(invisible(controls(paragraph.current)))` |
| fe:word/engine/apply/word/verify.ts | n/a | n/a | yes | `paragraphKeys` and `same` (the apply's own after-the-write read-back, and Undo's read-back compare) both now run every line through `controls(...)` first, so a comment's anchor character never becomes part of a paragraph's key |
| fe:word/engine/apply/outcome/record.ts | n/a | n/a | yes | `buildOutcome` now stores the write's keys as `textKeys`, not `afterKeys` (B1.11's name): "those took comment anchors as words, so a late comment read as a change; an apply recorded with them is undone as before B1.11" — so an older record (still `afterKeys`) is simply not read by the new guard and falls back to the pre-B1.11 undo path |
| fe:word/engine/undo/runUndo.ts | n/a | n/a | yes | `changedSinceApply` now reads `record?.textKeys` instead of `record?.afterKeys`; an apply recorded the old way has no `textKeys`, so `changedSinceApply` returns `false` and that clause undoes exactly as it did before B1.11 (unsticking a clause already stuck on main) |
| fe:review/logic/wordRecords.ts | n/a | n/a | yes | new `commentTextsOf(record)` reads a record's `commentTexts` array plus its single `commentText`, de-duplicated; `keepApplyTrace` (called every time Add comment runs on an applied card) now writes `commentTexts: [...commentTextsOf(earlier), ...commentTextsOf(written)]` (deduplicated) alongside the existing `commentText`, instead of letting the new comment's `commentText` silently replace the old one with nothing keeping the first |
| fe:word/engine/undo/inputs.ts | n/a | n/a | yes | `commentKeys` now appends every text in `record?.commentTexts` (cleaned) to the keys Undo looks for and removes, not only `record?.commentText`: "a comment added later on the applied card is the card's too" |
| fe:word/dev/__tests__/changedSinceRun.test.ts | n/a | n/a | yes | two assertions updated from `afterKeys` to `textKeys` (the renamed field) and a third test (`an apply recorded before this guard (no keys) is undone as before`) now strips `textKeys` instead of `afterKeys` to simulate a pre-fix record; still exercises the B1.11 guard end to end |
| fe:word/dev/__tests__/lateCommentUndo.test.ts | n/a | n/a | yes | new file (fcbd698a + 41406bec), 4 tests: (1) `it.each(['tracked+comment', 'tracked'])` — apply, then Add comment, then Undo puts the document back exactly, for both apply modes; (2) a clause whose words really did change since is still refused; (3) an apply recorded the old way (`afterKeys` instead of `textKeys`) is undone as before B1.11, unsticking it; (4) added by 41406bec: an added clause (not an existing one), then Add comment, then Undo takes the whole addition back, using `toAddEngineClause`/`afterAddUndone` from `review/logic/reviewClauses.ts` |

`review/logic/reviewClauses.ts` (`toAddEngineClause`, `afterAddUndone`) is read only as test helpers
the new added-clause test imports; this commit does not change that file. No other file in
`git diff --name-only origin/main...HEAD` exists beyond the 9 listed above (the two test files plus
the 7 production files above IS the full diff: `app/src/review/logic/wordRecords.ts`,
`app/src/word/dev/__tests__/changedSinceRun.test.ts`, `app/src/word/dev/__tests__/lateCommentUndo.test.ts`,
`app/src/word/engine/apply/outcome/record.ts`, `app/src/word/engine/apply/run/locatePhase.ts`,
`app/src/word/engine/apply/word/verify.ts`, `app/src/word/engine/text/normalize.ts`,
`app/src/word/engine/undo/inputs.ts`, `app/src/word/engine/undo/runUndo.ts`).

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | "Add comment" on an already-applied card calls `applyClause` again with `mode: 'tracked+comment'`; since the clause's words already read as proposed, the write phase takes the `comment-only` path (no new text written) and only a second Word comment is added. `keepApplyTrace` then merged the new `commentText` over the old one, with nothing keeping the first comment's text anywhere in the record. | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:review/logic/wordRecords.ts "A comment added to an already-applied clause writes" | no |
| t.02 | `keepApplyTrace` now keeps every comment text the card has written, in `commentTexts` (de-duplicated), while still keeping `commentText` as the single most-recent one for any caller that reads only that field. | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:review/logic/wordRecords.ts "every comment this card wrote, so Undo takes" | no |
| t.03 | Word writes one `\u0005` control character into a paragraph's text at each comment's anchor point. B1.11's `changedSinceRun` and `paragraphKeys`/`same` normalised a paragraph's text for the changed-since compare, but kept that control character as if it were a word; a second comment (Add comment on the applied card) added a second anchor character, so the paragraph's own text no longer matched what `afterKeys`/`documentAtRun` held, and both Apply's and Undo's changed-since guards (built by slice.b1-11-a-changed-clause-is-refused) read that as "the clause changed since". | legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | fe:word/engine/apply/run/locatePhase.ts "a comment added since changes no word" | no |
| t.04 | `controls(value)` strips exactly the control-character range Word uses for this (and other) invisible markers, keeping tabs and line breaks (real spacing); `changedSinceRun`, `paragraphKeys` and `same` all run every string through it now, so a comment's anchor, wherever it lands, never makes a paragraph's key or substring compare differ. | legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | fe:word/engine/text/normalize.ts "Tabs and line breaks are kept" | no |
| t.05 | `commentKeys` (what Undo looks for and removes from the document) now includes every text in `record?.commentTexts`, not only `record?.commentText`, so Undo removes every comment the card wrote, not only the last one it recorded. | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:word/engine/undo/inputs.ts "a comment added later on the applied card is the card's too" | no |
| t.06 | The write's own keys are now stored and read under a new name, `textKeys`, not B1.11's `afterKeys`. An apply recorded before this fix (so it has `afterKeys`, never `textKeys`) is read by `changedSinceApply` as having no keys at all, and undoes exactly as it did on main before slice.b1-11-a-changed-clause-is-refused shipped — this also frees a clause that was stuck refusing Undo on a document applied before this fix went out. | legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | fe:word/engine/undo/runUndo.ts "const keys = record?.textKeys;" | no |
| t.07 | `lateCommentUndo.test.ts`'s 4 tests (run: `npx vitest run src/word/dev/__tests__/lateCommentUndo.test.ts src/word/dev/__tests__/changedSinceRun.test.ts` on this branch: 20 passed, 0 failed) exercise t.01-t.06 directly: apply with/without an apply-time comment, then Add comment, then Undo puts the document back exactly for both; a clause whose words did change since is still refused; an apply recorded the old way (`afterKeys`) is undone as before B1.11; an added clause, then Add comment, then Undo takes the whole addition back. All 4 fail on `fcbd698a`'s parent (58af9466, pre-fix) for the same reason QA hit: `Undo` answers `changed-since`. | legal-document.undo-suggestion.x.ana-undoes-fallback-1 | fe:word/dev/__tests__/lateCommentUndo.test.ts "Apply with comment, then \"Add comment\" on the" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory `json_id_paths` for a stored `commentTexts`/`textKeys` field; neither is written through a JSON id path — both are in-memory `ClauseRecord` fields, same as B1.11's `afterKeys` was | 0 |
| used-by | grep for every caller of `controls`, `commentTextsOf`, `commentKeys`, `changedSinceApply`, `changedSinceRun`, `paragraphKeys` across `app/src` | 1 |
| history | grep for an Activity line this change writes, in the touched files | 0 |
| timer | n/a: no timer this code sets | 0 |
| shared-code | grep for every reader of `ClauseRecords`/`ClauseRecord.commentText`/`commentTexts`/`textKeys`/`afterKeys` outside the changed files | 1 |
| copy | n/a: no copy made of this data | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `record.ts`'s `buildOutcome` (writes `textKeys`) | `runUndo.ts`'s `changedSinceApply` (reads `record?.textKeys`) | `ClauseRecord.textKeys` on the session's in-memory records | the rename from `afterKeys` to `textKeys` is deliberate so an old record (still `afterKeys`) reads as "no keys" rather than as a different, wrong set of keys; a future rename of either side alone, without the other, would silently stop the guard from ever refusing (every Undo would read as having no keys) | legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | fe:word/engine/undo/runUndo.ts "const keys = record?.textKeys;" |
| h.02 | shared-code | `wordRecords.ts`'s `keepApplyTrace` (writes `commentTexts`) | `undo/inputs.ts`'s `commentKeys` (reads `record?.commentTexts`) | `ClauseRecord.commentTexts` on the session's in-memory records | both sides must agree that `commentTexts` holds every comment the card wrote, oldest first, deduplicated; a reader that assumed it held only the one most recent comment (as `commentText` alone does) would again remove only the last comment on Undo, the exact bug this slice fixes | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:word/engine/undo/inputs.ts "const later = Array.isArray(record?.commentTexts) ? record.commentTexts.map((text) => cleanValue(text)) : [];" |

_Unrelated json paths in touched.json, not touched by this slice: legal-document lastEdited.userId,
legal-document signing.envelopeId._

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.03, t.04, t.06 | legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | Undo refuses only when "the applied words changed after the apply (someone typed in them, or accepted or rejected the tracked change)" | before this fix, Undo (and Apply's own B1.11 guard) also refused when nothing in the words had changed at all, only a comment had been added since: Word's own anchor control character for the new comment was read as a changed word | wrong-fact |
| d.02 | t.01, t.02, t.05 | legal-document.undo-suggestion.r.undo-takes-the-apply-back | Undo takes the apply back out, "the tracked change, the plain words or the words and their comment, whichever it wrote" | before this fix, when the card had written more than one comment (an apply-time comment, then a later Add comment), Undo removed only the most recently recorded comment text, leaving the first comment thread behind in the document | wrong-fact |

Neither disagreement is a book change: both rules already said what the code must do (Undo refuses
only on a real change; Undo takes back every comment the card wrote). `chg.md`'s two rows keep each
rule's target text exactly as the book already has it.

## 7. Already true?
Answer: no
- t.03, t.04 and t.06 show the false refusal was real before this fix: a second comment's anchor
  character alone was enough to trip both Apply's and Undo's B1.11 changed-since guards. t.01, t.02
  and t.05 show the record-keeping gap was real too: a second comment silently replaced the first
  in `commentText`, so Undo only ever looked for one comment to remove. t.07 shows the merged fix
  (HEAD 41406bec) now passes all 20 tests of the two touched test files, including 4 new ones that
  fail on 58af9466 (the parent of fcbd698a) for exactly QA's reason.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | `legal-document.undo-suggestion.x.ben-accepted-it-first` (Undo after an accepted tracked change) is unaffected by this fix: an accepted insertion's text still reads the same as `textKeys` recorded, same as it did under `afterKeys` before. This fix does not reopen or change that existing gap (carried from slice.b1-11-a-changed-clause-is-refused's open point o.01); recorded here so decide-cases does not re-raise it as new. | no | t.06 |
