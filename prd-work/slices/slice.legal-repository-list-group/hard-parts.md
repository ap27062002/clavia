---
id: hard-parts.slice.legal-repository-list-group
kind: hard-parts
slice: slice.legal-repository-list-group
change: chg.2026-11-14.legal-repository-list-group
status: done
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-repository-list-group/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-repository-list-group

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 0 |
| code | the code of the touched actions, at the newest version | finders/code.md | 1 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.no-counterparty-group-sends-a-blank-value | the No counterparty group reads its rows with group set to its value, which is blank, and List takes a blank group as no group at all, so that group may list every document instead of those with no counterparty | the browser keys this group as ~none and names it No counterparty, but sends its blank value unchanged; whether List tells a blank group from no group is on orbit and not exported here | code.1 | fe:data/repository.ts "one group's value, to read that group's rows" · fe:data/repository.ts "group: state.group ? (page.group ?? '') : ''," · fe:clavia/repository/RepositoryListScreen.tsx "<GroupRows g={g} state={state} today={today}" | dropped: a false alarm. List takes a blank group value as the No counterparty group, and it works out the groups before the filters; listParams now names a group only for that group's own read (fe:data/repository.ts "state.group && page.group !== undefined ? { group: page.group }"), so the grouped main read sends none | dropped |
| hp.more-than-25-groups | grouped, the list asks List for one batch only (offset 0, limit 25) and draws the groups that answer gives; there is no second batch and no scroll foot for groups, so with more than 25 counterparties any groups past the first answer may never show | grouping by Counterparty grows with every counterparty in use; whether List returns every group whatever the limit is not shown on this branch | scale.1 | fe:clavia/repository/RepositoryListScreen.tsx "length: group ? 1 : at + (list.hasMore ? 2 : 1)" · fe:clavia/repository/RepositoryListScreen.tsx "{!group && body === 'rows' && (" · fe:data/repository.ts "limit: page.limit ?? REPOSITORY_PAGE_SIZE," | proof: grouped by Counterparty with 30 counterparties in use, all 30 group headers show | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the list stores nothing; its view lives in the page address |
| Scale and read limits | hp.more-than-25-groups |
| Abuse | does not apply: the list only reads, and the server checks the Legal role on every call (legal-repository-document.r.every-call-is-checked-at-the-server) |
| Who may do it | does not apply: Legal roles only, unchanged by this slice; LegalOnly and the server gate it |
| How it reaches people | does not apply: nothing is sent to anyone |
| Links to other things | does not apply: the list reads documents and names no other record |
| History that must survive a delete | does not apply: the list writes no history |
| People part way through | does not apply: nobody is part way through a list read; a new read starts from the first batch |
| Different behaviour per kind | does not apply: hp.no-counterparty-group-sends-a-blank-value was dropped as a false alarm; every group is drawn the same way |
| Two things at the same time | does not apply: two people reading the list read the same documents; nothing is written |
| A trigger or timer that runs twice | does not apply: the only timer is the 300 ms search pause, which reads and writes no record |
| Old data and the move to the new rule | does not apply: the Vault was browser sample data and nothing stored moves |
