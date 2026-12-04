---
slice: slice.legal-review-instruction-remove
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: build-loop-lb-1868
made_at: 2026-12-04T00:20:00Z
status: draft
slice_kind: bug
---

# Today: nothing in the app removes a table's instruction, and the chat has no line to say so

The code was read on branch agent/loop-lr971543790de3db3b91369acb, off origin/main (217936b408f).

## 1. The ask
> Remove one of a table's instructions, from its chat: in a table's chat, one instruction is removed by its number ("remove instruction 2") or by its words ("stop following the date rule"). Clavia removes it at once, with no card and no Undo, and says that answers already in the table do not change: readings from then on no longer follow it. Who may is legal-review-instruction.save.r.owner-edit-and-legal-admin-only. Nothing of it is built (`ours: no-code-yet`). Started from: screen.composer.send.

(Atlas LB-1868, parent LB-1985.) The ticket's own "How to check it" line ("the book has no worked example for these rules yet. Write one in the book first.") is stale: the book already holds two worked examples for the remove (`legal-review-instruction.remove.x.grace-removes-the-date-rule`, `legal-review-instruction.remove.x.no-such-rule`) and both rules are `status: decided` under dec.2026-10-27.pm-is-the-reference, so this slice changes no book page (build_slice step 5d).

Seeds given to find_touched.py: legal-review-instruction.remove, legal-review-instruction.remove.r.answers-already-in-the-table-dont-change, legal-review-instruction.remove.r.an-instruction-it-cannot-find, legal-review-instruction.remove.t.removed, legal-review-instruction.remove.t.couldnt-find.

