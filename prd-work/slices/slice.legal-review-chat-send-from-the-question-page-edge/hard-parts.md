---
id: hard-parts.slice.legal-review-chat-send-from-the-question-page-edge
kind: hard-parts
slice: slice.legal-review-chat-send-from-the-question-page-edge
change: chg.2026-12-03.lb-2011-question-page-edge
status: done
---

# Hard parts: slice.legal-review-chat-send-from-the-question-page-edge

The change builds one screen's edge behaviour, on a page that already exists on main. It touches no action
page of its own (the action the page drives, legal-review-chat.send-from-the-question-page, is read, not
changed), so `list_rows.py` found 0 required grid rows and the finders' hard parts are about the screen and
the send, not about a stored link or a part-way state. An example send, an off Send and the page itself are
already true on main; the draft is the one part left to build.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (none for this part) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.draft-kept-on-the-question-page | What was typed on the question-first page and left unsent must be kept as a draft in that browser | the draft effect writes only when the page opened from a template (`mode === 'create'`), so the question-first page writes nothing; lifting the gate must not disturb the Create page's path or write under the wrong key | code.3 | fe:clavia/reviewTables/CreateReviewTablePage.tsx "if (stage !== 'ask' \|\| mode !== 'create') return" | proof: type words on the Start in chat page, leave without sending, come back, and the words are still in the box under the person's own key | kept |
| hp.draft-belongs-to-the-person | The draft belongs to the browser and the person, not to the table or the question, and its store and key are the code's call | the store and key are per person today (`clavia.reviewTables.createDraft.<personId>`); writing under another key or person would leak one person's draft to another (o.01) | book.2 | legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft | proof: the question-first draft comes back under the signed-in person's own key, and never shows to another person | kept |
| hp.example-sends-through-the-same-path | An example question sends at once, through the same send a typed question uses | a second path for the example would drift from the typed send (the same rule and the next rule both name it), and a wrong path would search nothing on a press | book.1 | legal-review-chat.send-from-the-question-page.r.send-starts-the-table-from-the-question | proof: an example question on the Start in chat page runs one send, the same as typing it and pressing Send | kept |
| hp.send-off-while-empty | Send stays off while the box is empty or holds spaces only, and pressing it searches nothing and makes no table | the answer function throws on an empty question, so an off Send that still fires would show a not-built error instead of staying silent | code.1 | fe:data/reviewTables.ts "if (!question.trim()) throw new ReviewTablesNotYet" | proof: with three spaces in the box Send is off, and no new table appears on the Review tables list | kept |
| hp.new-page-under-legal-only | The page is a route under `LegalOnly` over the in-app sample store, and nothing outside the browser may be called | the ticket's decision keeps the backend hard coded, and a page on another person's route would break the who-may rule the screen row names | code.2 | fe:App.tsx "import ReviewTablesListScreen from '@/clavia/reviewTables/ReviewTablesListScreen'" | proof: the Start in chat page opens from New review table > Start in chat and a Non-legal person cannot reach it | kept |
| hp.one-search-per-press | Exactly one search may run per press, so a spaces-only box and every keystroke must not send | the ticket names the 10,000-document limit for a review table, and a page that searched on every keystroke would run searches the book never asked for | scale.1 | target.review-table-documents-limit | proof: a spaces-only box sends nothing, and an example press runs one search | kept |
| hp.the-feature-has-no-code-yet | This page is a screen of the Review tables feature whose store is sample data in the app | f.review-tables-no-code says the feature is built from scratch; a page built against a guessed backend would not be the book's page | book.2 | legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft | same as hp.draft-belongs-to-the-person | merged |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.draft-kept-on-the-question-page, hp.draft-belongs-to-the-person: the draft is a browser-stored value the Create page already keeps, and reusing its store is what this change does |
| Scale and read limits | hp.one-search-per-press: the question a press sends is what a search runs over documents, under the ticket's 10,000-document target |
| Abuse | does not apply: the page is reachable only through the Legal-only Review Tables surface, and every read answers from the same in-app sample whoever asks |
| Who may do it | hp.new-page-under-legal-only: the route sits under LegalOnly, and the who-may rule the screen row names is not changed |
| How it reaches people | does not apply: nothing is sent to a real person, no timer runs and no outside client reads anything here |
| Links to other things | does not apply: the send starts a table and the table stores the chat's id on its own page (legal-review-table.l.chat); nothing this change builds rewrites that link |
| History that must survive a delete | does not apply: the page writes no history row; the send's own history belongs to legal-review-table.start-from-a-question |
| People part way through | does not apply: a person is on a page, not inside a run, a queue or a wait, so nobody is part way through anything |
| Different behaviour per kind | does not apply: the page handles one kind of input, a question; there is no second kind to differ from |
| Two things at the same time | does not apply: the page holds one box in one browser tab, and the sample store is one in-memory copy; a second question while one is out is conv.review-table-chat.r.one-message-is-answered-at-a-time, not this change |
| A trigger or timer that runs twice | does not apply: nothing here is triggered and nothing is timed; an example press is one press, one send (hp.one-search-per-press) |
| Old data and the move to the new rule | does not apply: no review table or draft is stored on a server, and a draft already left in the browser by the Create page is read by the same store without a rewrite |
