---
id: proof-review.repository-add.round-4-extra
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-lb926-r4-extra
round: 4
status: done
---

# Proof review: feat.repository-add, extra round 4 (one row)

Scope: only proof.repository-clavia-an-envelope-of-two-lands-once, changed by the writer for round 3's pr3.01. The book is the source: legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once (decided) says only "make no second import and no second document" when "two of them report it at the same moment"; it does not say how. legal-repository-import.add-signed-in-clavia.r.how-a-fetch-knows-it-was-brought-in, the rule that would say how, is `unknown` (q.legal-repository-import-clavia-repeat-fetch, pm:request-2026-11-12-repository.md "I leave this for the devs to solve."), and this row does not prove it. So the row must pass every build that makes no second import, whatever its shape.

`python3 .claude/skills/write-proofs/scripts/feature_proofs.py check prd --feature feat.repository-add`: every P check (P01 to P30) is 0.

Round 3 findings, re-checked:
- pr3.01: fixed for the two build shapes it named. A lock-first build (lock E, read, write, unlock) now passes: one path is held after its read of 0, the other's log shows it waiting on E, the held one is let go and writes 2, the waiting one reads 2 and writes none, so both run branches, the "in either case" stored count and every fail if hold. A check-then-insert build with a refusal on the second insert (a unique envelope and document pair) passes the first branch: both read 0 and are held, both go, the second insert is refused, 2 imports stay. Wrong builds still fail: no protection, or a lock that does nothing, or a lock released before the write, or a lock on one path only, all reach "both held", both go, both write, 4 imports, and "a path writes an import after another path has written one for the same document" and "not 3 or 4" fail them. A build that reads before it locks and does not read again shows the waiting path with a read of 0, which matches neither branch and fails "the path that waited on E reads anything but 2". The order is not left to luck in either branch: branch one shows both reads before either write; branch two shows the second path stopped on E while the first is held before its write. But the fix still lists build shapes, and two other right shapes fail or cannot be run: see pr4.01 and pr4.02.
- pr3.02: unchanged and still not blocking. proof.repository-clavia-a-document-shows-its-request-as-a-link still checks "no document of another source holds either" with one upload (Plain <tag>) only. A lazy build keys the request and certificate on the envelope id, which only a Clavia import holds, so a SharePoint or Google Drive document has nothing to take them from; no wrong build is seen that passes because of it.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 7 |
| findings, blocking | 2 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-clavia-an-envelope-of-two-lands-once | (a) no protection: both read 0, both write; (b) a lock that does nothing, or one released before the write, or on one path only; (c) read, then lock, then write with no second read; (d) right build, lock-first and wait; (e) right build, unique pair and the second insert refused; (f) right build, lock-first but skip when E is busy, or wait with a time-out under 5 minutes and stop; (g) right build, one write keyed on the envelope and document pair (insert-if-absent or upsert) with no separate read | Connect delivery for E is held and the 20-minute fetch is paused while the second signer signs, so neither path has run; then both are started together with a hold set in front of the import write on each path; the test waits up to 5 minutes for both holds, or one hold and the other waiting on E; that forces both paths onto E before either writes, by the run logs and not by timing | (a), (b): no, both held, both write, 4 imports. (c): no, the waiting path read 0. (d), (e): pass, as they should. (f): fails though right: the second path's log shows it skipped E or timed out, not "waiting on E" and not "a read of 2", so no branch of the run part holds (pr4.01). (g): no read step, so "a read of 0 imports for E" is never shown and the setup's own way out marks the race not runnable (pr4.02) | fix |
| proof.repository-clavia-a-document-shows-its-request-as-a-link | not tried again: the writer did not change it; pr3.02 re-read only | each path is forced alone (F by the fetch while Connect is held, G by the event while the fetch is paused), as agreed in round 3 | pr3.02 stands as wording only | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr4.01 | proof.repository-clavia-an-envelope-of-two-lands-once | wrong-answer | brother of pr3.01. The run part names two shapes only: both read 0 and held, or one held and the other "waiting on E" that then reads 2. A right build that locks E and, finding it busy, skips E (the next 20-minute fetch picks it up if the first path failed), or waits on the lock with a time-out shorter than the tester's 5-minute hold and then stops with no write, makes no second import, which is all each-envelope-lands-once asks. Its second path's log shows "skipped" or "timed out", never "a read of 2 imports for E", so neither branch holds and "the path that waited on E reads anything but 2 imports for E" fails it | judge the outcome, not the shape: wait until each path's log shows it has reached the hold before its write, or has stopped on E without writing (waiting, skipped, timed out, refused); let go whichever is held, then any that becomes held; run: before either path wrote, both logs show the path started on E; at the end exactly one path wrote E's imports and the other wrote none; keep "a path writes an import after another path has written one for the same document" and "not 3 or 4"; drop "reads anything but 2" | yes |
| pr4.02 | proof.repository-clavia-an-envelope-of-two-lands-once | not-runnable | brother of pr3.01, from round 3's fix for pr2.04 and still there. A right build that has no read before its write (one insert-if-absent, or an upsert keyed on the envelope id and document id, the second refused or merged) has no place "after it reads E's imports and before it writes one". The setup says such a tenant "cannot hold a path between its read and its write" and marks the race half not runnable, so each-envelope-lands-once's same-moment case is never proved for that build; and the run part's "a read of 0 imports for E" can never be shown | put the hold in front of the import write only, whatever comes before it, and stop asking for "a read of 0 imports"; the outcome run part of pr4.01 then covers this build: both held before the write, both let go, one write lands and the other is refused or merges, exactly 2 imports and 2 documents; keep the not-runnable way out only for a tenant that cannot hold the write at all | yes |

