---
id: hard-parts.slice.repository-list-filters
kind: hard-parts
slice: slice.repository-list-filters
change: chg.2026-11-14.repository-list-filters
status: done
---
<!-- TEMPLATE for <book>-work/slices/slice.repository-list-filters/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.repository-list-filters

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 0 |
| code | the code of the touched actions, at the newest version | finders/code.md | 1 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 1 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.a-ticked-value-no-document-has | a ticked value no document has now (from a shared address, or after its last document went) still shows in its chip with 0, though the rule says a chip offers only values in use | the code keeps it so it can be unticked (d.01); without it a value ticked in an old address could filter the list to nothing with no tick box to take it off | code.1 | fe:clavia/repository/RepositoryListScreen.tsx "a ticked value no document has now stays" · legal-repository-document.r.a-chip-offers-only-values-in-use | screen.repository-list.k.ticked-value-no-document-has; q.repository-list-ticked-value-no-document-has | kept |
| hp.or-within-a-chip | ticks in one chip must OR and chips must AND, End date included; Intake's read could only AND its filters | every chip of this change sends all its ticks to List together; whether List ORs within a chip was left to engineering to confirm, and List is not exported here | findings.1 | findings:findings.md "Engineering to confirm the read can" | proof: Type MSA and DPA ticked lists the documents of either type, and adding Status Active keeps only the active ones | kept |
| hp.a-long-counterparty-menu | the Counterparty chip lists every counterparty in use in one menu, with no search box and no paging | the facet list is taken whole from the List answer; with hundreds of counterparties the menu is one long list, and whether List caps it is not shown on this branch | scale.1 | fe:data/repository.ts "arr(r[key]).flatMap((x) => {" · legal-repository-document.r.chips-or-within-and-and-across | proof: with 300 counterparties in use, the Counterparty menu lists all 300 with their counts and scrolls | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the list stores nothing; its view lives in the page address |
| Scale and read limits | hp.a-long-counterparty-menu |
| Abuse | does not apply: the list only reads, and the server checks the Legal role on every call (legal-repository-document.r.every-call-is-checked-at-the-server) |
| Who may do it | does not apply: Legal roles only, unchanged by this slice; LegalOnly and the server gate it |
| How it reaches people | does not apply: nothing is sent to anyone |
| Links to other things | hp.a-ticked-value-no-document-has, hp.or-within-a-chip |
| History that must survive a delete | does not apply: the list writes no history |
| People part way through | does not apply: nobody is part way through a list read; a new read starts from the first batch |
| Different behaviour per kind | does not apply: every document type and source is drawn the same way |
| Two things at the same time | does not apply: two people reading the list read the same documents; nothing is written |
| A trigger or timer that runs twice | does not apply: the only timer is the 300 ms search pause, which reads and writes no record |
| Old data and the move to the new rule | does not apply: the Vault was browser sample data and nothing stored moves |
