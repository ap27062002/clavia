---
id: hard-parts.slice.legal-review-chat-answer-which-ones
kind: hard-parts
slice: slice.legal-review-chat-answer-which-ones
change: chg.2026-12-03.lb-1854-answer-which-ones
status: done
---

# Hard parts: slice.legal-review-chat-answer-which-ones

The change counts a table's cells to answer a which ones question and draws the answer as a chat turn: These N
with a chip each, the count with the card List them here, or filter the table?, None of the M, the left-out
words chips, the options counted, the presence and the column summary. Everything reads the one sample store.
The finders found two code hard parts, two book hard parts and one scale hard part, and the real ones are the
answer's value shape and the asker-only filter.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched actions, at the newest version | finders/code.md | 4 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.one-store | The count must read the one sample store's rows, columns and answers, so the chat and the table never disagree about the table a person sees | the store is module state; a counting helper or a chat screen holding its own arrays would count a table the table screen does not show | code.1 | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" | proof: the which ones count matches the rows the table shows in the same session | kept |
| hp.value-words-or-number | An amount comparison, a Yes / No count and a presence count must read the column's type and the answer's words, because an answer is stored as plain words | nothing in the store tells an amount from a rule in words, and the book leaves a words answer and another currency out and says so with chips | code.2 | fe:data/reviewTablesSample.ts "value: string" | proof: an amount question leaves the words answers out and says them with chips | kept |
| hp.filter-is-the-askers-view | The Filter the table press must change only the asker's own view, through legal-review-view.change-from-chat, with Undo | the rule and kind.review-chat-change.view-only both say the view change is the asker's; a filter kept on the table would change what every other person sees, and the reply shape has no filter effect to make it with | book.2, code.3 | legal-review-view.change-from-chat | proof: after Filter the table only the asker's rows are filtered and Undo brings all M back | kept |
| hp.rules-are-settled | The eight rules are all `decided` and their page has no open question, so the build must follow their own words and change no book page | the ticket's own "How to check it" says the book has no worked example, but the page already carries seven (legal-review-chat.answer-which-ones.x.four-with-30-days and its siblings), each `proof: none`, so a build that rewrote a rule would contradict a decided one | book.1 | legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | proof: the built answer says the book's own words and no book page changed | kept |
| hp.list-cap | A List them list shows up to 50 matches numbered, then and N more in the table with Filter the table | the rule's own read-cap case fixes the cut at 50; a build that lists every match breaks it | scale.1 | legal-review-chat.answer-which-ones.k.read-cap | proof: more than 50 matches list the first 50 and then and N more | kept |
| hp.answer-is-a-chat-turn | The counted answer must arrive as the store's own chat reply, so the chat column draws it with the card and the Undo line it already draws | `answerInChat` is the only path a reply takes to the screen, and a screen holding its own list would not refresh the table | code.4 | fe:clavia/reviewTables/ReviewTableChat.tsx "const reply = await answerInChat(table.id, words)" | proof: a which ones answer shows in the table's chat with its card and Undo | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.one-store and hp.value-words-or-number: the one in-memory store and the words an answer is held as are the whole shape this change reads |
| Scale and read limits | hp.list-cap: the rule's own 50-match cut is the one limit here |
| Abuse | does not apply: nothing here is reachable by a caller who skips the screen, and every count answers from the same sample whoever asks |
| Who may do it | does not apply: the chat's who-may readings are LB-1989's (legal-review-table.c.may-use-the-chat), and a which ones answer adds no control of its own |
| How it reaches people | does not apply: no message is sent, no timer runs and no outside client reads anything in this change |
| Links to other things | hp.filter-is-the-askers-view: the answer's only link is the asker's own view, and a wrong reading changes another person's table |
| History that must survive a delete | does not apply: the sample's history rows are cleared with the table and nothing outside the table keeps an id of it |
| People part way through | does not apply: nobody is inside a run, a queue or a wait here; the chat answers at once |
| Different behaviour per kind | hp.value-words-or-number: a column's type decides how its answers are counted (an amount, an option, a Yes / No), so the kinds differ |
| Two things at the same time | does not apply: the store is one in-memory copy in one browser tab, so two people cannot reach it at once in this change |
| A trigger or timer that runs twice | does not apply: nothing here is triggered and nothing is timed |
| Old data and the move to the new rule | does not apply: there is no stored review table anywhere to move, so nothing old has to be cleaned or rewritten |
