---
id: chg.2026-11-11.ask-selection-chip-clears
kind: change
title: The Ask Clavia selection chip goes when the words are deselected (LB-541)
status: done
---

# The Ask Clavia selection chip goes when the words are deselected (LB-541)

## 1. Why
LB-541: Apoorva Ankit found the selected-text chip stayed in the Ask Clavia composer after she
deselected. The book **missed** this: it had no rule for the chip, so the code's guess (keep the chip for any selection outside the page) went unchecked. A new rule is added from her answer, with an example. The fix
touches app/src only: `fe:documentHost/web/webHost.ts` and its test. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.ask-in-pane.r.the-selection-rides-as-a-chip | changed | part-4-requests/legal-document/ask-in-pane.md | the chip goes once nothing in the document is selected, and stays while the person types in the composer; why: rule-differs:legal-document.ask-in-pane.r.the-selection-rides-as-a-chip.stays-after-deselect, t.03, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.ask-selection-chip-clears
why: the selected-text chip stayed in the Ask Clavia composer after the words were deselected
decisions: []
added: []
changed: [legal-document.ask-in-pane.r.the-selection-rides-as-a-chip]
removed: []
```

### part-4-requests/legal-document/ask-in-pane.md, 2. Rules

#### legal-document.ask-in-pane.r.the-selection-rides-as-a-chip · The words selected in the document ride on the next question as a chip
**While** a person has words selected in the request document, **the system shall** show them as a chip in the Ask Clavia composer and send them with the next question, the way the Word add-in shows Word's selection; the chip **shall** stay while they type in the composer, and **shall** go once nothing in the document is selected: a click in the document, or anywhere outside it that is not the composer.

```rule
id: legal-document.ask-in-pane.r.the-selection-rides-as-a-chip
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-ask-in-pane-selection-chip]
examples: [legal-document.ask-in-pane.x.ana-clicks-away-from-the-words]
proofs: []
sources:
  - pm:answers.md "the chip goes once the words are no longer selected"
```
