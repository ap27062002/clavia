---
id: chg.2026-11-15.row-mark-completed-gone
kind: change
title: The list row's Mark as Completed is written as gone, and the Status filter's words follow the seven statuses
status: done
---

# The list row's Mark as Completed is written as gone, and the Status filter's words follow the seven statuses

## 1. Why
The PM ruled on 2026-11-14 that a fully signed request moves itself to Signed
(legal-request.r.a-fully-signed-request-moves-itself), and feat.intake-list.scope.row-actions already
says marking a request completed from the row went that day. Four rows still wrote the row's
Mark as Completed as a live control that starts Update Field: Update Field's `started_from`, its
screen text row, the screens row and the feature's step row. This was found by the proofs step of
slice.legal-request-signed-moves-itself (LB-838): write-proofs P29 asked a row to press a control
the slice takes away. The same miss left the Status filter's screens row naming the old five words
while the feature row names the seven statuses of the status menu. The row is written the way
screen.intake-list.row-reopen was when LB-100 took Reopen off the menu: the screens row stays as the
record, keeps its action id, and the action no longer lists it as a start. The request page's own
Mark as Completed (screen.request-page.more-mark-completed) is not changed; whether it stays is
q.request-page-more-mark-completed-stays, answered 2026-11-16: it goes too.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.legal-intake-update-field | changed | part-4-requests/legal-activity/legal-intake-update-field.md | `started_from` no longer names screen.intake-list.row-mark-completed |
| legal-activity.legal-intake-update-field.t.row-mark-completed | changed | part-4-requests/legal-activity/legal-intake-update-field.md | nothing: the item is off the row menu since 2026-11-14, so there is no text to match |
| screen.intake-list.row-mark-completed | changed | screens/part-4-requests.md | gone from the row menu, and gone on purpose; kept as the record |
| feat.intake-list.step.complete | changed | part-4-requests/feature-intake-list.md | marking one completed from the row went on 2026-11-14; nothing is called |
| screen.intake-list.filter-status | changed | screens/part-4-requests.md | the menu offers the seven statuses of the status menu, not the old five words |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.row-mark-completed-gone
why: the row's Mark as Completed went on 2026-11-14 (LB-838); four rows still wrote it as live, and the Status filter's screens row still named five old words
decisions: []
added: []
changed: [legal-activity.legal-intake-update-field, legal-activity.legal-intake-update-field.t.row-mark-completed, screen.intake-list.row-mark-completed, feat.intake-list.step.complete, screen.intake-list.filter-status]
removed: []
```

### part-4-requests/legal-activity/legal-intake-update-field.md, front matter
`started_from` drops screen.intake-list.row-mark-completed; every other start stays.

### part-4-requests/legal-activity/legal-intake-update-field.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field.t.row-mark-completed | screen.intake-list.row-mark-completed | Mark as Completed | nothing: the item is off the row menu since 2026-11-14 (LB-838), when the PM ruled that a fully signed request moves itself to Signed (legal-request.r.a-fully-signed-request-moves-itself), so there is no text to match and no move to make from the row. The request page's own Mark as Completed (screen.request-page.more-mark-completed) is not changed by this | legal-request.r.a-fully-signed-request-moves-itself | yes |

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.intake-list.row-mark-completed | Mark as Completed | **gone from the row menu, and gone on purpose.** The PM ruled on 2026-11-14 that a fully signed request moves itself to Signed (legal-request.r.a-fully-signed-request-moves-itself), and feat.intake-list.scope.row-actions took the item off the row (LB-838). There is nothing to press from the row; the action id stays in this row because the row is now the record of an item that was. The request page's own ⋯ menu is not changed by this (screen.request-page.more-mark-completed) | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | pm:answers.md "once every document on a request is signed the request moves itself to Signed, with nobody pressing anything, and a signed request is hidden from the dashboard" |
| screen.intake-list.filter-status | Status, or Status: Signed once ticked | the filter bar above the table, first | no action: opens the Status filter menu: New, Drafting, Negotiation, Waiting, Out for signature, Signed and Cancelled, the same seven the status menu offers, each with its status mark and its count | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md "Status: New, In progress, Waiting, Completed." · fe:clavia/intake/IntakeListScreen.tsx "{ key: 'statuses', label: 'Status' }" · fe:clavia/intake/IntakeListScreen.tsx "const STATUS_CHOICES = REQUEST_STATUSES.map(" |

### part-4-requests/feature-intake-list.md, 3. How a user does it

| id | step | screen control | action |
|---|---|---|---|
| feat.intake-list.step.complete | marking one completed from the row went on 2026-11-14: a fully signed request moves itself to Signed (legal-request.r.a-fully-signed-request-moves-itself), so the row offers only Open | screen.intake-list.row-mark-completed | n/a: gone: the row's Mark as Completed came off with LB-838, and nothing is called |
