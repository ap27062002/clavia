---
slice: slice.legal-request-assign-picker
kind: decision-review
round: 2
reviewer: decision-reviewer round 2 (fresh agent; wrote no decision and no question of this slice)
judged: ffa0c5e580496a29ed218b3ebbbc913970f10daca3e630cde7ddd62c908e2838
status: done
---

# Decision review, round 2: slice.legal-request-assign-picker

| measure | count |
|---|---|
| outcomes checked | 4 |
| reference quotes opened | 8 |
| two-way doors re-tested | 0 |
| pre-mortems written | 4 |

Outcomes checked: questions.md (one question, q.legal-request-assign-old-non-legal-owners, new since
round 1), and the three book decisions the slice relies on: dec.2026-10-29.only-the-legal-side-may-be-given-a-request
(a person's book decision, reused for q.obj-lb-request-assign-who-may-be-picked),
dec.2026-11-02.who-may-change-a-request and dec.2026-11-19.side-and-level-roles-given-by-six-teams.
The slice has no decision page of its own, so blind_doors.py wrote 0 copies and no two-way door is
left to re-test; the one-way doors of all four outcomes were re-tested by hand and are rightly one-way.

Quotes opened, each found word for word: pm:answers.md "any member on the legal side, and the picker
offers nobody else"; pm:answers.md "Assigned to: legal admin only";
pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um,
everywhere in the complete application."; be:docs/access-rollout/ledger.json "a second
fetch_users_roles step reads the new assignee's roles"; fe:clavia/intake/common.tsx
"people.users.filter((u) => legalSide.has(u.id))"; be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json
"!(isAssignee || legalAdmin)" (the question's step 4); fe:clavia/intake/assigneeRows.ts "on: p.id ===
assigneeId"; be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json "removing the assignee
also unassigns the request".

Silent claim of q.legal-request-assign-old-non-legal-owners: grepped prd-work/pm for "reassign",
"already assigned", "assigned before", "existing request", "existing owner", and read
request-2026-11-19-side-and-level-access.md (no assign words; point 7 keeps old markers only "so
nobody loses access part way"). The only hit, answers.md q.legal-comment-a-non-legal-assignee-may-reply,
is about comment threads. Silent holds.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

No two-way decision in this slice (blind_doors.py wrote 0 copies), so no blind row.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-10-29.only-the-legal-side-may-be-given-a-request | adds-what-no-one-chose | re-checked: the name-alone clause is gone from the rule text of obj-lb-request.assign.r.only-the-legal-side-may-be-picked (prd/part-4-requests/obj-lb-request/assign.md and chg.md section 3); only "Choosing nobody (obj-lb-request.assign.r.unassign-is-the-same-control) is not tested" stays, which is its own decided rule. The name-only path is described as today in the update-field prose and ripple row ("a name alone is not tested for a side") and is held as hp.name-only-assign-untested, `out of slice: slice.legal-request-name-only-assign-gate` | yes | fixed |
| rv1.02 | dec.2026-10-29.only-the-legal-side-may-be-given-a-request | part-way-missed | re-checked: today.md o.02 is now the one-way row legal-activity.legal-intake-update-field.k.holder-off-the-legal-side (cases.md section 7) with q.legal-request-assign-old-non-legal-owners, open, default wait, in cases.md section 8 and questions.md. The scope of that question is a new finding (rv2.01) | yes | fixed |
| rv1.03 | dec.2026-11-02.who-may-change-a-request | pick-lands-nowhere | re-checked: cases.md row legal-activity.legal-intake-change-deal-team~legal-request.l.assignee now names "the hand-call path is open point o.01 (hp.deal-team-hand-call-unassigns), out of slice: slice.legal-request-deal-team-unassign-gate", and hp.deal-team-unassign-leaves-name goes to the same slice; review-pack lists out-of-slice hard parts as risks left (review-pack/SKILL.md), so the gap has a home | yes | fixed |
| rv1.04 | dec.2026-11-19.side-and-level-roles-given-by-six-teams | unclear | still as in round 1: the rule reads the Legal side "whether the role comes through their team or is given to them directly", while dec.2026-11-19 point 1 says nobody is given a side role directly. hp.side-list-holds-shared-roles now guards the worst case (a shared Admin role) with a proof; the direct-grant wording itself is still unconfirmed by a person | no | open |
| rv1.05 | dec.2026-10-29.only-the-legal-side-may-be-given-a-request | unclear | re-checked: prd/proofs.md now has proof.lb995-the-assignee-picker-and-the-server-take-only-the-legal-side (draft) for the picker filter and the server refusal; the empty-setting case is a `proof:` target of hp.empty-legal-access-stops-assigning for write-proofs. The rule's own `proofs: []` is filled when the row is agreed | no | fixed |
| rv1.06 | questions.md | unclear | re-checked: hard-parts.md is written (status done, 18 kept, 3 dropped, every prompt answered), and review-cases.md round 1 is done | no | fixed |
| rv2.01 | q.legal-request-assign-old-non-legal-owners | part-way-missed | the question asks only about owners given "Before LB-995", and its option "clear them back to Unassigned once" is a one-time move. The same state keeps arising after the fix: hard-parts.md hp.holder-off-side-not-marked "a holder can leave the side later through their team" (a lawyer moved to a Non-Legal team, a Legal team losing its legalSideRoleIds role, or an edit of `legalAccess.legalSideRoleIds`). No book rule covers an owner who leaves the Legal side (grep of prd for "leaves the legal side", "taken off the legal side", "moved off" finds none). Such an owner keeps the assignee's rights on the request (the question's own permissions test). The ask, options and step 6 must name later leavers, or a second question must | yes | open |
| rv2.02 | q.legal-request-assign-old-non-legal-owners | missing-option | the question's cases list hp.holder-off-side-not-marked, whose fault is the screen: "both marks are worked out over the filtered list only ... what the menu shows for them is a case the grid lacks" (fe:clavia/intake/assigneeRows.ts "on: p.id === assigneeId"). Every option is about the stored owner; none says what the picker shows for a holder off the side (today: nobody marked and no word; e.g. show the holder marked as not on the legal side, or a line "Given to somebody off the legal side"). If the PM picks keep, the menu state stays undecided, and "what the screen shows" is a ready point (CLAUDE.md) | yes | open |
| rv2.03 | q.legal-request-assign-old-non-legal-owners | weak-proof | step 10 checks only what a legal admin sees (header, picker, a new pick). The question's one-way part is permissions: "a non-Legal owner keeps the assignee's rights on that request while they hold it" (status, done, due date: the v33 caller check refuses only a caller who is neither the assignee nor a legal admin, be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json). No Then line tests that the off-side owner may (keep) or may not (clear) change the status, so the proof passes whichever rights the built code gives; it should also quote the live v34, not only the v33 copy | yes | open |
| rv2.04 | q.legal-request-assign-old-non-legal-owners | unclear | step 2 says "0 are known today, and a read of QA and UAT requests whose assignee holds no Legal access role would give the number before the answer is built". The count is a cheap read and is what lets the PM weigh keep against clear or list; it should be on the card when the PM is asked | no | open |

## Pre-mortems
- It is 3 months later and q.legal-request-assign-old-non-legal-owners failed. The likely reason: the PM picked "clear once" or "keep", it was built for the requests found on the day, and then a lawyer moved to a Non-Legal team kept a dozen requests with the assignee's rights, shown in the picker with nobody marked and no word. Guarded? no (rv2.01, rv2.02, rv2.03).
- It is 3 months later and dec.2026-10-29.only-the-legal-side-may-be-given-a-request failed. The likely reason: a request was given to a requester by name alone through a hand call or connector, which Update Field still stores untested. Guarded? partly: the hole is written down and sent to slice.legal-request-name-only-assign-gate (hp.name-only-assign-untested), and old owners wait on the PM question; the rule itself is honest.
- It is 3 months later and dec.2026-11-02.who-may-change-a-request failed. The likely reason: a lawyer who is not a legal admin removed the assignee through a hand call of Change Deal Team, which unassigns, and left assigneeName behind. Guarded? partly: the screen greys that Remove (also for an entry under another name, since 0d237816), and the hand-call path is sent to slice.legal-request-deal-team-unassign-gate; until that slice is built the server still allows it.
- It is 3 months later and dec.2026-11-19.side-and-level-roles-given-by-six-teams failed for this slice. The likely reason: `legalAccess.legalSideRoleIds` was empty or held a shared Admin role on a tenant after a changeset import, so the picker offered nobody, or offered business people. Guarded? yes: the rule fails safe on an empty setting, and hp.empty-legal-access-stops-assigning and hp.side-list-holds-shared-roles each owe a proof row; rv1.04 (direct grants) stays an unclear note.

## Open findings
| finding | what | why left open |
| --- | --- | --- |
| rv2.01 | the question asks only about owners given "Before LB-995", and its option "clear them back to Unassigned once" is a one-time move. The same state keeps arising after the fix: hard-parts.md hp.holder-off-side-not-marked "a holder can leave the side later through their team" (a lawyer moved to a Non-Legal team, a Legal team losing its legalSideRoleIds role, or an edit of `legalAccess.legalSideRoleIds`). No book rule covers an owner who leaves the Legal side (grep of prd for "leaves the legal side", "taken off the legal side", "moved off" finds none). Such an owner keeps the assignee's rights on the request (the question's own permissions test). The ask, options and step 6 must name later leavers, or a second question must | the question now also covers owners who leave the Legal side later and the clear option runs then too; only the PM's answer to q.legal-request-assign-old-non-legal-owners closes it |
| rv2.02 | the question's cases list hp.holder-off-side-not-marked, whose fault is the screen: "both marks are worked out over the filtered list only ... what the menu shows for them is a case the grid lacks" (fe:clavia/intake/assigneeRows.ts "on: p.id === assigneeId"). Every option is about the stored owner; none says what the picker shows for a holder off the side (today: nobody marked and no word; e.g. show the holder marked as not on the legal side, or a line "Given to somebody off the legal side"). If the PM picks keep, the menu state stays undecided, and "what the screen shows" is a ready point (CLAUDE.md) | an option for the picker showing the current owner marked not on the legal side is now on the card (recommended); the PM picks it |
| rv2.03 | step 10 checks only what a legal admin sees (header, picker, a new pick). The question's one-way part is permissions: "a non-Legal owner keeps the assignee's rights on that request while they hold it" (status, done, due date: the v33 caller check refuses only a caller who is neither the assignee nor a legal admin, be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json). No Then line tests that the off-side owner may (keep) or may not (clear) change the status, so the proof passes whichever rights the built code gives; it should also quote the live v34, not only the v33 copy | step 10 now checks the non-Legal owner's status change while they hold the request and its refusal after the hand-on; the proof row is written once the PM answers |
