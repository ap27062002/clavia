---
id: hard-parts.slice.repository-list-empty-clear-filters
kind: hard-parts
slice: slice.repository-list-empty-clear-filters
change: chg.2026-11-14.repository-list-empty-clear-filters
status: done
---
<!-- TEMPLATE for <book>-work/slices/slice.repository-list-empty-clear-filters/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.repository-list-empty-clear-filters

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
| hp.filters-and-search-both-empty | with filters and a search both on and nothing found, both clauses of the rule apply; the code shows the search state and offers Clear filters beside it | List states only the combined total, so the browser cannot tell which of the two emptied the list; the book does not say which state wins | book.1 | legal-repository-document.r.nothing-matches-says-why · fe:clavia/repository/repositoryView.ts "The server states only the combined" | screen.repository-list.k.filters-and-search-both-empty; q.repository-list-filters-and-search-both-empty | kept |
| hp.in-process-row-beside-an-empty-state | a person whose only file is still In process sees its In process row and, under the table, "No documents yet." (or "No documents match these filters"); the empty state and the row show together | In process rows are counted nowhere and drawn whatever the filter, so the empty state is chosen as if the table were empty while the table still shows | code.1 | fe:clavia/repository/RepositoryListScreen.tsx "inProcess.length > 0) && body !== 'forbidden'" · fe:clavia/repository/RepositoryListScreen.tsx "No documents yet." | screen.repository-list.k.in-process-beside-empty-state; q.repository-list-in-process-beside-empty-state | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the list stores nothing; its view lives in the page address |
| Scale and read limits | does not apply: limits.md found no limit line; the list reads 25 a batch as Intake does |
| Abuse | does not apply: the list only reads, and the server checks the Legal role on every call (legal-repository-document.r.every-call-is-checked-at-the-server) |
| Who may do it | does not apply: Legal roles only, unchanged by this slice; LegalOnly and the server gate it |
| How it reaches people | does not apply: nothing is sent to anyone |
| Links to other things | hp.filters-and-search-both-empty |
| History that must survive a delete | does not apply: the list writes no history |
| People part way through | hp.in-process-row-beside-an-empty-state |
| Different behaviour per kind | does not apply: every document type and source is drawn the same way |
| Two things at the same time | does not apply: two people reading the list read the same documents; nothing is written |
| A trigger or timer that runs twice | does not apply: the only timer is the 300 ms search pause, which reads and writes no record |
| Old data and the move to the new rule | does not apply: the Vault was browser sample data and nothing stored moves |
