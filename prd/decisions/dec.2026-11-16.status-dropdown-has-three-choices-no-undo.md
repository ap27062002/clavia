---
id: dec.2026-11-16.status-dropdown-has-three-choices-no-undo
kind: decision
title: The Status dropdown offers Active, Expired and Terminated, with no inline Undo
status: agreed
---

# The Status dropdown offers Active, Expired and Terminated, with no inline Undo

## 1. Question
Document details -> Status field. The dropdown offered only the worked-out status (Active or Expired) and Terminated. Hitansh Chandra filed LB-871: Expired could not be chosen by hand, and an inline Undo appeared after a change though the dropdown itself can always be reopened to change Status again. Should the dropdown offer all three statuses by hand, and should an inline Undo stay next to the field?

## 2. Choice

```decision
id: dec.2026-11-16.status-dropdown-has-three-choices-no-undo
question: Should the dropdown offer all three statuses by hand, and should an inline Undo stay next to the field?
options: [all three statuses (Active, Expired, Terminated) selectable by hand, and no inline Undo, since reopening the dropdown does the same job; keep two choices (worked-out value, Terminated) and add Undo, matching the design the ticket found in code]
chosen: all three statuses (Active, Expired, Terminated) selectable by hand, and no inline Undo, since reopening the dropdown does the same job
reason: Hitansh Chandra filed Atlas LB-871 on 15 Nov 2026 with this as the expected behaviour: pm:request-2026-11-16-repository-qa.md "the dropdown has all three statuses (Active, Expired, Terminated), and any of them can be set by hand. No Undo link next to the status."
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-15
answers: []
changes: [legal-repository-document.set-terminated.r.the-dropdown-has-three-choices, legal-repository-document.set-terminated.t.set-to-terminated]
may_change_if: n/a: not expected to change
```

## 3. Why
Document details -> Status field. The dropdown offered only the worked-out status (Active or Expired) and Terminated. Hitansh Chandra filed LB-871: Expired could not be chosen by hand, and an inline Undo appeared after a change though the dropdown itself can always be reopened to change Status again.
