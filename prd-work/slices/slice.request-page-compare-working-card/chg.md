---
id: chg.2026-11-10.request-page-compare-working-card
kind: change
title: The Compare wait on the request page is the working card
slice: slice.request-page-compare-working-card
status: open
---

# The Compare wait on the request page is the working card

## 1. Why
LB-559, LB-520: the prototype's PR #394 put one working card for every wait into `screen.request-page.compare-pending`,
but the request page still drew LB-481's own compare card. The book row is right and keeps its target text; the code
must follow it. PR #455 adds a Built note to the row saying what is built: the card is the shared working card, and
the last two steps tick with no count because `Legal Document | Compare` answers with none. The fix touches app/src
only: `fe:clavia/shared/WorkingCard.tsx`, `fe:clavia/shared/workingSteps.ts`, `fe:clavia/intake/CompareWork.tsx`,
`fe:clavia/intake/compareRun.ts` and `fe:clavia/clavia.css`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.compare-pending | changed | screens/part-4-requests.md | target text kept, a Built note added; the card must follow it; why: rule-differs:screen.request-page.compare-pending.working-card, t.01, t.02, t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.request-page-compare-working-card
why: the Compare wait drew LB-481's own card, not the working card the book row names
decisions: []
added: []
changed: [screen.request-page.compare-pending]
removed: []
```

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.compare-pending | while a compare runs: the redline's name, greyed, with a small ring turning (Comparing, its aria-label), first in the document lists; and, in the document pane, the working card in place of the version: Comparing <side> with <side> (the two versions of one document read Comparing v<a> with v<b> of <document>), the document (or both) under it, and four steps, Reading each side, Lining up the clauses and Marking every change, each ticked with its result — the clause and change counts — as the next one starts | the Documents tab's list and the Overview tab's Recent Documents, from the press of the compare dialog's Compare until `Legal Document \| Compare` answers (LB-481). The name is the typed one of a new document, else <document> — v<a> vs v<b>, or <document> v<a> vs <document> v<b> for two documents. The card shows only when the pane was open as the compare began, and only while that same version is on show: open another document or version and the pane shows it, the row stays. The steps move on about every second, as the prototype's working card does; the automation answers once, with no word on how far it got, so the last step stays the one running until the answer comes and nothing is ticked that may not be done. On the answer the documents are read again and the row and card go, and the toast says where the redline is; on a failure they go at once and the toast says These versions could not be compared, with the reason. Both belong to the request they began on: on another request neither shows. **Built** 2026-11-10 (LB-559, LB-520): the card is the shared working card, clavia/shared/WorkingCard.tsx, paced at the prototype's 1.1 s beat. The two reading steps tick with their version names; Lining up the clauses ticks with no count, and the card goes on the answer without showing the change count, because `Legal Document \| Compare` answers with no clause or change counts. The card has no Still working line and no Try again: the row says neither for a compare | no action: shows the compare that is running; nothing to press | actor.lawyer, actor.legal-admin | proto:src/modules-work.js "h('span', { class: 'rqp-dc-ring', 'aria-label': 'Comparing' })" · proto:src/modules-work.js "title: two ? `Comparing ${sideName(A)} with ${sideName(B)}`" · proto:src/modules-work.js "['Lining up the clauses', mxPlural(res.rows.length, 'clause')]" · fe:clavia/intake/RequestPage.tsx "{pendingCompare && <ComparePendingRow work={pendingCompare.work} />}" · fe:clavia/intake/compareRun.ts "head: two ? `Comparing ${sideA} with ${sideB}`" · fe:clavia/shared/WorkingCard.tsx "export function WorkingCard({" |
