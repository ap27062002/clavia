---
id: chg.2026-11-15.signed-moves-itself
kind: change
title: A fully signed request moves itself to Signed, the Signed filter finds it from every view, and the by-hand prompts go
slice: slice.legal-request-signed-moves-itself
status: open
skill_version: git:3c1df3f5 files:a85c1012
---

# A fully signed request moves itself to Signed, the Signed filter finds it from every view, and the by-hand prompts go

## 1. Why
The PM ruled on 2026-11-14 that a fully signed request moves itself to Signed and leaves the dashboard's
default view, still found under the Signed filter (LB-838). The code still has the by-hand close of S-30.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.a-fully-signed-request-moves-itself | changed | part-4-requests/legal-request/00-about.md | target text kept; the code must follow it; why: rule-differs:legal-request.r.a-fully-signed-request-moves-itself, d.01, h.01 |
| feat.intake-list.scope.status-filter | changed | part-4-requests/feature-intake-list.md | says a picked status replaces the view's open-status test, so Signed is found from Open, Unassigned and Assigned to Me, the view's other tests stay, and the counts follow (o.01 for Cancelled); why: rule-differs:feat.intake-list.scope.status-filter, d.02; decided: dec.2026-11-15.every-picked-status-replaces-the-open-test: every picked status replaces the open-status test, Cancelled included |
| feat.intake-list.scope.row-actions | changed | part-4-requests/feature-intake-list.md | target text kept; its source moves to the Open item, since the Mark as Completed item it quoted goes; why: stale-code:feat.intake-list.scope.row-actions, d.03 |
| legal-request.r.legal-closes-a-signed-request-by-hand | changed | part-4-requests/legal-request/00-about.md | stays removed; its overruled note says the banner it asked for comes off; why: stale-code:legal-request.r.legal-closes-a-signed-request-by-hand, d.04 |
| screen.intake-list.row-mark-completed | changed | screens/part-4-requests.md | written as gone from the row menu, as the feature row already says; why: d.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.signed-moves-itself
why: a fully signed request moves itself to Signed and waits under the Signed filter; the by-hand prompts go
decisions: [dec.2026-11-15.every-picked-status-replaces-the-open-test]
added: []
changed: [legal-request.r.a-fully-signed-request-moves-itself, feat.intake-list.scope.status-filter, feat.intake-list.scope.row-actions, legal-request.r.legal-closes-a-signed-request-by-hand, screen.intake-list.row-mark-completed]
removed: []
```

### part-4-requests/legal-request/00-about.md, 14. Open questions

#### legal-request.r.a-fully-signed-request-moves-itself · When every document is signed, the request moves itself to Signed and leaves the dashboard
**When** the last document on a request that needs signing is signed, **the system shall** move the request to Signed itself, with nobody pressing anything, and **shall** take it off the dashboard's default view and leave it in the list under the Signed filter, where legal finds it and finishes whatever is still open on it — so what is listed by default is the work in hand, and nothing is lost by moving. Which documents are out, and the Negotiation it waits at until they all are, do not change (legal-request.r.the-status-moves-when-all-documents-are-out): a request with some signed and some still out stays Out for signature until the last one lands.

```rule
id: legal-request.r.a-fully-signed-request-moves-itself
ears: event
uses: [legal-request.f.status, legal-request.f.signed-count]
cases: []
states: [legal-request.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-a-signed-request-moves-itself]
examples: [legal-request.x.the-last-signature-closes-it]
proofs: []
sources:
  - pm:request-2026-11-14-signed-moves-itself.md "once all the documents inside the request is signed move the status to signed automtically and hid ethe intake from dashboard"
  - pm:answers.md "once every document on a request is signed the request moves itself to Signed, with nobody pressing anything, and a signed request is hidden from the dashboard"
```

#### legal-request.r.legal-closes-a-signed-request-by-hand · Nothing moves a request to Done on its own: when everything is signed, the assignee is prompted and closes it by hand
**When** every document that needs signing on a request is signed, **the system shall** prompt the assignee that it is ready to be marked completed, and **shall not** move the status to Done itself: legal closes it by hand, because Done is final — legal-activity.legal-intake-update-field.r.done-is-the-end refuses every move off it and Reopen is gone — so the one move nobody can take back is a move only a person makes.

```rule
id: legal-request.r.legal-closes-a-signed-request-by-hand
ears: event
uses: [legal-request.f.status, legal-request.f.signed-count]
cases: []
states: [legal-request.s.done]
status: removed
decision: none
questions: []
examples: [legal-request.x.everything-signed-and-nobody-moved-it]
proofs: []
sources:
  - pm:answers.md "legal closes it by hand"
  - pm:answers.md "the backend's auto-move to Done is switched off"
```

**Overruled on 2026-11-14.** The PM ruled the other way with the status menu in front of her and no Mark as completed on it: a fully signed request moves itself. This is kept as the record of the press that was to have closed it, and what holds now is legal-request.r.a-fully-signed-request-moves-itself. Its banner on the request page, and the list row's Mark as Completed, came off with LB-838.

### part-4-requests/feature-intake-list.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.intake-list.scope.status-filter | in | a Status filter, first in the bar, offering the same seven the status menu does — New, Drafting, Negotiation, Waiting, Out for signature, Signed and Cancelled — each with its own glyph and a count beside it, built from the one list the menu reads so the two cannot drift. A status picked replaces the view's own open-status test, so Signed is found from Open, Unassigned and Assigned to Me as well as from Following and All; the view's other tests (nobody assigned, assigned to me) stay, and each count follows the same test. Cancelled follows the same way: picked in one of those three views, it lists the cancelled requests the view's other tests let through, as Signed does. The PM's own words name four of them, which is what the filter offered while the screens showed four words over the store's seven; decided: dec.2026-11-15.every-picked-status-replaces-the-open-test: every picked status replaces the open-status test, Cancelled included | the PM's list names it, and the reference draws it first; it was out only because the code had not built it. A signed request leaves the default view and the Status filter still finds it there (q.legal-request-where-a-signed-request-can-still-be-found) | pm:request-2026-10-28.md "Status: New, In progress, Waiting, Completed." · pm:answers.md "a signed request leaves the default view of the dashboard but stays in the list under the Signed filter" · fe:clavia/intake/IntakeListScreen.tsx "{ key: 'statuses', label: 'Status' }" · fe:clavia/intake/IntakeListScreen.tsx "const STATUS_CHOICES = REQUEST_STATUSES.map(" |
| feat.intake-list.scope.row-actions | in | from a row: open it. **Marking it completed went on 2026-11-14**, when the PM ruled that a fully signed request moves itself to Signed (legal-request.r.a-fully-signed-request-moves-itself); the row offered it because the book had legal closing by hand | the two things a lawyer does without reading the whole request | fe:clavia/intake/IntakeListScreen.tsx "label: 'Open', icon: 'files'" |

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.intake-list.row-mark-completed | Mark as Completed | **gone from the row menu, and gone on purpose.** The PM ruled on 2026-11-14 that a fully signed request moves itself to Signed (legal-request.r.a-fully-signed-request-moves-itself), and feat.intake-list.scope.row-actions took the item off the row. The row stays as the record of an item that was; the request page's own ⋯ menu is not changed by this (screen.request-page.more-mark-completed) | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | pm:answers.md "once every document on a request is signed the request moves itself to Signed, with nobody pressing anything, and a signed request is hidden from the dashboard" |