No gap row of its own was written: the decision's bookIds carry the `slice.` id, so build_slice step 3a wins over step 4.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| conv.review-reading.r.every-reading-follows-the-tables-instructions | conventions/review-reading.md | reads | named by the answers-stay rule: readings from then on no longer follow the removed one | n/a: the convention is read, not changed |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision both rules of this slice are decided by | n/a: the decision is read, not changed |
| kind.review-chat-change.instructions | part-10-review-tables/kinds-review-chat-change.md | reads | the kind the remove is one of: at once, with no card | n/a: the kind is read, not changed |
| kind.review-table-message.instruction | part-10-review-tables/kinds-review-table-message.md | reads | the kind a remove message is read as | n/a: the kind is read, not changed |
| legal-review-chat.list-instructions | part-10-review-tables/legal-review-chat/list-instructions.md | reads | named by the cannot-find rule: the list its message points to | n/a: the reply is another ticket's (LB-1864, PR #1304) |
| legal-review-instruction | part-10-review-tables/legal-review-instruction/00-about.md | reads | the thing the removed instruction is | n/a: the thing row is read, not changed |
| legal-review-instruction.change.k.changed-while-open | part-10-review-tables/legal-review-instruction/change.md | reads | the changed-while-open case the remove names too | n/a: the case row is read, not changed |
| legal-review-instruction.f.number | part-10-review-tables/legal-review-instruction/00-about.md | reads | the number a remove names an instruction by, and renumbers after it | t.08 |
| legal-review-instruction.f.rule | part-10-review-tables/legal-review-instruction/00-about.md | reads | the rule words the Removed line says back | n/a: the field is read, not changed |
| legal-review-instruction.history.none | part-10-review-tables/legal-review-instruction/00-about.md | reads | a remove writes no history row for the instruction | n/a: the history row is read, not changed |
| legal-review-instruction.keep.with-its-table | part-10-review-tables/legal-review-instruction/00-about.md | reads | a remove removes one instruction, never the table's others | n/a: the keep row is read, not changed |
| legal-review-instruction.l.made-by | part-10-review-tables/legal-review-instruction/00-about.md | reads | who saved an instruction gives them no right over it | n/a: the link row is read, not changed |
| legal-review-instruction.l.table | part-10-review-tables/legal-review-instruction/00-about.md | reads | the instruction belongs to the table whose chat removes it | n/a: the link row is read, not changed |
| legal-review-instruction.remove | part-10-review-tables/legal-review-instruction/remove.md | changes | the action this slice builds: it is `ours: no-code-yet` today | t.01, t.02, t.03, t.06 |
| legal-review-instruction.remove.k.bad-input | part-10-review-tables/legal-review-instruction/remove.md | reads | the case the cannot-find rule covers | n/a: the case row is read, not changed |
| legal-review-instruction.remove.k.changed-while-open | part-10-review-tables/legal-review-instruction/remove.md | reads | the case the answers-stay rule covers | n/a: the case row is read, not changed |
| legal-review-instruction.remove.k.confirm-first | part-10-review-tables/legal-review-instruction/remove.md | reads | the case that says no confirm card is shown | t.07 |
| legal-review-instruction.remove.k.copy | part-10-review-tables/legal-review-instruction/remove.md | reads | a remove copies nothing | n/a: the case row is read, not changed |
| legal-review-instruction.remove.k.deleted-link | part-10-review-tables/legal-review-instruction/remove.md | reads | the case the cannot-find rule covers | n/a: the case row is read, not changed |
| legal-review-instruction.remove.k.empty-input | part-10-review-tables/legal-review-instruction/remove.md | reads | naming no instruction is not a remove | n/a: the case row is read, not changed |
| legal-review-instruction.remove.k.input-while-busy | part-10-review-tables/legal-review-instruction/remove.md | reads | one message is answered at a time | n/a: the chat's own ticket answers it (LB-1989) |
| legal-review-instruction.remove.k.locked | part-10-review-tables/legal-review-instruction/remove.md | reads | an archived table is read only | n/a: the case row is read, not changed |
| legal-review-instruction.remove.k.outside | part-10-review-tables/legal-review-instruction/remove.md | reads | a remove changes only the table and sends nothing out | n/a: the case row is read, not changed |
| legal-review-instruction.remove.k.read-cap | part-10-review-tables/legal-review-instruction/remove.md | reads | the remove reads one table's short numbered list | n/a: the case row is read, not changed |
| legal-review-instruction.remove.k.same-time | part-10-review-tables/legal-review-instruction/remove.md | reads | one message is answered at a time | n/a: the case row is read, not changed |
| legal-review-instruction.remove.k.server-check | part-10-review-tables/legal-review-instruction/remove.md | reads | the server refuses a remove from anyone else | n/a: the case row is read, not changed |
| legal-review-instruction.remove.k.time | part-10-review-tables/legal-review-instruction/remove.md | reads | the instruction goes at once, with no Undo | t.07 |
| legal-review-instruction.remove.k.who-may | part-10-review-tables/legal-review-instruction/remove.md | reads | owner, Edit and Legal Admin remove; Review and View are refused | t.05 |
| legal-review-instruction.remove.r.an-instruction-it-cannot-find | part-10-review-tables/legal-review-instruction/remove.md | changes | the rule this slice builds: naming no instruction removes nothing | t.04 |
| legal-review-instruction.remove.r.answers-already-in-the-table-dont-change | part-10-review-tables/legal-review-instruction/remove.md | changes | the rule this slice builds: remove at once, leave every answer, renumber the rest | t.01, t.02, t.03, t.04, t.07 |
| legal-review-instruction.remove.t.couldnt-find | part-10-review-tables/legal-review-instruction/remove.md | reads | the words the cannot-find reply says | t.04 |
| legal-review-instruction.remove.t.removed | part-10-review-tables/legal-review-instruction/remove.md | reads | the words the Removed reply says | t.04 |
| legal-review-instruction.remove.x.grace-removes-the-date-rule | part-10-review-tables/legal-review-instruction/remove.md | reads | the worked example the two rules carry | n/a: the example is read, not changed |
| legal-review-instruction.remove.x.no-such-rule | part-10-review-tables/legal-review-instruction/remove.md | reads | the worked example the cannot-find rule carries | n/a: the example is read, not changed |
| legal-review-instruction.save.k.numeric-range | part-10-review-tables/legal-review-instruction/save.md | reads | names the remove's own answers-stay rule | n/a: the case row is read, not changed |
| legal-review-instruction.save.x.lena-asks-for-an-instruction | part-10-review-tables/legal-review-instruction/save.md | reads | named by the answers-stay rule: who-may example | n/a: the example is read, not changed |
| legal-review-table.c.may-change-columns | part-10-review-tables/legal-review-table/00-about.md | reads | the condition that decides who may set instructions | n/a: the condition is read, not changed |
| screen.composer.send | screens/part-1-chat.md | reads | the control the remove starts from | n/a: the ask box is another ticket's (LB-1989) |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| pm:request-2026-11-30-review-tables.md | n/a | n/a | yes | from touched.json: the PM request the rules' sources quote; it is a book source, not code, and no claim of this slice cites it |
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the one sample store — `listInstructions` and `setInstruction` keep one instruction per table, `chatAnswerIdFor` picks the fixed answer, `sayChatAnswer`/`answerInChat` write it, and `roleOn`/`mayChangeDocuments` decide who may do what |
| fe:data/reviewTablesSample.ts | n/a | n/a | yes | added by reader: `ReviewTableInstruction` holds id, tableId and text only, the instructions start empty, and `SAMPLE_CHAT_ANSWERS` holds the fixed replies by id |
| fe:clavia/reviewTables/ReviewTableChat.tsx | n/a | n/a | yes | added by reader: the chat column — the ask box's Send calls `answerInChat`, and the Undo line and the card are drawn only when the reply carries one |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The sample store keeps one instruction per table: `setInstruction` finds that table's instruction and overwrites its text in place, and no write anywhere takes an instruction off. | legal-review-instruction.remove.r.answers-already-in-the-table-dont-change | fe:data/reviewTables.ts "const found = store.instructions.find((i) => i.tableId === tableId)" | no |
| t.02 | The chat's message matching has no remove branch: it tests a sync, documents, a column, the review words, a change of control and the offer words, then falls back to the table read. | legal-review-instruction.remove.r.answers-already-in-the-table-dont-change | fe:data/reviewTables.ts "if (/non-compete\|noncompete\|insurance\|governing law/.test(t)) return 'offer-card'" | no |
| t.03 | `answerInChat` writes one fixed sample answer chosen by `chatAnswerIdFor`, so a message asking to remove an instruction is answered by the table-read fallback and nothing is removed. | legal-review-instruction.remove.r.answers-already-in-the-table-dont-change | fe:data/reviewTables.ts "return sayChatAnswer(tableId, chatAnswerIdFor(text))" | no |
| t.04 | Neither remove reply's words are in the sample: no `SAMPLE_CHAT_ANSWERS` entry holds the Removed line or the couldn't-find line, so neither can be said. | legal-review-instruction.remove.t.removed | fe:data/reviewTablesSample.ts "export const SAMPLE_CHAT_ANSWERS: Record<string, ChatAnswer> = {" | no |
| t.05 | No test or check anywhere asks who may change an instruction: the store's own tests ask who may see a table and who may change its documents. | legal-review-instruction.save.r.owner-edit-and-legal-admin-only | fe:data/reviewTables.ts "const role = roleOn(tableId, personId)" | no |
| t.06 | Every Review Tables screen and its chat read the one in-memory sample store marked sample data, and no table is seeded with an instruction. | none | fe:data/reviewTablesSample.ts "const instructions: ReviewTableInstruction[] = []" | not-in-book |
| t.07 | The chat column draws an Undo line only when its reply carries a done change and a card only when it carries a card, so a reply with neither draws neither. | legal-review-instruction.remove.k.confirm-first | fe:clavia/reviewTables/ReviewTableChat.tsx "if (reply?.done) setChange(reply.done)" | yes |
| t.08 | An instruction holds no number: `ReviewTableInstruction` is `id`, `tableId` and `text`, so "instruction 2" has nothing to match today. | legal-review-instruction.f.number | fe:data/reviewTablesSample.ts "export interface ReviewTableInstruction {" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the inventory's `json_id_paths` for review_table, reviewTable, instruction and legal-review: no JSON field of this app holds an instruction id, and find_touched.py listed 0 json paths | 0 |
| used-by | grep of `app/src` for `listInstructions\|setInstruction\|instructions` : `app/src/data/reviewTables.ts`, `reviewTablesSample.ts`, `ReviewTableChat.tsx` and the store's own tests; nothing outside the store reads or writes one | 0 |
| history | grep of `app/src/data/reviewTables.ts` for the history write: `touch` writes one row per table write and records no instruction; nothing outside the table reads a row back | 0 |
| timer | grep of `app/src/data/reviewTables.ts` for `setInterval\|setTimeout`: the module's own sample latency and the chat's own reading tick, neither of which reads an instruction | 0 |
| shared-code | grep of `app/src` for `from '@/data/reviewTables'`: the Review Tables screens, the chat column and the store's tests all read the one module | 1 |
| copy | grep of `app/src` for `duplicateReviewTable`: the list's row menu and the data module; a duplicate copies the table's own rows and columns, and no instruction is seeded to copy | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the sample store | every Review Tables screen and its chat | `store` (app/src/data/reviewTables.ts, in memory) | a remove that kept its own list of instructions, or a chat that removed one without the store's write, would leave the chat and the table disagreeing about the table a person just changed | legal-review-instruction.remove.r.answers-already-in-the-table-dont-change | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-review-instruction.remove.r.answers-already-in-the-table-dont-change | a remove takes the instruction off at once and numbers the instructions after it again | `setInstruction` finds the table's one instruction and overwrites its text; no write removes one, and the record holds no number | wrong-fact |
| d.02 | t.02 | legal-review-instruction.remove.r.answers-already-in-the-table-dont-change | a message naming an instruction by its number or its words removes it | the message matching has no remove branch: a remove is answered as the table-read fallback | wrong-fact |
| d.03 | t.03 | legal-review-instruction.remove.r.answers-already-in-the-table-dont-change | the chat removes it at once and says legal-review-instruction.remove.t.removed | `answerInChat` writes a fixed sample answer that changes nothing | wrong-fact |
| d.04 | t.04 | legal-review-instruction.remove.t.removed | the words "Removed the instruction <rule>. Answers already in the table don't change." and the couldn't-find line | no sample answer holds either line | wrong-fact |
| d.05 | t.05 | legal-review-instruction.save.r.owner-edit-and-legal-admin-only | only the owner, Edit and Legal Admins change instructions, and the server refuses anyone else | no check asks who may change an instruction | wrong-fact |
| d.06 | t.06 | none | no book row names the sample store standing in for the backend | every Review Tables read and write answers from `app/src/data/reviewTablesSample.ts`, in memory, marked sample data | missing-in-book |
| d.07 | t.08 | legal-review-instruction.f.number | an instruction has a number, by which a person removes it, and the list is numbered again after a remove | the sample's instruction holds id, tableId and text only | wrong-fact |

## 7. Already true?
Answer: no
- t.01 to t.06 and t.08: nothing removes an instruction, no message reaches a remove, neither reply's words exist, no who-may check reads an instruction, and no number is held, so the code must follow the book.
- t.07 is already true and is only read: the chat column draws a card and an Undo line only when the reply carries one, which is exactly the remove's no-card, no-Undo shape.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The sample store stands in for the backend, so the remove is made in memory and marked sample data (the ticket's own decision, Harshal Kotti, 2 Dec 2026). | no | t.06 |
