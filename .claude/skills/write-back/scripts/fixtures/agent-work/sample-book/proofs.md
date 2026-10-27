---
id: book.proofs
kind: front
title: Proofs
status: draft
---

# Proofs

One row per proof. A proof is a locked expected result, written by an agent that does not build.

| id | proves | setup | action | oracle | status | last run | source |
|---|---|---|---|---|---|---|---|
| proof.remind-once | task.remind.r.send-once | task T1 for Ana was due at 09:00 and is not done | the reminder job runs at 09:03 and again at 09:08 | stored: one mail log row for T1, and T1 has reminder state sent | locked | 2026-01-21 pass | slice.add-and-remind |
| proof.remind-retry-once | task.remind.r.send-once | task T2 for Ben is due and the first email send fails | the job runs again one minute later | stored: at most one mail log row for T2 | locked | 2026-01-21 pass | slice.add-and-remind |
| proof.reminder-set-on-create | task.create.r.reminder-set | a member is signed in | the member creates task T3 with a due date | stored: T3 has reminder state due | locked | 2026-01-21 pass | slice.add-and-remind |
