---
nebula: 3
slug: "legal-repository-hand-set-status"
name: "Legal Repository: a document's Status set by hand to Active or Expired (LB-871)"
summary: "An owner or Legal Admin can pick Active or Expired for a Repository document. The pick wins over the worked-out status, an End date or Renewal edit warns and then drops it, a hand-set Expired starts no 7-year clock, and a hand-set Active in force is never erased. Live on QA (Update v25, Get v20, List v28, Timer v17, Delete v18, object v10); not yet on UAT."
entities: [{"kind":"object","name":"legal_repository_document"},{"kind":"automation","name":"Legal Repository | Update"},{"kind":"automation","name":"Legal Repository | Get"},{"kind":"automation","name":"Legal Repository | List"},{"kind":"automation","name":"Legal Repository | Timer"},{"kind":"automation","name":"Legal Repository | Delete"},{"kind":"automation","name":"Legal Repository | Check"}]
planIds: []
updatedAt: "2026-11-17T17:30:00.000Z"
---
## Book
Book branch `book/lb-871-hand-set-status`:
- `legal-repository-document.f.status-by-hand`
- `legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage`
- `legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it`
- `legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it`
- `legal-repository-document.set-terminated.r.a-hand-set-active-on-an-auto-renewing-document`
- `legal-repository-document.set-terminated.r.terminated-ends-it-that-day`
- `legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status`
- `legal-repository-document.r.other-field-edits-and-a-hand-set-status`
- `legal-repository-document.r.a-hand-set-expired-starts-no-clock`
- `legal-repository-document.r.a-hand-set-active-and-the-seven-years`
- `legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date`
- `legal-repository-document.r.status-is-worked-out-when-read`
- `legal-repository-document.c.past-seven-years`

PM answers on Atlas LB-871 (Hitansh Chandra, 2026-11-17): "manual update always wins (can be done only
by legal admin / owner of the file)"; "Becomes Expired on the date after End Date, if again set to active
manually, it stays Active"; "On doing any change - show warning … drop the hand picked status after
warning"; a hand-picked Expired does not start the 7-year clock ("No"); a hand-set Active stops it ("Yes,
keep it"); a hand-set Active then terminated counts "From end date"; a pick equal to the dates is
"Active, and nothing extra is stored".

## Where it runs
| Entity | Id | QA version (deploy) | UAT |
|---|---|---|---|
| Object `legal_repository_document` | `legal_repository_document` | 16 | not done |
| Legal Repository \| Update | `6af6f0d8f3a78544d06d12fe` | 34 (#27) | not done |
| Legal Repository \| Get | `6af6f0d72b51f02afcc908f1` | 30 (#25) | not done |
| Legal Repository \| List | `6af6f0d52b51f02afcc9084b` | 39 (#32) | not done |
| Legal Repository \| Timer | `6af6f0ec2b51f02afcc911ad` | 27 (#23 runs v26, same code) | not done |
| Legal Repository \| Delete | `6af6f0ddf3a78544d06d13b3` | 28 (#24) | not done |
| Legal Repository \| Check | `6af6f0ea2b51f02afcc91098` | 38, unchanged (old helper) | not done |

All QA automations are `standard: true`; the flag was cleared only for each save and put back. All are
linked to the Legal Brain solution on QA. QA's exports, read after the deploys, are in `backend/docs/automations/exports/` as `<id>_<version>.QA.json`
(and `legal_repository_document_16.QA.json`); `backend/entities/` stays UAT's copy, which has none of this yet.

A UAT→QA import (user -1, 17 Nov 12:00–12:25 UTC) put back the old code on these automations and
dropped the 3 fields. Everything was re-applied on QA the same day; the versions above are the ones
real runs carry, checked from the code in each run. A later import can revert them again: diff QA
against these exports after any user -1 activity. Browser test on QA:
`prd-work/slices/slice.lb-871-repository-status-dropdown/qa-2026-11-17/` on PR #700.

## Stored fields (object, additive)
- `statusSet`: `active` | `expired`; absent = none. The hand-picked status.
- `statusSetOn`: `YYYY-MM-DD`, the person's `today` when it was set.
- `statusSetBy`: the user id who set it.

## The shared helper (every changed copy)
- `workedOutOf(d, today)`: the old rule, from the dates alone.
- `statusOf(d, today)`: Terminated wins; then `statusSet == 'expired'` → expired; `statusSet == 'active'` →
  active, except that an Active set on or before the End date reads expired once `isExpired` holds; else
  `workedOutOf`. `isExpired` reads dates only and never `statusSet`.
- `endDayOf(d, today)`: `null` while a hand-set Active is in force (the same test `statusOf` uses), so no
  7-year clock runs; otherwise the dates as before. A hand-set Expired adds nothing.
- `view`: adds `statusSet`, `statusSetOn` and `statusWorkedOut`.

## Legal Repository | Update
- New op `status`, `value` `active` | `expired` | `''` (`''` drops the hand-pick). Owner or Legal Admin only
  (refusal unchanged). Picking Active or Expired ends a termination; on a terminated document a pick equal to
  what the dates give stores nothing.
- `terminated` op: terminating clears the hand-pick. `terminatedWhileInForce` still reads the dates only, so a
  document past its End date that was set Active and then terminated counts from End date + 1.
- `endDate` / `renewal` ops on a document with a hand-pick: the first call saves nothing and answers
  `needsConfirm:true, confirmFor:['status']` with the status warning; resent with `confirmStatus:true` it saves
  and drops the hand-pick. With the erase warning as well: `confirmFor:['status','erase']`, both sentences,
  saved only with `confirmStatus` and `confirm`. The erase warning alone now carries `confirmFor:['erase']`.
- New start input `confirmStatus`; new result key `confirmFor`.
- Step `n_cas` ("Did someone else save first?"): input `matched` declared boolean so the save check passes;
  it is read with `isOn()`, so behaviour is unchanged.

## Timer and Delete (validation fixes, no behaviour change)
- Timer: document fetch also reads `statusSet` and `statusSetOn`; a STOP added at the dangling end; input `ok`
  declared boolean; `setValue: ""` on UNSET entries; an empty optional filter removed (count 51 = 51).
- Delete: `setValue: ""` on 16 UNSET entries; the scheduled erase uses `schedule_method.setup_config` with the
  same start time (timezone UTC), target and parameters.
- Proof: test copies on `qa-lb871-…` documents only; the real Timer and Delete were never run.

## Open
- **Check** still has the old helper: QA's save check refuses its two AI-call steps
  (`callables_call_automation` `parameters.message.source` required) in every form that keeps one message with
  all pages. New imports never carry `statusSet`, so nothing changes today.
- **Download and Import** still show the worked-out status (display only).
- **Message:** Update answers "Status set to <Label> by <name>."; the book's answered question drops the name.
  The app shows its own "Status set to <Label>.".
- **`confirmStatus` and the app's dataSource:** `LEGAL_REPOSITORY_UPDATE` (`e_6af78154bba6107ebbf1bd8c`) does
  not list `confirmStatus` as overridable. If the app cannot send it, add it to the dataSource at the source
  tenant or let `confirm:true` also confirm the status warning.
- **UAT** has none of this; a UAT→QA changeset that includes these automations would revert QA.
