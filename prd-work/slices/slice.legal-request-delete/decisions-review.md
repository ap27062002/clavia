---
slice: slice.legal-request-delete
kind: decision-review
round: 1
reviewer: lb-1022-decision-reviewer
judged: 69c87f00c133e78a31f06423c1da0c9bbf5f2765a06bffe39558d672ee6526fc
status: started
skill_version: git:746d10f0 files:882d9a07
---

# Decision review, round 1: slice.legal-request-delete

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 1 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| none: blind-doors/ is empty, the slice has 0 two-way decision pages (its 7 cases rows keep decided book rules) | no, nothing here | no, nothing here | no, nothing here | no, nothing here | no, nothing here | no, nothing here | no, nothing here |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | hp.contract-named-in-the-refusal | unclear | prd-work/slices/slice.legal-request-delete/hard-parts.md: the refusal names the contract title and key, now to an assignee too. The PM chose the assignee with the not-atomic note in front of her, not with this refusal text; sent to the contracts part. Not a clear one-way door, a note for the PM when that slice is read. | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-23.the-assignee-may-delete-the-request-assigned-to-them failed. The likely reason: a Junior assignee ran the not-atomic delete, it stopped part way, and the rows gone cannot come back. Guarded: yes. The PM chose with the not-atomic note shown (pm:answers.md row q.legal-request-delete-who-may-is-widened-to-the-assignee), a part-done run keeps the request row and its assignee so the same assignee or an admin can finish it (legal-request.delete.k.part-done-by-an-assignee), and the fix of the old-admin wording is hp.not-atomic-now-reaches-an-assignee.
- Quote check: the PM answer text in prd-work/pm/answers.md says "a legal admin may delete any request, and the person a request is assigned to may delete that one whatever their level; this withdraws the legal-admin-only answer of 2026-10-29", the decision's reason quotes it exactly. Door one-way, decided_by Apoorva Ankit, so it is a person's decision, not an agent's.
- Other rows: legal-request.delete.k.reassigned-before-the-call (refused at the gate, run finishes after it) follows the same permission rule and adds no new choice; the kept hard parts (no trace of who deleted, files outlive rows, playbook run blocks) are older, for any caller, and sent to named slices. No missed one-way door found.
