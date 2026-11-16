---
slice: slice.legal-request-signed-moves-itself
round: 2
status: done
checked: [legal-activity.legal-intake-update-field.k.signed-before-the-move, legal-activity.legal-intake-update-field.k.status-filter-replaces-open-test, legal-activity.legal-intake-update-field.k.same-time-as-last-signature]
skill_version: git:3c1df3f5 files:a85c1012
---

# Case review: slice.legal-request-signed-moves-itself, round 2

Rows checked: 3. One-way rows checked: 1 of 1. No row is named by a `no one is part way through` line. Round 1's
sample is kept, not numbered again: of its four `checked:` rows, `cases.md` still has
k.signed-before-the-move and k.status-filter-replaces-open-test; the two history rows
(`~legal-activity.history.thread`, `~legal-request.history.activity`) are gone with the action. Added: the row the
decider changed, k.same-time-as-last-signature.

## Taking legal-activity.legal-intake-update-field out of section 2

Right, per the skill's "Which actions a change touches" table. The ids in chg.md are two rules on the legal-request
thing page, two feature rows and one screen control. A thing rule touches "every action page that points at it", and
no action page names legal-request.r.a-fully-signed-request-moves-itself or legal-request.r.legal-closes-a-signed-request-by-hand
(only the thing page and feature-intake-list.md do). Feature rows and controls are not in the table. No field, link,
kind, part-way state or history rule is named. The run itself does not change: its re-read, its done guard and its
history line read the same in v12, and the six removed rows were all unchanged copies of the book. The action that
does make the move, the signing run, has no book page and is sent out of slice by hp.signing-run-has-no-book-page,
which holds. One wording point stays (r2.02): the action page itself is still edited in write-back.

## Row by row
- `k.signed-before-the-move` (one-way, unknown): holds. The saved signing run still keeps the by-hand branch
  (be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "S-30: everything signed does not close the request"),
  and Update Field still lets a person close a fully signed request by hand
  (be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "unsigned documents; pass force=true to mark it"),
  so the recommended option works. A one-time move into a status nothing moves off is a data move: one-way is right.
  The question now says a later delete leaves the same stuck state (r1.02 fixed).
- `k.status-filter-replaces-open-test` (two-way, new-for-all): holds. requestWhere pushes the open leaf only in the
  three views and pushes the not-draft leaf only in the others
  (fe:data/intakeRecords.ts "if (filters.view === 'open' || filters.view === 'unassigned' || filters.view === 'mine') {"),
  so the draft exclusion must stay its own test, which the reason says. The question is answered by
  book:decisions/dec.2026-11-15.every-picked-status-replaces-the-open-test.md "every picked status replaces the open-status test, Cancelled included".
  A list read, no stored shape, no send, nothing shown that All does not already list: two-way holds.
- `k.same-time-as-last-signature` (two-way, block): holds for the action. The status move does send the status the
  screen read (fe:clavia/intake/common.tsx "expected: r.legal_status,"), so the re-read guard fires on the status
  menu and Mark as Completed paths, and a read that already sees done is refused
  (be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "Done is the end: it cannot be moved").
  The reason now says the window is narrowed, not closed (r1.01 fixed). The hand-off of the leftover window is not
  written where the next slice will find it (r2.01).

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-activity.legal-intake-update-field.k.same-time-as-last-signature | unclear | outside sample. The reason says the automatic move stands, but the slice's own hard part says the re-read does not close the race: slice:hard-parts.md "Update Field's stale-write guard narrows the window without closing it" against an old reason that said the automatic move stands. Re-read in round 2: the reason now says slice:cases.md "the re-read narrows the window without closing it" and names hp.last-signature-crosses-a-person-move | no | fixed |
| r1.02 | legal-activity.legal-intake-update-field.k.signed-before-the-move | unclear | The question treated the stuck requests as only those signed before the move went live, but the same stuck state keeps arising after it: slice:hard-parts.md "Legal Document Change hard-deletes a document without calling the signing run". Re-read in round 2: the question now says slice:cases.md "A one-time run would not cover a request stuck the same way later" | no | fixed |
| r2.01 | legal-activity.legal-intake-update-field.k.same-time-as-last-signature | unclear | The reason sends the leftover race to the signing run's page: slice:cases.md "is the signing run's own case and goes to its page". But hp.last-signature-crosses-a-person-move becomes only this row, with no out of slice entry, and says slice:hard-parts.md "The grid has no row for this race on the touched action"; slice.legal-document-signing-run-page is named nowhere outside this slice. A Cancel whose re-read lands before the signing run's write and whose write lands after it turns a fully signed done request into Cancelled, and nothing carries that to the next slice. Fix: add `out of slice: slice.legal-document-signing-run-page` to that hard part's becomes cell, naming the leftover window (and the signing run writing done over a Cancelled request) | no | fixed |
| r2.02 | legal-activity.legal-intake-update-field | unclear | Section 1 says slice:cases.md "No action page is touched", but the write-back edits that action page: slice:hard-parts.md "The write-back must mark both as gone with the row", one of the two being legal-activity.legal-intake-update-field.t.row-mark-completed, and the page's front matter lists the removed control: book:part-4-requests/legal-activity/legal-intake-update-field.md "started_from: [screen.intake-list.status-option, screen.intake-list.row-mark-completed". Taking the action out of section 2 still stands, since a trigger row and started_from are not rows the table counts. Fix: say in section 1 that the action's started_from entry and its t.row-mark-completed trigger row change in write-back and no row the table counts does; or list them, with feat.intake-list.step.complete, in chg.md so the write-back does not rest on a hard part | no | fixed |
