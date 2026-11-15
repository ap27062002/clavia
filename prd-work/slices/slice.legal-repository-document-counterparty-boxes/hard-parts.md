---
id: hard-parts.slice.legal-repository-document-counterparty-boxes
kind: hard-parts
slice: slice.legal-repository-document-counterparty-boxes
change: chg.2026-11-15.repository-counterparty-free-text
status: done
---

# Hard parts: slice.legal-repository-document-counterparty-boxes

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | (inline below) | 3 |
| code | app/src/data/repository.ts, app/src/clavia/repository, the backend builder of uacode PR #61393 | (inline below) | 3 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.whole-list-each-save | every change sends the whole list, not one name | a box saved on a page another person changed must not drop their names; Update refuses a stale page (expectedLastUpdated) and the page reads the document again | book.1, code.1 | legal-repository-document.r.two-people-change-one-document · fe:clavia/repository/RepositoryDocumentPage.tsx "expectedLastUpdated: expected" | legal-repository-document.set-counterparty.k.changed-while-open | kept |
| hp.older-answer-has-one-name | an older List or Get (UAT today) sends one counterparty and no counterparties | the cell and the boxes must still show that one name, and a "-" must stay no name (LB-848) | code.2 | fe:data/repository.ts "const list = Array.isArray(r.counterparties)" | proof: a row with only counterparty shows that name; a "-" shows none | kept |
| hp.sort-and-subtitle-open | sort by Counterparty and the details subtitle wait on an open two-way question | q.legal-repository-document-several-names-sort-and-subtitle is open, so the subtitle keeps the first name and sorting stays the server's | book.2 | legal-repository-document.r.several-names-sort-and-subtitle | out of slice: built when the question is answered | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the browser writes nothing itself; every write is one call to a Repository automation, which stores it |
| Who may do it | the server answers access, canEdit and canShare; the screens only hide what the server would refuse (hp.whole-list-each-save) |
| Old data and the move to the new rule | an older List or Get (UAT today) carries no new fields; the screens fall back to the one counterparty and to editing on, Share off |
| Two things at the same time | does not apply beyond legal-repository-document.r.two-people-change-one-document, which Update already enforces with expectedLastUpdated |
| People part way through | does not apply: nobody waits inside a Repository document |
