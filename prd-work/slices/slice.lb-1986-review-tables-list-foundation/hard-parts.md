---
id: hard-parts.slice.lb-1986-review-tables-list-foundation
kind: hard-parts
slice: slice.lb-1986-review-tables-list-foundation
change: chg.2026-12-02.lb-1986-review-tables-list
status: done
---

# Hard parts: slice.lb-1986-review-tables-list-foundation

The change touches no action page of its own: it adds a rail item, a route and a list screen whose
reads and writes answer from a sample store in the app. The five finders read the book, the code, the
reference docs (none), the findings file and the code's own read limits, and each found nothing this
change makes hard beyond the one hard part that is real: the sample store must be the only place a
later ticket's writes go.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 1 |
| code | the code of the touched actions, at the newest version | finders/code.md | 1 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.sample-store-is-the-only-store | Every read and write of the later five tickets answers from one in-memory sample store, and a write must not leak out of it | the store is module state, so a second copy (a second import path, or a screen holding its own array) would make two screens disagree, and nothing in the book tells the code where the boundary is | code.1 | feat.review-tables-list.scope.layout | out of slice: slice.lb-1987-review-tables-start | kept |
| hp.legal-admin-before-owner | A person who owns a table resolves to `owner` before `legal-admin`, and the two readings differ only in name | legal-review-table.c.is-owner and .c.is-legal-admin both hold for a Legal Admin who also owns a table, so the order decides which menu items show | book.1 | legal-review-table.c.may-archive-and-delete | proof: a Legal Admin who owns an archived table sees Restore and Delete | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.sample-store-is-the-only-store: the store is module state in memory, and that is the whole shape this change stores |
| Scale and read limits | does not apply: the sample holds six tables and the list reads them all in one pass, with no paging, tree read or limit |
| Abuse | does not apply: nothing here is reachable by a caller who skips the screen, and every read answers from the same sample whoever asks |
| Who may do it | hp.legal-admin-before-owner: the who-may checks are the one place a wrong reading changes what a person sees |
| How it reaches people | does not apply: no message is sent, no timer runs and no outside client reads anything in this change |
| Links to other things | does not apply: a review table links to its chat, its rows and its columns, and none of those exist yet, so no link can break |
| History that must survive a delete | does not apply: the sample's own history rows are cleared with the table and nothing outside the table keeps an id of it |
| People part way through | does not apply: a person is on a table, not inside a run, a queue or a wait, so nobody is part way through anything |
| Different behaviour per kind | does not apply: the list's rows are all one kind of thing, a review table |
| Two things at the same time | does not apply: the store is one in-memory copy in one browser tab, so two people cannot reach it at once in this change |
| A trigger or timer that runs twice | does not apply: nothing here is triggered and nothing is timed |
| Old data and the move to the new rule | does not apply: there is no stored review table anywhere to move, so nothing old has to be cleaned or rewritten |
