---
id: hard-parts.slice.playbook-details-page-loading
kind: hard-parts
slice: slice.playbook-details-page-loading
change: chg.2026-11-11.lb-571-page-loading
status: done
---
<!-- TEMPLATE for <book>-work/slices/slice.playbook-details-page-loading/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, merged ("same as hp.<id>" in becomes), dropped (reason in becomes).
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.playbook-details-page-loading

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 1 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 1 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

The third similar-miss finder (by code, similar-finder-c) made no progress for 25 minutes and was stopped, so bug.a-wait-draws-nothing has two finders, not the three the line asks for, and no finder walked the code for it. No similar-judge ran: the places in similar/ are unjudged. So check-today M1 and M3, reported through decide-cases C13, stay blocking for this slice; nothing was written to make them pass. The five hard-part finder files were written by the slice's own author, not by five fresh agents.

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.opening-must-end | a playbook must not stay on Opening the playbook… for ever | a read row now counts as still opening | code.1 | fe:clavia/playbooks/usePlaybookEditor.ts "setDraft(server)" | proof: playbookIsGone is false with a row and true with none, and the seed effect runs on the first answer of a key | kept |
| hp.ring-needs-room | the ring must be centred wherever it is drawn | each place was read: .view and the ask Frame are flex columns | code.2 | fe:clavia/clavia.css ".view { flex: 1; overflow-y: auto; display: flex; flex-direction: column; }" | proof: the browser steps in the PR show it centred | kept |
| hp.no-wrong-chat | the wait must not look like another chat | the loader has no words and no header | code.3 | fe:clavia/home/HomeScreen.tsx "would flash" | proof: the browser steps show the ring, then the chat | kept |
| hp.one-wait-one-voice | the two playbook routes must read the same, through the viewer's own code load too | the link page and the viewer's lazy boundary use the sheet's words | book.1 | obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses | proof: the browser steps read Opening the playbook… on both routes | kept |
| hp.failure-says-broken | a failed link-page read says the link is broken | the failure is outside the wait | findings.1 | findings:findings.md "A playbook's link page calls a failed read a broken link." | out of slice: slice.playbook-details-page-read-failure | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: nothing is stored |
| Scale and read limits | does not apply: no new read, and no number decides what shows |
| Abuse | does not apply: a loader offers nothing to press |
| Who may do it | does not apply: the blocked pages are unchanged and come after the wait |
| How it reaches people | does not apply: nobody is messaged |
| Links to other things | does not apply: cases.md section 3 keeps every link |
| History that must survive a delete | does not apply: no history row is written |
| People part way through | does not apply: a wait lives only on one screen |
| Different behaviour per kind | hp.one-wait-one-voice |
| Two things at the same time | does not apply: each wait is one screen's own |
| A trigger or timer that runs twice | does not apply: no trigger or timer |
| Old data and the move to the new rule | does not apply: no data moves |
