---
id: chg.2026-11-29.playbook-tab-runs-from-the-row
kind: change
title: The Playbook tab runs a playbook from its row, with no step before Run (LB-1302)
slice: slice.lb-1302-playbook-tab-runs-from-the-row
status: open
---

# The Playbook tab runs a playbook from its row, with no step before Run (LB-1302)

## 1. Why
LB-1302, a gap row from the build loop (rule-differs:legal-document.run-playbook.r.the-pane-shows-words-states.lb-1302):
the rule said the pane shows, before a run, the chosen playbook's clauses with the line
"These are the playbook’s clauses. Run it to check your document against them." and Run — a step
between picking a playbook and running it. The code does not draw that step: each playbook's row
carries its own Run and starts that playbook's run at once (t.01), and the line and its Run are
drawn only for a playbook on show with nothing scored (t.02). The book was wrong. Engineering
(Harshal Kotti) decided on 2026-11-30, written on the ticket: keep Run on each row and drop the step
from the book, with no code change (dec.2026-11-29.playbook-tab-runs-from-the-row). Applied as
`prd/changes/done/chg.2026-11-29.playbook-tab-runs-from-the-row.md`. No code and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.run-playbook.r.the-pane-shows-words-states | changed | part-4-requests/legal-document/run-playbook.md | its sentence now says, before a run, the playbooks this person may see, each row with Run, which starts that playbook's run at once with no step before it; why: rule-differs:legal-document.run-playbook.r.the-pane-shows-words-states.lb-1302, t.02, d.01 |
| legal-document.run-playbook.x.before-the-first-run | changed | part-4-requests/legal-document/run-playbook.md | the example now says the pane lists the playbooks Ana may see, the NDA playbook's row among them with Run, and no step or line before Run asks her to run it; why: t.02, d.01 |
| screen.request-doc-playbook.choose-playbook | changed | screens/part-4-requests.md | the list before any run, each row with its clause count and Run; pressing a row's Run starts that playbook's run; why: t.01, t.03 |
| screen.request-doc-playbook.run | changed | screens/part-4-requests.md | Run sits on each playbook's row in the Playbook tab, not beside the line the rule used to ask for; why: t.01 |
| proof.before-the-first-run | changed | proofs.md | its expected now reads the playbook's row with Run, and no step before Run; why: t.01, t.02 |
| proof.request-doc-playbook-long-names-at-two-widths | changed | proofs.md | its before-the-run reading names the playbook's row with Run, not the line; why: t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.playbook-tab-runs-from-the-row
why: the book asked for a step before a run that the Playbook tab does not draw; Run sits on each row
decisions: [dec.2026-11-29.playbook-tab-runs-from-the-row]
added: []
changed: [legal-document.run-playbook.r.the-pane-shows-words-states, legal-document.run-playbook.x.before-the-first-run, screen.request-doc-playbook.choose-playbook, screen.request-doc-playbook.run, proof.before-the-first-run, proof.request-doc-playbook-long-names-at-two-widths]
removed: []
```

### part-4-requests/legal-document/run-playbook.md, 2. Rules

#### legal-document.run-playbook.r.the-pane-shows-words-states · The pane's states are the Word add-in's
**While** a request document's Playbook tab is open, **the system shall** show the Word add-in's states and no others: before a run, the playbooks this person may see, each row with Run, which starts that playbook's run at once with no step before it (dec.2026-11-29.playbook-tab-runs-from-the-row); while a run goes, the list with a note at its foot that counts how many of the playbook's clauses have finished their run, never going down and never more than the total; after a run that failed, "Couldn't run the playbook" with the reason, Re-run playbook and Run another playbook; and a search or filter with nothing in it says so, with a way back to all clauses.

### part-4-requests/legal-document/run-playbook.md, 3. Examples

```example
id: legal-document.run-playbook.x.before-the-first-run
rules: [legal-document.run-playbook.r.the-pane-shows-words-states]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - nobody has run a playbook on the Northwind NDA in Ana's pane
when: Ana picks the NDA playbook's row in the Playbook tab
then:
  - the pane lists the playbooks Ana may see, the NDA playbook's row among them with Run, and no step or line before Run asks her to run it
  - read back: nothing is written until Ana presses Run on the row
proof: none
```

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-doc-playbook.choose-playbook | the playbooks this person may see, each with its clause count and Run, and Run another playbook once one has run | target, no code yet: the list in the Playbook tab, before any run, and a link under a failed run | no action: pressing a row's Run starts that playbook's run at once (legal-document.run-playbook) | actor.lawyer, actor.legal-admin | fe:review/parts/LibraryList.tsx "every published playbook" |
| screen.request-doc-playbook.run | Run | target, no code yet: on each playbook's row in the Playbook tab | legal-document.run-playbook | actor.lawyer, actor.legal-admin | fe:review/parts/PlaybookRow.tsx "label: 'Run'" |
