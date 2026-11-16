---
id: cases.legal-request-signed-moves-itself
kind: cases
slice: slice.legal-request-signed-moves-itself
change: chg.2026-11-15.signed-moves-itself
status: draft
skill_version: git:3c1df3f5 files:a85c1012
---

# Cases: slice.legal-request-signed-moves-itself

## 1. What changes
a fully signed request moves itself to Signed and waits under the Signed filter; the by-hand prompts go

No action page's behaviour is touched. The write-back still edits text on the Update Field page (its t.row-mark-completed row and the started_from list that names screen.intake-list.row-mark-completed) and feat.intake-list.step.complete, through hp.stale-rows-of-the-row-item, but those are screen text, not rows the decide-cases table counts. The change removes two screen controls that start legal-activity.legal-intake-update-field (the list row's and the banner's Mark as Completed) and changes a list read; the run itself, its links and its history are not changed, and a control is not a row that touches an action (decide-cases, "Which actions a change touches"). It was listed in a first pass, and its six unchanged ripple and history rows were taken out again: the history rows dragged a 2026-10-29 masking decision and its 17 rows into the slice that the change does not own. The move itself is made by the signing run, which has no book page (hp.signing-run-has-no-book-page). The other rows in section 7 keep their ids on that action, the closest page.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field.k.status-filter-replaces-open-test | other | feat.intake-list.scope.status-filter | none | new-for-all | in Open, Unassigned and Assigned to Me a picked status replaces the view's open-status test, so a request this action or the signing run moved to done is found there under Signed; o.01 asks whether every picked status does this (Cancelled too) or only Signed; the view's other tests (nobody assigned, assigned to me) and the draft exclusion stay, and the counts follow (hp.picked-status-replaces-which-test, hp.drafts-leak-when-the-open-test-goes, hp.counts-follow-the-replaced-test). Decided: dec.2026-11-15.every-picked-status-replaces-the-open-test. | q.intake-list-picked-status-replaces-the-open-test | two-way | fe:data/intakeRecords.ts "filter: { operator: 'IN', value: OPEN_STATUSES }" |
| legal-activity.legal-intake-update-field.k.page-menu-mark-completed | other | screen.request-page.more-mark-completed | none | unknown | the request page's ⋯ menu still starts this action's move to done by hand as Mark as Completed; the 2026-11-14 ruling does not name it, LB-838 leaves it out of this build, and the person asked that the PM be asked whether it stays or goes (o.02, hp.by-hand-closes-left) | q.request-page-more-mark-completed-stays | two-way | fe:clavia/intake/RequestPage.tsx "label: 'Mark as Completed', icon: 'use' as const, run" |
| legal-activity.legal-intake-update-field.k.signed-before-the-move | other | legal-request.x.everything-signed-and-nobody-moved-it | none | unknown | requests whose last document was signed before the move went live got no last-signature event, so they stay at Out for signature in the Open view, and this change takes away the row item and banner that closed them; moving each once through this action would put it in the final status nobody can move off (hp.fully-signed-before-the-deploy) | q.legal-request-requests-signed-before-the-move | one-way | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "S-30: everything signed does not close the request" |
| legal-activity.legal-intake-update-field.k.same-time-as-last-signature | other | legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it | none | block | a person's move that read the status before the signing run moved it to done is refused by this action's re-read (legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it), and done refuses every move after it; the re-read narrows the window without closing it, so a Cancelled whose re-read comes just before the signing run's write can still land after it, and that remaining race and a signing run that lands after a person's Cancelled is the signing run's own case and goes to its page (hp.last-signature-crosses-a-person-move) | none | two-way | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "Done is the end: it cannot be moved" |

## 8. Questions
```question
id: q.intake-list-picked-status-replaces-the-open-test
blocks: [legal-activity.legal-intake-update-field.k.status-filter-replaces-open-test]
ask: In the Open, Unassigned and Assigned to Me views, a status picked in the Status filter replaces the view's own open-status test, so a request that moved itself to Signed is found there under Signed. The PM's words name Signed only. Does every picked status replace the open-status test, Cancelled included, or only Signed? Either way the view's other tests (nobody assigned, assigned to me) stay, drafts are never listed, and each count follows the same test as the rows.
options: [every picked status replaces the open-status test, Cancelled included, as the change note says (recommended); only Signed replaces it, and Cancelled picked in these three views still lists nothing]
recommended: every picked status replaces the open-status test, Cancelled included, as the change note says
default_if_no_answer: every picked status replaces the open-status test, Cancelled included, as the change note says
door: two-way
who: [product]
status: answered
answer: every picked status replaces the open-status test, Cancelled included (dec.2026-11-15.every-picked-status-replaces-the-open-test)
```

```question
id: q.request-page-more-mark-completed-stays
blocks: [legal-activity.legal-intake-update-field.k.page-menu-mark-completed]
ask: The 2026-11-14 ruling takes Mark as Completed off the list row and takes the ready banner away, because a fully signed request now moves itself to Signed. The request page's ⋯ menu still offers Mark as Completed first while a request is open (screen.request-page.more-mark-completed), and the ruling does not name it. Does it stay as a by-hand close, or go like the row's item? Who may press it does not change.
options: [it stays as a by-hand close, the status control's own move to Signed with the same guards (recommended); it goes like the list row's item, and the status menu's Signed is the only by-hand close left]
recommended: it stays as a by-hand close, the status control's own move to Signed with the same guards
default_if_no_answer: it stays as a by-hand close, the status control's own move to Signed with the same guards
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: it goes, like the list row's item (Harshal Kotti, 2026-11-16, reading the PM's "there is no mark as completed")
```

```question
id: q.legal-request-requests-signed-before-the-move
blocks: [legal-activity.legal-intake-update-field.k.signed-before-the-move]
ask: The signing run moves a request to Signed only when a signature lands. Requests whose last document was signed before the move went live read Out for signature with everything signed, get no such event, and stay in the Open view. With the row's Mark as Completed and the ready banner gone, legal closes each from the status menu or the request page. Should each be moved to Signed once, by a one-time run, or left for legal to close by hand? Signed is final: nothing moves a request off it. A one-time run would not cover a request stuck the same way later, when its last unsigned document is deleted without a signing event; legal closes those by hand until slice.legal-document-signing-run-page takes it.
options: [leave them where they are, and legal closes each by hand from the status menu (recommended); move each one to Signed once, with a Clavia line on its thread saying everything was signed]
recommended: leave them where they are, and legal closes each by hand from the status menu
default_if_no_answer: leave them where they are, and legal closes each by hand from the status menu
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: nothing to move: the app is in development and no request on it is real (Harshal Kotti, 2026-11-16)
```
