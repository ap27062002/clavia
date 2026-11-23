---
slice: slice.legal-request-assign-picker
kind: decision-review
round: 1
reviewer: decision-reviewer, round 1 of the second review (fresh agent; wrote no decision and no question of this slice)
judged: f722b7d418572d477ff48cc1e2abafaf8fb36df79fe5f52530d2ea0db985fad0
status: done
---

# Decision review, round 1: slice.legal-request-assign-picker

| measure | count |
|---|---|
| outcomes checked | 4 |
| reference quotes opened | 8 |
| two-way doors re-tested | 0 |
| pre-mortems written | 4 |

Outcomes checked: questions.md (one question, q.legal-request-assign-old-non-legal-owners, reworked
after the first review's rv2.01-rv2.03), the person's book decision it reuses for
q.obj-lb-request-assign-who-may-be-picked (dec.2026-10-29.only-the-legal-side-may-be-given-a-request,
backed by the PM row pm:answers.md "any member on the legal side, and the picker offers nobody else",
who Apoorva Ankit, in its decided_by), and the two book decisions the slice relies on
(dec.2026-11-02.who-may-change-a-request, dec.2026-11-19.side-and-level-roles-given-by-six-teams; R9
lists none of them). The slice has no decision page of its own, so blind_doors.py wrote 0 copies and no
two-way door is left to re-test; the one-way doors were re-tested by hand and are rightly one-way.

Quotes opened, each found word for word: pm:answers.md "any member on the legal side, and the picker
offers nobody else"; pm:answers.md "Assigned to: legal admin only";
pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um,
everywhere in the complete application."; be:docs/access-rollout/ledger.json "a second
fetch_users_roles step reads the new assignee's roles" (v34, deployed #26, 2026-11-21);
fe:clavia/intake/common.tsx "people.users.filter((u) => legalSide.has(u.id))";
be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json "!(isAssignee || legalAdmin)" (status
and due branches, read in context); fe:clavia/intake/assigneeRows.ts "on: p.id === assigneeId" (line 36,
marks the holder only among the listed Legal-side people); be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json
"removing the assignee also unassigns the request".

Silent claim of the question: grepped prd for "off the legal side", "leaves the legal side", "not on the
legal side": no rule covers an owner off the side; the only hit that reads an off-side assignee is
legal-repository-document.r.no-owner-without-a-legal-assignee (a document landing on such a request gets
no owner), which is about documents, not who holds the request. Silent holds.

The first review's hand-offs, judged as the question reads now: rv2.01 (later leavers) is answered, the
ask names "a lawyer who later leaves the Legal side through their team" and the clear option runs "now
and whenever an owner leaves the side"; rv2.02 (what the picker shows) is answered, the recommended
option shows the owner "at the top marked not on the legal side"; rv2.03 (proof of the owner's rights)
is answered, step 10 checks Rhea's status change while she holds RQ-A and its refusal after the hand-on.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

No two-way decision in this slice (blind_doors.py wrote 0 copies), so no blind row.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.legal-request-assign-old-non-legal-owners | missing-option | every option either keeps the off-side owner with all of the assignee's rights (both keep options and list) or empties the owner (clear). None keeps the owner's name but stops their rights while they are off the side: Update Field refusing status, done and due from an assignee who holds no legalAccess.legalSideRoleIds role, so a legal admin still sees who had it and hands it on. Today the rule legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins gives the rights to "the person the request is assigned to" with no side test (v33 "!(isAssignee \|\| legalAdmin)"), so under the recommended option a requester or business person may move a legal request to Signed. The question's own permissions door test is the yes that makes this choice matter, and dec.2026-10-29 says "A request sitting with somebody who cannot work it is the thing the answer prevents". The PM should see this middle option | yes | open |
| rv1.02 | q.legal-request-assign-old-non-legal-owners | part-way-missed | the question's cases name hp.holder-off-side-not-marked, whose fault has two halves: a holder off the side, "or routed by a rule owned by one, shows a picker with nobody marked as having it and no Suggested mark, with no word" (fe:clavia/intake/assigneeRows.ts "!legal.some((p) => p.id === rule.assign_to)"). The ask, options and step 6 cover only the holder. Routing rules whose `assign_to` was set when the picker offered every user, or whose owner later leaves the side, stay part way: screen.intake-list.assignee-option says only "a cleared owner, or one who is not a user of this app, suggests nobody", and no row says an owner off the side suggests nobody, or that the rule or picker says why. Name it in this question, or give it its own row or outcome | yes | open |
| rv1.03 | q.legal-request-assign-old-non-legal-owners | unclear | cases.md row legal-activity.legal-intake-update-field.k.holder-off-the-legal-side still reasons only about "a request given before LB-995" and "whether such owners stay, are cleared or are listed"; it does not yet name later leavers or the picker-mark choice the question now asks. It is rewritten when the answer is written back, so not blocking | no | open |
| rv1.04 | q.legal-request-assign-old-non-legal-owners | unclear | step 2 still gives no count (check.py R4): "not counted yet: a read of QA and UAT requests whose assignee holds no Legal access role gives the number, and it goes on the card when the PM is asked". The count, and the number of routing rules owned off the side (rv1.02), should be on the card before the PM weighs keep against clear | no | open |
| rv1.05 | q.legal-request-assign-old-non-legal-owners | unclear | step 4 proves today's rights from the v33 copy; QA runs v34 (ledger.json, deployed #26), and no v34 export is in backend/entities (latest is 6adca4097922217b4163b717_12.json; hp.export-older-than-qa). The ledger says v34 only adds the new-assignee roles read, so the claim very likely holds, but it is not shown from v34 | no | open |
| rv1.06 | q.legal-request-assign-old-non-legal-owners | unclear | step 6 does not name the document ripple: under the keep and list options a Clavia document that lands on such a request gets no owner for good (legal-repository-document.r.no-owner-without-a-legal-assignee), and under clear the same. Consistent with the book, but the PM is not told; and step 10's Then lines are written for the keep options only (the clear option's run when an owner leaves the side has no Given/When/Then). Acceptable while the proof row waits for the answer | no | open |

## Pre-mortems
- It is 3 months later and q.legal-request-assign-old-non-legal-owners failed. The likely reason: the PM picked the recommended keep-and-mark option, and a requester who was given a request before LB-995 marked it Signed, because nothing ties the assignee's rights to the Legal side; or every request routed by a rule set up for a business person comes in with no Suggested mark and nobody knows why. Guarded? no (rv1.01, rv1.02).
- It is 3 months later and dec.2026-10-29.only-the-legal-side-may-be-given-a-request failed. The likely reason: a request was given to a requester by name alone through a hand call, which Update Field still stores untested. Guarded? partly: the hole is written down as hp.name-only-assign-untested and sent to slice.legal-request-name-only-assign-gate; the picker and v34 refuse an off-side user id (proof.lb995-the-assignee-picker-and-the-server-take-only-the-legal-side).
- It is 3 months later and dec.2026-11-02.who-may-change-a-request failed. The likely reason: a lawyer who is not a legal admin removed the assignee through a hand call of Change Deal Team, which unassigns. Guarded? partly: the screen greys that Remove (0d237816 also for an entry under another name), and the hand-call path is sent to slice.legal-request-deal-team-unassign-gate.
- It is 3 months later and dec.2026-11-19.side-and-level-roles-given-by-six-teams failed for this slice. The likely reason: `legalAccess.legalSideRoleIds` was empty or held a shared Admin role on a tenant after a changeset import, so the picker offered nobody, or offered business people. Guarded? yes: the rule fails safe on an empty setting, and hp.empty-legal-access-stops-assigning and hp.side-list-holds-shared-roles each owe a proof row.
