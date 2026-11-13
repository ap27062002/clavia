---
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent, 2026-11-13; wrote no decision and no question of this slice)
judged: 65ddc646e240377385fe51b2012bc178d74849dee86f3baef3140989dbef1c2f
---

# Decision review, round 1: slice.obj-lb-playbook-lb-playbook-archive-delete

The slice makes no new decision. Its outcomes are two book decisions a person made, which it
reuses: dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews (one-way, Harshal Kotti) and
dec.2026-11-02.playbook-delete-and-archive (one-way, Saumya Pandey; its guard and owner-only halves
overruled on 2026-11-09 by q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely).
questions.md has a `None:` line. check.py R9 lists no two-way book decision to re-test, and
`blind_doors.py` wrote 0 blind copies. `judged:` is the hash of questions.md alone, the set check.py --final judges for this slice (the two reused decisions do not name the slice); with the two decision pages added, judged.py prints 15839342e1eaaeeea60b052eb3c53368069b9b31bc5d808285d89c3728577a15, and both were read at that version.

| measure | count |
|---|---|
| outcomes checked | 2 |
| reference quotes opened | 15 |
| two-way doors re-tested | 0 |
| pre-mortems written | 2 |

Quotes opened: the 3 `pm:answers.md` quotes of dec.2026-11-13 (each found once, in the rows
q.obj-lb-playbook-a-deleted-playbooks-pinned-reviews and q.obj-lb-playbook-who-deletes-confirmed,
answered by Harshal Kotti 2026-11-13); the 10 `pm:answers.md` quotes of dec.2026-11-02 (each found
once); and the 2 words of pm:request-2026-11-09-admin-deletes-playbooks.md ("a legal admin can delete
and archive playbook completely , change this in prd", "without any ccondition") that the 2026-11-02
page's section 3 and the rule r.a-delete-is-unconditional rest on. Every quote says what the decision
says it says. The third dec.2026-11-13 quote ("only the playbook's owner, or a legal admin ...") is the
answers row's summary, not Harshal's own words; his own words sit in the same row ("No one other
should be able to delete", "the Legal-team Admin") and say the same. Not a finding.

Rules checked on prd/part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md, against the picks:
- r.a-pinned-reviews-reference-after-a-delete: decided, decision dec.2026-11-13, says the playbook,
  every clause row and every version row go even when a review pinned one; no snapshot, no kept row,
  no archive, no refusal. Matches "nothing is kept, copied or blocked". Its last clause ("reads as
  deleted") comes from the standing convention conv.deleted-link.r.a-deleted-link-reads-as-deleted,
  which the decision's section 3 names, so it is not something no one chose.
- r.the-owner-or-a-legal-admin-deletes: decided, decision dec.2026-11-13; owner or a legal admin
  (Legal team, Admin role), nobody else; Delete hidden from others and the server refuses. Matches.
- ~obj-lb-contract-review-clause.l.playbook-clause: keep, decided; the review clause row stays, the
  delete is not refused for it. Matches. The same row in
  prd/part-7-contracts/obj-lb-contract-review-clause/00-about.md (playbook-delete row) says the same.
- obj-lb-playbook.c.delete-is-real (00-about.md): "always ... Nothing is kept for the contracts and
  reviews that name it". Matches.
- t.list-item: Delete on the row "for the owner and for a legal admin, and for nobody else". Matches.
- dec.2026-11-02 rules still standing on this page (r.a-real-delete-takes-clauses-and-versions,
  r.the-delete-waits-out-a-6-second-undo, r.a-real-delete-writes-one-history-row,
  r.a-failed-step-stops-the-run) each say what the 2026-11-02 pick chose; its conditional-delete part
  is kept only as the struck rule r.a-used-or-published-playbook-is-archived-instead, marked removed.

## Blind door tests
None: the slice has no two-way decision, and blind_doors.py wrote no copy.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews | unclear | The contract row also holds the playbook as a lookup: backend/entities/ENTITY_TYPE/OBJ_lb_contract_3.json "reference": "ENTITY_ID:OBJ_lb_playbook" (and prd-work/slices/slice.obj-lb-playbook-lb-playbook-archive-delete/today.md "OBJ_lb_contract holds playbook"). The pick says nothing is kept or blocked "for contracts", but the book has no thing page for OBJ_lb_contract and no ripple row obj-lb-playbook.lb-playbook-archive-delete~<contract>.l.playbook; cases.md section 3 has only the review clause row. If that lookup blocks the playbook row delete as o.01 fears for the clause lookup, the delete stops part way. Guarded today only by proof.playbook-delete-owner-erases-a-published-contract-used-playbook, whose fail-if includes "the delete is refused because it was published or a contract uses it" and "the OBJ_lb_contract row ... still there and unchanged". Since this review began, cases.md gained row obj-lb-playbook.lb-playbook-archive-delete.k.contract-lookup (keep; build must prove the lookup does not stop "Remove the playbook row"), so the slice now records it; the book still has no link row for it. Recorded, not blocking: the pick lands in a rule, a cases row and a proof; the missing book link row is a write-prd gap for part-7. | no | open |
| rv1.02 | dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews | unclear | prd/proofs.md proof.playbook-delete-owner-erases-a-published-contract-used-playbook: its When ends "opens RQ-1750's document Playbook tab again", but its Then says nothing about that tab, so the rule's "where it names the playbook, its version or its clause, it reads as deleted" has no screen check. prd/part-4-requests/legal-document/run-playbook.md says the pane "does not reopen them after a reload", so the tab may show nothing either way. The pick itself (nothing kept, nothing refused) is proved by the stored checks; only the convention clause is untested. | no | open |
| rv1.03 | dec.2026-11-02.playbook-delete-and-archive | unclear | prd/part-7-contracts/obj-lb-contract-review-clause/00-about.md, link row obj-lb-contract-review-clause.l.playbook-clause, "if target deleted": "keep obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too", whose words are "the review reads its pinned version". After a playbook delete the pinned version is gone too (dec.2026-11-13), so that cell is true only for a single clause removal; the playbook-delete row of the same page says the right thing. And dec.2026-11-02 section 3 says "the review-under-way answer ... stand", which holds for archive (r.a-review-under-way-keeps-its-version is on the archive action) but not for a delete. A builder reading the link row alone could keep the review reading a version that no longer exists. Not blocking: the action page section 5 and the playbook-delete ripple row are explicit. | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews failed. The likely reason: a firm deletes a playbook and then must show what a finished contract review was graded against (an audit, a dispute), and the wording is gone for good; or the platform's lookup on `OBJ_lb_contract.playbook` / `OBJ_lb_contract_review_clause.playbook_clause` refuses the delete, so it stops part way. Does it guard? Partly: the loss of the graded wording was chosen by a person, one-way, and `may_change_if` names exactly this ("the firm must keep what a finished review graded against"); the lookup risk is guarded by the proof's stored checks and o.01, but the contract lookup has no book link row (rv1.01).
- It is 3 months later and dec.2026-11-02.playbook-delete-and-archive failed. The likely reason: a builder or reader follows its `chosen` text ("delete for real only a playbook never published and used by no contract, else archive it"; "a review under way finishes on its pinned version") and brings the guard or the pinned read back for a delete, because the overrule lives only in its section 3 and in later questions. Does it guard? Mostly: the action page marks the guard removed, r.a-delete-is-unconditional cites the 2026-11-09 ruling, the confirm dialog proof fails if the words say "archived" or "instead", and the owner-erases proof fails if the playbook is archived; the one stale cell left is the part-7 link row (rv1.03).
