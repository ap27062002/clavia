---
id: hard-parts.slice.legal-review-column-rename-edge
kind: hard-parts
slice: slice.legal-review-column-rename-edge
change: chg.2026-12-03.legal-review-column-rename-edge
status: done
---

# Hard parts: slice.legal-review-column-rename-edge

The change makes the column card's rename follow the book: the store's `editColumn` refuses a name another
column of the table already has and keeps the old name for an empty one, the card stays open with the
name-taken words, and every prompt that mentions the column shows the new name at once. Everything reads and
writes the one sample store. The finders found five code hard parts and three book hard parts; the real ones
are the name comparison in the store and the mention rendering.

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
| hp.name-check-in-the-store | The taken-or-empty name check must live in the store's `editColumn`, which today looks only for the column being renamed and never at the table's other columns | the card and the chat both reach the store, so a check only in the card would let a rename from the chat save a taken name | code.1, code.3, book.1 | fe:data/reviewTables.ts "const c = store.columns.find((x) => x.tableId === tableId && x.id === columnId)" | proof: renaming Law to Governing law saves no rename, keeps the name Law, and a name left empty keeps the old name | kept |
| hp.card-stays-open | A refused rename keeps the card open with the name as typed and shows the name-taken words | the card closes on every save and says "Column saved" today, so a refusal has no way back to the card | code.4, book.2 | fe:clavia/reviewTables/ReviewTableScreen.tsx "onSaved('Column saved. Clavia is reading it again.')" | proof: a taken name is refused with the name-taken words and the card stays open | kept |
| hp.mention-renders-from-the-column | A mention is stored as `@<columnId>` and nothing renders it by its column's name, so a renamed column's prompt must render the mention from the column, not from stored words | the mention keeps the column id and the rule reads no answer again, so the render must be from the column and must not re-run the reading | code.2, book.3 | fe:data/reviewTables.ts "c.question.replace(new RegExp" | proof: after a rename Notice deadline's prompt reads @End date minus @Notice period and no answer is read again | kept |
| hp.one-store | Every Review Tables screen reads the one sample store, which is module state, so the rename must go through it so the header and every prompt agree at once | a screen keeping its own column name would show a header the table does not have | code.5 | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" | proof: the header and every prompt show the new name in the same session | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.name-check-in-the-store and hp.one-store: the name comparison and the one in-memory store are the whole shape this change stores |
| Scale and read limits | does not apply: a rename reads one table's columns, at most 100 (legal-review-table.r.at-most-100-columns), in one pass; the sample holds seven columns |
| Abuse | does not apply: nothing here is reachable by a caller who skips the screen, and every rename answers from the same sample whoever asks |
| Who may do it | does not apply: who may rename a column (legal-review-table.c.may-change-columns) is not changed here, and the sample says a Legal Admin is signed in |
| How it reaches people | does not apply: no message is sent, no timer runs and no outside client reads anything in this change |
| Links to other things | hp.mention-renders-from-the-column: the one link a rename touches is a mention, and it must keep the same column and show the new name |
| History that must survive a delete | does not apply: a rename writes the sample store's own history line, for the session, and nothing outside the table keeps it |
| People part way through | does not apply: a column holds nobody part way through anything, and a reading that waits or runs is the ripple row in cases.md |
| Different behaviour per kind | does not apply: a column's name is one kind of thing here, and the sample fixes which card shows |
| Two things at the same time | does not apply: the store is one in-memory copy in one browser tab, so two people cannot reach it at once in this change |
| A trigger or timer that runs twice | does not apply: nothing here is triggered and nothing is timed |
| Old data and the move to the new rule | does not apply: there is no stored review table anywhere to move, so nothing old has to be cleaned or rewritten |
