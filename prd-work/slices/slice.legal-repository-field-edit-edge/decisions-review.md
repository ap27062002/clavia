---
slice: slice.legal-repository-field-edit-edge
kind: decision-review
round: 1
reviewer: fresh-reviewer-lb-746
judged: e3915bdb351d7f995e526ccf99b9e37f771c3f9dc4948fad480451e18e6e5b79
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 1: slice.legal-repository-field-edit-edge

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 6 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

None: the slice has 0 two-way decisions (confirmed by `blind_doors.py`, which wrote 0 blind copies).
This question is one-way, so no blind door test applies.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.legal-repository-field-edit-concurrent-delete-write-guard | weak-proof | The written step 10 proof had Priya's "Birch NDA deleted." Undo message already showing before Ravi presses Save. That sequential case is already refused *today*, with no fix: `be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json` node `n_plan`'s own first line, `"if (!d.id \|\| num(d.deleteHeldAt) != null) return out(deleted: true, ...)"`, runs against `d`, which is bound `"doc": "{{ n_doc.outputs }}"` — a snapshot taken at `n_plan`'s own read step, before `n_docW`'s write. If the hold lands before that read (which "Undo message already showing" implies), today's check already refuses Ravi's save with no guard added. The proof as written would pass whether or not the recommended fix is built, so it proves nothing about the fix; it must instead force the hold to land strictly between the Update automation's own read step and its own write step. Fixed in this round: step 10 now describes forcing the hold to land after `n_doc` and before `n_docW`, and says explicitly that a proof relying on real-clock sequencing of the two users' actions would pass today with no fix. | yes | fixed |

## Pre-mortems
It is 3 months later and `q.legal-repository-field-edit-concurrent-delete-write-guard` failed. The
likely reason: whoever builds the fix tests it the way the original proof read — pressing Delete on
one tab, waiting for the "deleted" message, then pressing Save on the other — and ships it green,
because that sequence already passes today without the fix (the existing `n_plan` read-time check
catches it). The real race, between the Update automation's own read step and its own write step,
is never exercised, so `n_docW` ships with no `deleteHeldAt` guard and the race the question is about
stays open. Does the outcome already guard against it? Before this round, no — the written proof
could not fail without the fix, so a developer could ship nothing and still see it pass. After this
round's fix to `questions.md` step 10, yes: the proof now names the exact window (`n_doc` read, then
`n_docW` write) and says in words that a test which instead waits for the "deleted." message before
Save proves nothing, so the next step (`plan-tasks`, or a developer building ahead of an answer) is
told to force the hold between the two automation steps rather than relying on wall-clock timing of
the two users' clicks.
