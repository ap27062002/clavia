---
id: dec.2026-11-15.every-picked-status-replaces-the-open-test
kind: decision
title: In Open, Unassigned and Assigned to Me, every status picked in the Status filter replaces the view's open-status test, Cancelled included
status: agreed
skill_version: git:3c1df3f5 files:a85c1012
---

# In Open, Unassigned and Assigned to Me, every status picked in the Status filter replaces the view's open-status test, Cancelled included

## 1. Question
In the Open, Unassigned and Assigned to Me views, a status picked in the Status filter replaces the view's own open-status test, so a request that moved itself to Signed is found there under Signed. The PM's words name Signed only. Does every picked status replace the open-status test, Cancelled included, or only Signed? Either way the view's other tests (nobody assigned, assigned to me) stay, drafts are never listed, and each count follows the same test as the rows.

## 2. Choice

```decision
id: dec.2026-11-15.every-picked-status-replaces-the-open-test
slice: slice.legal-request-signed-moves-itself
question: In Open, Unassigned and Assigned to Me, does every status picked in the Status filter replace the view's open-status test, Cancelled included, or only Signed?
options: [every picked status replaces the open-status test, Cancelled included; only Signed replaces it, and Cancelled picked in these three views still lists nothing]
chosen: every picked status replaces the open-status test, Cancelled included
reason: the Status filter is one control offering seven statuses; a status it offers that always lists nothing in three of the five views is the same fault LB-838 reports for Signed, and one plain test (a picked status replaces the open-status test) is easier to read, build and prove than a test with an exception for one status
door: two-way
decided_by: make-decisions agent
date: 2026-11-15
answers: [q.intake-list-picked-status-replaces-the-open-test]
cases: [legal-activity.legal-intake-update-field.k.status-filter-replaces-open-test, hp.picked-status-replaces-which-test]
changes: [feat.intake-list.scope.status-filter]
row_answer: new-for-all
reference: pm:answers.md "a signed request leaves the default view of the dashboard but stays in the list under the Signed filter"
reference_option: only Signed replaces it, and Cancelled picked in these three views still lists nothing
differs_from_reference: the PM's words name Signed only, so the narrowest reading of them is the Signed-only option, and the pick meets that floor in full (Signed is found from every view). It goes further for Cancelled because the PM never said a Cancelled request must stay unfindable from the default view, the filter she asked for offers Cancelled with a count beside it (feat.intake-list.scope.status-filter), and an option that offers a count of 0 in three views while All lists the same requests reads as a broken filter. The same requests are already listed to the same people under All, so nothing new is shown to anyone
door_tests:
- stored data: no, the change is the where of a list read in the browser; no field, row or saved filter is changed, and old code can be put back with no loss
- people part way: no, a list filter has nobody part way through it; a person who has Cancelled ticked sees rows on the next read instead of none
- deletes data: no, nothing is removed; the view lists more rows, it hides none it listed before
- sends to real people: no, a list read sends no bell, email or call to another system
- money: no, nothing is charged
- law or privacy: no, every request the three views can now list under Cancelled is already listed to the same lawyers and legal admins under All, so no one sees a request they could not see before; drafts stay out by their own test
- permissions: no, the same people open the same list, and the view's tests of nobody assigned and assigned to me stay; no control, right or limit changes
may_change_if: the PM says a Cancelled request must only be found from All, or legal reports that Open listing Cancelled requests under the Cancelled filter confuses them
```

## 3. Why

### 1. Restate the case
Ana, a lawyer, is on the Open view. RQ-1 moved itself to Signed and RQ-2 was cancelled last week. She ticks Signed in the Status filter: RQ-1 must be listed (the PM's ruling, legal-activity.legal-intake-update-field.k.status-filter-replaces-open-test). She then ticks Cancelled instead. Under one option RQ-2 is listed; under the other the list is empty and the Cancelled count reads 0, while All lists RQ-2. Hard part hp.picked-status-replaces-which-test: the book never wrote what the three views test, and the PM named only Signed.

### 2. Who is hurt, and how many
Every lawyer and legal admin who uses the Status filter from Open, Unassigned or Assigned to Me: the list opens on Open, so that is every list user. Cancelled requests: unknown: count on the tenant. No requester is touched; requesters do not see this list.

### 3. What the reference product does
The PM team is the reference. pm:answers.md "a signed request leaves the default view of the dashboard but stays in the list under the Signed filter", and her reason pm:answers.md "keep the request under signed filter so that legal can do their incomplete work there". Both name Signed only. Her words on the filter itself, pm:request-2026-10-28.md "Status: New, In progress, Waiting, Completed.", say nothing about Cancelled either. She is silent on Cancelled; the Signed-only option is the narrowest reading of her words, and both options meet her Signed rule.

### 4. What our code does today
fe:data/intakeRecords.ts "filter: { operator: 'IN', value: OPEN_STATUSES }" is pushed for open, unassigned and mine, and a picked status is ANDed on top, so Signed and Cancelled both list nothing in those three views (today.md t.04). The counts read the same where (today.md t.05). Drafts are kept out there only by the open test; the other views push fe:data/intakeRecords.ts "filter: { operator: 'NOT_EQUAL', value: 'draft' }".

### 5. Options
1. Every picked status replaces the open-status test, Cancelled included. Ticking Cancelled in Open lists the cancelled requests there; the view's other tests stay.
2. Only Signed replaces it. Ticking Cancelled in these three views still lists nothing; legal goes to All to find a cancelled request. This is the narrowest reading of the PM's words.

### 6. Cost to people part way through
Nobody is part way through a list filter. A person with Cancelled ticked in Open (from a saved address) sees cancelled rows on the next read under option 1, and an empty list under option 2, as today.

### 7. Data shape and undo
Nothing is stored under either option: the change is the where the list sends and the counts send. Going back to option 2 is a code change with no loss. Two-way door.

### 8. Law and privacy
n/a: the list reads the same requests the same lawyers and legal admins already see under All; nothing is copied, kept longer or sent anywhere, and drafts stay out by their own test.

### 9. Pick and why
Option 1. One test for the whole filter matches the control the PM asked for (seven statuses, each with a count), and a Cancelled option that counts 0 in three views is the same fault LB-838 reports. It goes beyond the PM's Signed-only words without going against them, so `differs_from_reference` says why and the person sees it.
Pre-mortem: it is 3 months later and it failed because the swap dropped the draft exclusion with the open test, and status=draft typed in the address listed other people's drafts in Open. Guard: the draft test stays as its own leaf in every view (hp.drafts-leak-when-the-open-test-goes has its own proof). A second way it fails: a lawyer reads "Open 3" in the picker while the rows are cancelled requests. Guard: the picker count follows the same test as the rows (hp.counts-follow-the-replaced-test), so the number at least matches what is listed.

### 10. Proof that it works
Given RQ-1 is Signed and unassigned, RQ-2 is Cancelled and unassigned, RQ-3 is New and unassigned, and RQ-4 is an unsubmitted draft, and nothing else is in the list
When a legal admin opens the Unassigned view and ticks Cancelled in the Status filter, then ticks Signed instead
Then with Cancelled ticked the list shows RQ-2 only and the Cancelled count reads 1; with Signed ticked it shows RQ-1 only and the Signed count reads 1; RQ-3 is listed only with nothing ticked, and RQ-4 is never listed or counted
