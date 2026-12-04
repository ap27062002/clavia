---
id: hard-parts.slice.legal-review-instruction-remove
kind: hard-parts
slice: slice.legal-review-instruction-remove
change: chg.2026-12-04.legal-review-instruction-remove
status: draft
---

# Hard parts: slice.legal-review-instruction-remove

The change builds the remove of one of a table's instructions from its chat: the message is matched by the
instruction's number or by its words, the remove is made at once with no card and no Undo, every answer in
the table is left as it is, the instructions after the removed one are numbered again, and the words of one of
the book's two replies are said back. Everything reads and writes the one sample store. The finders found three
book hard parts and five code hard parts; the real ones are the who-may rule that lives on another action's page,
the renumbering, and the store having no write that takes an instruction off.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 3 |
| code | the code of the touched actions, at the newest version | finders/code.md | 5 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.who-may-lives-elsewhere | The who-may of a remove is another action's rule, reaching `legal-review-table.c.may-change-columns` | a remove that checked nothing, or checked the wrong role, would let a Review or View person take an instruction off the table; the check must read the table's own roles through `roleOn`, since the instruction's page carries no condition of its own | book.1 | legal-review-instruction.remove.k.who-may | proof: an owner, an Edit person and a Legal Admin remove an instruction, and a Review or View person removes nothing and is told only people who can edit the table can change its instructions | kept |
| hp.renumber-after-a-remove | The remove renumbers the instructions after the one it takes off, so the list always reads 1, 2, 3, and the reply says the removed rule's own words back | a remove that left the numbers alone, or that could not name the rule it removed, would contradict the rule it is the build of | book.2 | legal-review-instruction.remove.r.answers-already-in-the-table-dont-change | proof: after removing instruction 2 of three, the old instruction 3 reads as instruction 2 and the Removed line holds the removed rule's words | kept |
| hp.couldnt-find-points-at-the-list | The cannot-find reply points the person at the chat's numbered list (`legal-review-chat.list-instructions`), which another ticket builds | the reply must keep the book's own words and must not promise a list this ticket does not build | book.3 | legal-review-instruction.remove.r.an-instruction-it-cannot-find | proof: naming no instruction removes nothing and says the book's own couldn't-find line, word for word | kept |
| hp.one-write-that-takes-one-off | The store keeps one instruction per table and has no write that takes one off: `setInstruction` finds the table's instruction and overwrites its text | the remove must splice the instruction out of the store's own list, not a screen's copy of it, or the table and the chat disagree | code.1 | fe:data/reviewTables.ts "const found = store.instructions.find((i) => i.tableId === tableId)" | proof: after a remove the store holds one fewer instruction of that table and no other table's list changed | kept |
| hp.message-branch | `chatAnswerIdFor` has no remove branch, so a remove message falls through to the table-read fallback and nothing happens | the message matching must gain the remove branch before the fallback, and must not steal a message that happens to hold the word "remove" about a column | code.2 | fe:data/reviewTables.ts "if (/non-compete\|noncompete\|insurance\|governing law/.test(t)) return 'offer-card'" | proof: "remove instruction 2" and "stop following the date rule" reach the remove, and an add-column or sync message still reaches its own answer | kept |
| hp.two-replies-in-the-sample | The fixed replies live in `SAMPLE_CHAT_ANSWERS` by id and neither remove reply's words are there | both replies must be added with the book's own words, and the Removed one must carry the removed rule's words rather than a fixed sentence | code.3 | fe:data/reviewTablesSample.ts "export const SAMPLE_CHAT_ANSWERS: Record<string, ChatAnswer> = {" | proof: the Removed reply's body holds the removed instruction's own words and the couldn't-find reply holds the book's line | kept |
| hp.no-number-to-match | `ReviewTableInstruction` holds id, tableId and text only, so no instruction has a number to match "instruction 2" against | the number must be derived from the table's instruction order, read through the one store, and must be the number the list reply would show | code.4 | fe:data/reviewTablesSample.ts "export interface ReviewTableInstruction {" | proof: "remove instruction 2" takes off the table's second instruction in the store's own order | kept |
| hp.one-store | Every Review Tables screen and its chat read the one in-memory store, which is module state | a remove made outside the store's write leaves the chat and the table disagreeing about the table a person just changed | code.5 | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" | proof: after a remove made in the chat the table's own read of its instructions is one shorter in the same session | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.no-number-to-match: the instruction's own shape holds no number, so the number the remove matches on has to be read from the table's instruction order |
| Scale and read limits | does not apply: the remove reads one table's own short numbered list (the sample seeds no instruction at all), and the 100-column target is untouched by a remove |
| Abuse | does not apply: the sample store answers every read inside one browser tab, so no caller can skip the screen and reach the store from outside |
| Who may do it | hp.who-may-lives-elsewhere: the who-may of a remove lives on another action's page and reaches the table's own role check, so one wrong reading lets the wrong person remove |
| How it reaches people | does not apply: a remove sends no message to anyone and runs on no timer; it changes the table's own instructions and answers in memory only |
| Links to other things | hp.one-write-that-takes-one-off: the instruction stores its table's id, so the remove must take the instruction off the one table whose chat it was asked in and leave every other table alone |
| History that must survive a delete | does not apply: an instruction has no history row of its own and the remove writes none, so nothing of it must survive |
| People part way through | does not apply: an instruction holds nobody part way through anything, and a reading already running goes on with the instructions it started with |
| Different behaviour per kind | does not apply: a remove is one kind of message with one reply, and the sample fixes which of the two replies shows |
| Two things at the same time | does not apply: the store is one in-memory copy in one browser tab, so two people cannot reach it at once in this change |
| A trigger or timer that runs twice | does not apply: nothing here is triggered and nothing is timed; the remove is made once, when its message is sent |
| Old data and the move to the new rule | does not apply: there is no stored table or instruction anywhere to move, since the backend is the sample store and it starts with none |