## Re-check after writer fix

The writer changed the row so the hold sits in front of the import write only (in the setup, the action and the not-runnable clause). The action waits until each path has started on E and is held or has stopped on E without writing, then lets go every held path. The run part judges the outcome, and "reads anything but 2" is gone. `feature_proofs.py check prd --feature feat.repository-add`: every P check (P01 to P30) is 0.

Builds walked again with the new words:
- Wrong builds still fail.
  - No protection, a lock that does nothing, a lock released before the write, or a lock on one path only: both paths are held and both are let go. Both make new imports, so "both paths make a new import for E" and "not 3 or 4" fail them.
  - Read, then lock, then write without reading again: path 2 waits on E. Once path 1 writes and unlocks, path 2 goes on, becomes held, is let go and makes 2 more imports. The fail if catches it.
- Right builds now pass.
  - Lock-first that waits, skip when E is busy, and a lock time-out: path 2 is shown "stopped on E" while path 1 is held, path 1 writes, and path 2 writes nothing.
  - A unique pair where the second insert is refused: both paths are held and both are let go; the second is refused.
- The order is still forced by the logs, not by timing: "a path writes before both run logs show their path started on E" is in fail if.

Status:
- pr4.01: fixed. Skip and time-out builds now pass; "reads anything but 2" is dropped.
- pr4.02: fixed. The hold is in front of the write whatever comes before it. "A read of 0" is no longer asked for, and the not-runnable way out covers only a tenant that cannot hold the write.

New findings:

| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr4.03 | proof.repository-clavia-an-envelope-of-two-lands-once | wrong-answer | The run part accepts a second write "merged into the first" (an upsert keyed on the envelope id and document id). The fail if still says "a path writes an import after another path has written one for the same document". An upsert merge is such a write, so a prover who reads the fail if word for word fails the right upsert build that pr4.02 meant to let through. The row contradicts itself. | Make that fail if line say "a path makes a new import for a document that already has one", or make it name a merge as allowed | yes |
| pr4.04 | proof.repository-clavia-an-envelope-of-two-lands-once | weak-expected | "the other's shows it wrote none, its write refused or merged into the first" names only a path that tried to write. A lock-first, skip or time-out path never tries, so a strict prover may read "its write refused" as false. | Say "wrote none: it found E's imports, stopped on E, or its write was refused or merged" | no |

Verdict for the row: fix (pr4.03).

## Re-check 3

Scope: proof.repository-clavia-an-envelope-of-two-lands-once only, after the writer's fix for pr4.03. Read against legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once (decided: "make no second import and no second document" when "two of them report it at the same moment") and legal-repository-import.add-signed-in-clavia.r.how-a-fetch-knows-it-was-brought-in (`unknown`, q.legal-repository-import-clavia-repeat-fetch, so the row must not demand one shape). `feature_proofs.py check prd --feature feat.repository-add`: every P check (P01 to P30) is 0.

Earlier findings:
- pr4.03: fixed. The fail if now reads "both paths make a new import for E, a path makes a new import for a document that already has one (a write merged into the existing import is allowed)". An upsert keyed on the envelope id and document id that merges the second write makes no new import, so no fail if line catches it, and the run part names "merged into the first" as a way the second path wrote none.
- pr4.04: fixed. The run part now says the other path "wrote none: it found E's imports, stopped on E, or its write was refused or merged into the first", which covers a path that never tried to write.

Builds walked with the row's own steps (the hold sits in front of the import write on both paths; the test waits until each path is held there or stopped on E; every held path is let go, and any that becomes held later):

| build | what the logs and store show | result |
|---|---|---|
| no protection | both paths reach the hold, both are let go, both make 2 new imports: 4 | fails: "both paths make a new import for E", "not 3 or 4" |
| a lock that does nothing | same as no protection | fails |
| a lock on one path only | the locked path is held; the other takes no lock and is held too; both let go, both write: 4 | fails |
| read, then lock, then write with no second read | path 1 reads 0, locks, is held; path 2 reads 0 and waits on E (stopped). Path 1 let go writes 2 and unlocks; path 2 goes on with its old read, becomes held, is let go and makes 2 new imports: 4 | fails: "a path makes a new import for a document that already has one", "not 3 or 4" |
| lock-first, wait | path 1 holds E, held at the write; path 2 waits on E. Path 1 writes 2; path 2 reads 2 and writes none | passes |
| check-then-insert under a lock | same order as lock-first; the check under the lock finds 2 | passes |
| insert-if-absent, or upsert that merges | both held at the write, both let go; one inserts 2, the other is refused or merges: 2 imports | passes (merge named as allowed) |
| skip when E is busy | path 2 finds E locked and skips (stopped); path 1 writes 2; the next fetch after the timer restarts finds them | passes |
| wait with a time-out | path 2 times out (stopped) or, with a long time-out, gets E after path 1 and finds 2 | passes |

The order is forced by the logs, not timing: "a path writes before both run logs show their path started on E" is in the fail if, and the action lets nothing go until both are held or stopped.

Shared test tenant: every count is of this run's own records (<tag> in file and document names, and envelope E's id); the Connect hold and the write holds are for E only; the 20-minute fetch is paused for the race and started again by the tester; the run deletes its documents at the end. A tenant without those hooks marks the race half not runnable, not passed. It can run on a shared tenant.

New findings: none.

Verdict for the row: pass. Blocking findings open: none.
