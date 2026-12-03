---
id: hard-parts.slice.lb-1989-review-table-chat-panel
kind: hard-parts
slice: slice.lb-1989-review-table-chat-panel
change: chg.2026-12-03.lb-1989-review-table-chat-panel
status: done
---

# Hard parts: slice.lb-1989-review-table-chat-panel

The change builds the chat column beside a table: the ask box, the first-open intro turn, the fixed sample
answers with their citation chips, up to three suggestions, the question and offer cards, the reading row
with Stop, the two sample chat changes and the Close chat / Show chat toggle. Everything reads and writes
the one sample store. The finders found four code hard parts and two book hard parts, and the real ones are
the store's missing reading reader and the reply shape it must gain.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched actions, at the newest version | finders/code.md | 4 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.one-reading-reader | The reading row, Stop and the answer-column-still-being-read rule need a reader for the store's `readings`, which no function exposes today | `store.readings` is written by `rerunAnswer` alone, so the chat has nothing to draw a running reading from; a chat screen keeping its own reading would make the chat and the table disagree | code.1 | fe:data/reviewTables.ts "store.readings.push(reading)" | proof: the reading row shows Reading N of M with Stop while a reading runs, and the answer says it is reading them now | kept |
| hp.reply-shape | The chat's reply must hold the answer's words, its cited cells, its suggestions and its table effect, where the store holds one flat list of strings | `chatReplies: Record<string, string[]>` has no shape for a citation, a suggestion or a change; a second structure beside it would drift from the store the table reads | code.2 | fe:data/reviewTablesSample.ts "chatReplies: Record<string, string[]>" | proof: a fixed sample answer draws its cited cells as chips and up to three suggestions under it | kept |
| hp.one-store | Every write the chat makes goes through the one sample store, so the chat and the table never disagree about the table a person just changed | the store is module state; a chat screen holding its own messages, columns or documents would show a table the table screen does not | code.4 | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" | proof: after the Add-a-column chat change the table has the new column in the same session | kept |
| hp.app-composer | The ask box is the app's own Composer, so its Enter-to-send, Shift+Enter break, + menu and greyed Send come from one place | drawing a second box would drift from the app's own ask box rules and from the Send the book names | code.3 | fe:clavia/chat/Composer.tsx "export default function Composer({" | out of slice: slice.lb-1988-review-table-screen | kept |
| hp.who-may-use-the-chat | The chat column, a suggestion and Stop each show only to who may use the chat, and View never gets a chat | the conditions differ per role (owner, Edit, Legal Admin may; Review on their own rows; View none), so one wrong reading shows a control the person may not use | book.1 | legal-review-table.c.may-use-the-chat | proof: View opens the table full width with no chat and no Show chat | kept |
| hp.answer-order | A fixed sample answer must be reachable by the rule's fixed order, so the chat's first reply is the table's answers, not a suggestion or an offer | a sample answer answered from the wrong place would contradict the rule it is the sample of | book.2 | legal-review-chat.answer-from-the-table.r.the-tables-answers-first | proof: the first-open reply counts 59 documents, 7 columns, 1 verified, 65 need review and 1 flagged | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.reply-shape and hp.one-store: the chat's reply shape and the one in-memory store are the whole shape this change stores |
| Scale and read limits | does not apply: the sample holds six tables, 59 documents and seven columns, and the chat reads them in one pass with no paging or tree read |
| Abuse | does not apply: nothing here is reachable by a caller who skips the screen, and every chat read answers from the same sample whoever asks |
| Who may do it | hp.who-may-use-the-chat: the who-may conditions are the one place a wrong reading changes what a person sees and may press |
| How it reaches people | does not apply: no message is sent, no timer runs and no outside client reads anything in this change |
| Links to other things | hp.one-store: the chat links a table and its documents, and a citation chip presses into the table's own view, so the link to the table is the one that can break |
| History that must survive a delete | does not apply: the sample's history rows are cleared with the table and nothing outside the table keeps an id of it |
| People part way through | hp.one-reading-reader: a reading is the one wait here, and the chat must show it, offer Stop and say a column is still being read |
| Different behaviour per kind | does not apply: the chat's messages and cards are all one kind of thing in this slice, and the sample fixes which card shows |
| Two things at the same time | does not apply: the store is one in-memory copy in one browser tab, so two people cannot reach it at once in this change |
| A trigger or timer that runs twice | does not apply: nothing here is triggered and nothing is timed; the reading row is drawn from the sample's own reading |
| Old data and the move to the new rule | does not apply: there is no stored review table anywhere to move, so nothing old has to be cleaned or rewritten |
