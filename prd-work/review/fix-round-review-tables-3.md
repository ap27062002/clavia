# Fix round 3: the Review tables book run (round-review-tables-3.md)

Fixer: rt-fixer-3. Truth: `prd-work/pm/request-2026-11-30-review-tables.md`, its "Plan check in chat, 2026-11-30"
and "More answers in chat, 2026-11-30" blocks over the description. Where the request did not settle a point, the
rule is `unknown` with a question, and no decided rule, example or journey step states the outcome. Nothing committed.

Check: `prd-work/check/round-review-tables-8.txt` (full `check.py prd`, exit 0, every blocking count 0; K65 0;
R20 278 -> 282, the four new `unknown` rules). `journeys.py check prd` exit 0. `open_findings.py` (run on a copy of
rounds 1 to 3 named round-1..3.md, as it reads only `round-<n>.md`): exit 0, 1 handed to the person, 0 faults.

| finding | result | what changed |
|---|---|---|
| r3.01 | fixed | conv.review-table-chat.r.cant-add-columns-documents-instructions-rename drops "never a pointer to Share or Save"; it only routes to legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not (unknown). No other page said it. |
| r3.02 | fixed (narrowed, question kept) | Q3 settles which files become rows, not what "N new" counts, so q.legal-review-watched-folder-a-new-file-of-another-type stays open. legal-review-watched-folder.notice-changes.r.a-new-file-counts-towards-n-new now names a PDF, DOC or DOCX file only (questions []); new `unknown` legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type (the recommended answer) with example x.a-png-lands-in-the-folder (waits); the question now blocks the new rule. f.new-files' meaning and the page's section 1 say PDF, DOC and DOCX. |
| r3.03 | fixed (decided from Q3) | New decided legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types (decision dec.2026-11-30.only-pdf-doc-and-docx-become-rows, quoting "the Create page and Add files refuse other types"): refused before upload with legal-review-row.add.t.only-pdf-doc-and-docx, the other files of the same drop kept as chips; example x.a-png-is-refused. The cards rule is scoped to "the ask box on Home or in a chat", with a note naming the new rule. Added to the decision's `changes`. |
| r3.04 | fixed (narrowed) | legal-review-comment.r.a-mentioned-person-may-read-the-thread holds for "every person a comment mentions who may open the table"; the share-by-mention is the unknown rule's. legal-review-comment.x.sam-comments: Sam (View) mentions Matt, who is on the table; a no-access mention points to x.lena-mentions-nadia (waits). legal-review-comment.add.r.at-lists-people-with-access-then-legal-people-without inserts on a pick of a person with access; who may pick a person without access is the unknown rule's. Neighbours: kinds-legal-review-share-role prose ("may share", names the question), tell-the-mentioned section 1, feature-review-table-comments scope row. tell-the-mentioned's Matt (Edit) example kept: both options let Edit share. |
| r3.05 | turned into a question (open finding) | The request says "Its chats stay in History" but not for whom. New `unknown` legal-review-chat.r.a-deleted-tables-chat-is-read-by-the-people-who-had-it (the recommended answer, with `remembers:` the people who could read the chat at the delete, kept on the conversation until it is deleted), example x.matt-reloads-history-after-the-delete (waits), and q.legal-review-chat-who-reads-a-deleted-tables-chat (`door: one-way`, default wait). The read rule names it; legal-review-table.delete.r.name-deleted-no-undo-table-leaves names it; both ripple rows (legal-review-chat/00-about.md and delete.md) drop "for everyone who had it" and name the new rule. Row under `## Open findings`. |
| r3.06 | fixed (narrowed) | legal-review-view.change-from-chat.r.filter-value-show-only-ones-days drops "in place of the ones they had"; new `unknown` legal-review-view.change-from-chat.r.a-chat-filter-and-the-rules-already-set (replace, Undo puts the old rules back) with example x.grace-already-filters-to-flagged (waits); the question now blocks it; the named-documents rule names it too; x.thirty-days-notice says Grace has no filter rules. |
| r3.07 | fixed (narrowed) | legal-review-column.add-first-columns.r.the-card-asks-again-until-skip-or-3: Skip with no pick closes with t.skipped (the request's line); new `unknown` legal-review-column.add-first-columns.r.skip-after-a-pick (no message); x.grace-skips waits; the prose that said the words are fixed now names the new rule; journey.grace-asks-clavia-on-home step 7 says only that the card closes. |
| r3.08 | fixed | share.r.done-saves-people-roles-and-general-access: Sharing updated "when a role, a removal or General access changed", Done with nothing changed named as q.legal-review-table-share-closed-without-done. |
| r3.09 | fixed | journeys.md people list: Lee is on no table "until Grace shares him". |
| r3.10 | fixed | journey.roger-adds-columns-on-a-table-he-is-not-shared step 15 cites legal-review-table.r.an-export-over-10000-cells-is-emailed. |
| r3.11 | fixed | journey.dana-views-and-priya-asks-beyond-review step 11: Clavia says only Grace or a Legal Admin can archive or delete this table. |
| r3.12 | fixed | answer-review-questions.r.assigned-me-left-me-rows-answers is for a person with at least one row assigned; none is q.legal-review-chat-no-rows-assigned-words. |

Refused: none.

Change note `chg.2026-11-30.review-tables-feature`: a paragraph in section 1, and 10 rows added (5 rules, 4
examples, 1 question), also in its `added:` list. Round file: the blocking cells of the six fixed findings read
"fixed (blocking; rt-fixer-3)", so `open_findings.py` reads only r3.05 as still open.
