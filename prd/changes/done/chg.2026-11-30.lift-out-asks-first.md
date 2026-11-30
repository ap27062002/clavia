---
id: chg.2026-11-30.lift-out-asks-first
kind: change
title: Lift out asks first, with Cancel changing nothing (LB-1034, F-2026-11-26-763667)
status: done
---

# Lift out asks first, with Cancel changing nothing

## 1. Why
legal-request.lift-out-joined-ask.k.confirm-first said "n/a: it deletes nothing", so the book asked for no confirm before Lift out. The request page built for LB-1034 (#838, turned on by #878) asks "Lift this ask out into its own request?" first, because a lift-out cannot be undone and writes to the asker's channel thread. The review of PR #878 filed it as book-error F-2026-11-26-763667, and Vinay Khatri asked the PM on Atlas LB-1034 on 2026-11-26. Apoorva Ankit answered "1" (keep the confirm) on 2026-11-30. Book error: the book was wrong; the step that should have caught it is write-prd's action-page-writer, which read confirm-first as "deletes, archives or merges" only and did not weigh an action that cannot be undone and writes to a person outside the app.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.lift-out-joined-ask.r.asks-first | added | part-4-requests/legal-request/lift-out-joined-ask.md | the confirm and its words, decided from pm:answers.md |
| legal-request.lift-out-joined-ask.x.sam-cancels-the-lift-out | added | part-4-requests/legal-request/lift-out-joined-ask.md | Cancel changes nothing |
| legal-request.lift-out-joined-ask.t.confirm | added | part-4-requests/legal-request/lift-out-joined-ask.md | the dialog's words |
| q.legal-request-lift-out-confirm-first | added | part-4-requests/legal-request/lift-out-joined-ask.md | the LB-1034 question, answered |
| legal-request.lift-out-joined-ask.k.confirm-first | changed | part-4-requests/legal-request/lift-out-joined-ask.md | n/a now names legal-request.lift-out-joined-ask.r.asks-first |
| screen.request-page.lift-out-joined-ask | changed | screens/part-4-requests.md | its where cell names the confirm |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lift-out-asks-first
why: the PM kept the confirm the request page asks before Lift out (pm:answers.md "keep the confirm")
decisions: [dec.2026-10-27.pm-is-the-reference]
added: [legal-request.lift-out-joined-ask.r.asks-first, legal-request.lift-out-joined-ask.x.sam-cancels-the-lift-out, legal-request.lift-out-joined-ask.t.confirm, q.legal-request-lift-out-confirm-first]
changed: [legal-request.lift-out-joined-ask.k.confirm-first, screen.request-page.lift-out-joined-ask]
removed: []
```

The rows in full are on part-4-requests/legal-request/lift-out-joined-ask.md and screens/part-4-requests.md. No proof row proves the confirm yet: write-proofs owes one for legal-request.lift-out-joined-ask.r.asks-first.
