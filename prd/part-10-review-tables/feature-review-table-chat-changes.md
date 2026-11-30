---
id: feat.review-table-chat-changes
kind: feature
title: Change a table by chat
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.clavia]
load: [q.feat-review-table-chat-changes-load-and-cost]
cost: [q.feat-review-table-chat-changes-load-and-cost]
---

# Change a table by chat

## 1. Job
When it is quicker to say what I want than to find the control, I want to ask Clavia to add or remove documents, change many answers, assign rows, add, rename, move, remove or re-run columns and set standing rules for the table, with a confirm first wherever answers or access change, so the table changes the way I said and I can always see and undo what was done.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-chat-changes.scope.add-documents | in | add the MSAs from the Repository, add the Kestrel contracts, add the order forms in a Google Drive folder: Clavia finds them as a search, asks with the confirm card listing them, and adds and reads them; documents attached and sent are added as on Home; none found is said; for the owner, Edit and Legal Admin only | documents are named, not hunted for | pm:request-2026-11-30-review-tables.md "Clavia finds them (B2.2), then asks with the confirm card:" |
| feat.review-table-chat-changes.scope.remove-documents | in | remove the Kestrel documents, take out the expired ones: the confirm card listing them, then the rows leave the table with Undo, and the documents stay where they came from | a removal is confirmed first | pm:request-2026-11-30-review-tables.md "Their answers leave this table. The documents stay where they came from." |
| feat.review-table-chat-changes.scope.bulk-edit | in | set, change or make a column to a value for named documents or all: the card asking which documents when none are named; the value checked like a cell edit; verified answers included only when named one by one; the confirm card listing old and new; each answer set, verified by the asker, any flag removed, with Undo; answers in columns that mention it marked Needs review | the one way the chat changes answers, and it is the person's own edit (dec.2026-11-30.clavia-never-verifies) | pm:request-2026-11-30-review-tables.md "They’ll show as changed by you and verified. The old answers stay in History." |
| feat.review-table-chat-changes.scope.assign | in | assign the Brightline rows to Grace, give Priya the ones renewing in December: the confirm card listing them, saying when the person gets Review, then done as from the assign menu, with Undo; unassign by name; a Non-legal person cannot be given rows | handing out work is confirmed first | pm:request-2026-11-30-review-tables.md "Done as A24.4, with Undo." |
| feat.review-table-chat-changes.scope.column-changes | in | add a column by name (added and read at once, with Undo), rename the table, rename, remove (after its confirm card), move, re-run and change the prompt or type of a column (on the confirm card); a column name Clavia cannot find, and the 100-column limit, are said; for the owner, Edit and Legal Admin only | columns change in words as well as in the menu | pm:request-2026-11-30-review-tables.md "Owner, Edit, Legal Admin. Others:" |
| feat.review-table-chat-changes.scope.rerun | in | re-run by chat always after the confirm card; the outcomes are those of a re-run from the table, and Clavia never accepts or rejects for the person; re-read the verified ones too replaces verified answers outright after the card says so; a Review person may re-run one of their own answers | a re-run can change checked answers, so it is asked first | pm:request-2026-11-30-review-tables.md "By chat as B6.6 (Re-run), always after the confirm card." · pm:request-2026-11-30-review-tables.md "Clavia never accepts or rejects for them." |
| feat.review-table-chat-changes.scope.instructions | in | instructions, for the owner, Edit and Legal Admin: save (from now on …) with the card offering to re-run only the columns the rule affects, list, change and remove, each with its words; what an instruction can and cannot change; every reading after it says how many instructions it follows, and the answers follow them; a template saved from the table keeps none of them (dec.2026-11-30.a-review-template-holds-only-its-columns) | a standing rule is said once and kept | pm:request-2026-11-30-review-tables.md "It can't change who may do what, or make Clavia verify." · pm:request-2026-11-30-review-tables.md "Template save only carries the question" |
| feat.review-table-chat-changes.scope.mentions-by-clavia | in | a column Clavia makes that depends on others is written with @mentions, the mentioned columns added first when missing; asked to change such a column, Clavia rewrites the prompt with the new mention on the confirm card | worked-out columns stay linked to their parts | pm:request-2026-11-30-review-tables.md "it writes the prompt with @mentions and adds the mentioned columns first if they are missing (B3.1)." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-chat-changes.step.add-documents | ask Clavia to add documents from the Repository and confirm | screen.composer.send | legal-review-row.add-from-chat |
| feat.review-table-chat-changes.step.remove-documents | ask Clavia to remove documents and confirm | screen.composer.send | legal-review-row.remove-from-chat |
| feat.review-table-chat-changes.step.bulk-edit | ask Clavia to change a column's answers and confirm | screen.composer.send | legal-review-answer.change-from-chat |
| feat.review-table-chat-changes.step.assign | ask Clavia to assign rows and confirm | screen.composer.send | legal-review-row.assign-from-chat |
| feat.review-table-chat-changes.step.add-a-column | ask Clavia to add a column by name | screen.composer.send | legal-review-column.add-from-chat |
| feat.review-table-chat-changes.step.change-a-column | ask Clavia to rename, move, remove or change a column | screen.composer.send | legal-review-column.change-from-chat |
| feat.review-table-chat-changes.step.rerun | ask Clavia to re-run a column and confirm | screen.composer.send | legal-review-reading.rerun-from-chat |
| feat.review-table-chat-changes.step.save-an-instruction | tell Clavia from now on … | screen.composer.send | legal-review-instruction.save |
| feat.review-table-chat-changes.step.rerun-after-an-instruction | answer Re-run N columns on the card after an instruction | screen.question-card.option | legal-review-reading.rerun-after-an-instruction |
| feat.review-table-chat-changes.step.list-instructions | ask which instructions the table has | screen.composer.send | legal-review-chat.list-instructions |
| feat.review-table-chat-changes.step.change-an-instruction | ask Clavia to change instruction 2 | screen.composer.send | legal-review-instruction.change |
| feat.review-table-chat-changes.step.remove-an-instruction | ask Clavia to remove an instruction | screen.composer.send | legal-review-instruction.remove |

## 4. Work with no screen
None: every change by chat starts from the person's message or their answer on a card.

## 5. Targets
| target | why it matters here |
|---|---|
| target.review-table-columns-limit | a column asked for over it is refused, and nothing else happens |

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-chat-changes-load-and-cost
blocks: [feat.review-table-chat-changes]
ask: How many changes are asked of Clavia by chat at once and a day, how many answers in one bulk edit, and what may one change cost? A change is a model call over the message and the table, then the writes it confirms; readings it starts are the reading feature's cost. The request gives no number.
options: [10 changes at once, 300 changes a day, up to 2000 answers in one bulk edit, a change under 5 cents before reading; 30 changes at once, 1500 changes a day, up to 10,000 answers in one bulk edit, a change under 15 cents before reading]
recommended: 10 changes at once, 300 changes a day, up to 2000 answers in one bulk edit, a change under 5 cents before reading
default_if_no_answer: 10 changes at once, 300 changes a day, up to 2000 answers in one bulk edit, a change under 5 cents before reading
door: two-way
level: main
who: [engineering]
status: open
```
