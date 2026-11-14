---
id: hard-parts.slice.legal-repository-list-table
kind: hard-parts
slice: slice.legal-repository-list-table
change: chg.2026-11-14.legal-repository-list-table
status: done
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-repository-list-table/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-repository-list-table

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 0 |
| code | the code of the touched actions, at the newest version | finders/code.md | 1 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.escape-on-the-details-page-with-a-menu-open | the details page goes back to the list on any Escape not marked handled, but the row menu kind (PopMenu) closes on Escape without marking it, so once the details page holds such a menu one Escape both closes it and leaves the page | the rule says Escape first closes an open menu and only the next goes back; this change adds the window listener now, while the menus come with the details page slice | code.1 | fe:clavia/repository/RepositoryDocumentPage.tsx "if (e.key === 'Escape' && !e.defaultPrevented) navigate(back)" · fe:clavia/chat/PopMenu.tsx "const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()" · legal-repository-document.x.escape-twice | out of slice: slice.legal-repository-details-layout | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the list stores nothing; its view lives in the page address |
| Scale and read limits | does not apply: limits.md found no limit line; the list reads 25 a batch as Intake does |
| Abuse | does not apply: the list only reads, and the server checks the Legal role on every call (legal-repository-document.r.every-call-is-checked-at-the-server) |
| Who may do it | does not apply: Legal roles only, unchanged by this slice; LegalOnly and the server gate it |
| How it reaches people | does not apply: nothing is sent to anyone |
| Links to other things | does not apply: the list reads documents and names no other record |
| History that must survive a delete | does not apply: the list writes no history |
| People part way through | does not apply: nobody is part way through a list read; a new read starts from the first batch |
| Different behaviour per kind | does not apply: every document type and source is drawn the same way |
| Two things at the same time | hp.escape-on-the-details-page-with-a-menu-open |
| A trigger or timer that runs twice | does not apply: the only timer is the 300 ms search pause, which reads and writes no record |
| Old data and the move to the new rule | does not apply: the Vault was browser sample data and nothing stored moves |
