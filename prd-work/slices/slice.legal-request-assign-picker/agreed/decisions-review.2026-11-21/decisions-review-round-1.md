---
slice: slice.legal-request-assign-picker
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent; wrote no decision and no question of this slice)
judged: b269d18c596473cff8414527276559044bd951e6bdfed5404c37de3501b4600a
status: done
---

# Decision review, round 1: slice.legal-request-assign-picker

| measure | count |
|---|---|
| outcomes checked | 3 |
| reference quotes opened | 10 |
| two-way doors re-tested | 3 |
| pre-mortems written | 3 |

Outcomes checked: questions.md ("None:"), and the three book decisions the slice relies on,
dec.2026-10-29.only-the-legal-side-may-be-given-a-request (named in chg.md `decisions:`),
dec.2026-11-02.who-may-change-a-request and dec.2026-11-19.side-and-level-roles-given-by-six-teams.
Quotes opened, each found word for word: pm:answers.md "any member on the legal side, and the picker
offers nobody else" (row q.obj-lb-request-assign-who-may-be-picked, Apoorva Ankit, 2026-10-29);
pm:answers.md "Status and Mark as Completed: legal admin and the assignee. Assigned to: legal admin
only"; pm:answers.md "Admin on either side sees all requests; side picks view";
request-2026-11-02-who-may-change-a-request.md "Status , mark as completed >> Legal admin + assignee";
and the six pm:request-2026-11-19-side-and-level-access.md quotes in dec.2026-11-19 and the rule's
sources. All say what the decisions say they say.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

No two-way decision in this slice (blind_doors.py wrote 0 copies), so no blind row. The three book
decisions are all one-way and decided by a person; re-tested anyway: each is rightly one-way
(permissions yes). One door test is wrong in a way that matters: dec.2026-10-29 writes "people part
way: no, nobody is part way through a pick", but requests already stored with an owner who is not on
the Legal side are part way (rv1.02).

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-10-29.only-the-legal-side-may-be-given-a-request | adds-what-no-one-chose | chg.md §3 rule_text of obj-lb-request.assign.r.only-the-legal-side-may-be-picked adds "giving a request to a name alone (legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name) are not tested". The old sentence (git diff of prd/part-4-requests/obj-lb-request/assign.md) has no such clause, and the PM answer pm:answers.md "any member on the legal side, and the picker offers nobody else" names no exception. today.md t.06 shows a hand call with a name and no id stores any name, so a request can be given to a requester by name, past the decided rule. Choosing nobody is a separate decided rule (unassign-is-the-same-control) and is fine; the name-alone carve-out is chosen by no one: it must be a PM question or an open finding, not rule text | yes | open |
| rv1.02 | dec.2026-10-29.only-the-legal-side-may-be-given-a-request | part-way-missed | today.md o.02 "A request already given to somebody who is not on the Legal side (before the fix, by the open picker) keeps that owner ... Nothing here moves stored owners." cases.md §4 says "None: no touched action is on a thing that people part way through reach", and the decision's door test says "people part way: no". The decision's own aim, "a request never sits with somebody who cannot work it", is not met for those requests, nor for an owner who later leaves the Legal side (moved to a Non-Legal team). o.02 is "no" (not in the book) and is in no finding, question or slice. One-way door (changes for people part way): needs a PM question or a finding | yes | open |
| rv1.03 | dec.2026-11-02.who-may-change-a-request | pick-lands-nowhere | "only a legal admin assigns" lands on the screens (screen.request-page.remove-stakeholder, legal-activity.legal-intake-change-deal-team.t.remove) and in Update Field, but cases.md row legal-activity.legal-intake-change-deal-team~legal-request.l.assignee keeps "clear" with "the hand-call path is open point o.01, left out of this slice". today.md t.13/o.01: Change Deal Team unassigns when the person taken off is the assignee, and its who_may is [actor.lawyer, actor.legal-admin], so a lawyer's hand call unassigns past the admin-only rule. o.01 is written in no finding, question or slice; f.2026-11-14-change-deal-team-has-no-server-role-check covers a missing role check in general, not this lawful-lawyer unassign path | yes | open |
| rv1.04 | dec.2026-11-19.side-and-level-roles-given-by-six-teams | unclear | the changed rule and the ledger read the Legal side "whether the role comes through their team or is given to them directly", but dec.2026-11-19 point 1 says "Nobody is given a side role or a level role directly". Counting a direct grant is consistent with point 2 ("holding the Legal access role") and is safer than ignoring it, but it widens who may be picked to a misconfigured person the check run is meant to list. Worth a line in the rule or a finding, not blocking | no | open |
| rv1.05 | dec.2026-10-29.only-the-legal-side-may-be-given-a-request | unclear | the rule obj-lb-request.assign.r.only-the-legal-side-may-be-picked has `proofs: []` and prd/proofs.md has no row for it; its example x.a-requester-cannot-be-given-it has `proof: none`, and no example covers the new "empty or unreadable setting refuses everybody" clause. No outcome here has a step 10, so this goes to write-proofs (S4), which must add rows for the server refusal, the picker filter and the empty-setting case | no | open |
| rv1.06 | questions.md | unclear | hard-parts.md is still the bare template: every finder file has 0 rows and every prompt in §3 is "todo" (including "Old data and the move to the new rule", which would have found rv1.02, and "Who may do it", which would have found rv1.03). check.py passes because no hard part is listed, but the S2 judge pass looks not run | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-10-29.only-the-legal-side-may-be-given-a-request failed. The likely reason: a request still sits with a requester, either assigned before LB-995 by the open picker or given by name alone through a hand call or a connector, and nobody on the legal side picks it up because it looks taken. Guarded? no (rv1.01, rv1.02).
- It is 3 months later and dec.2026-11-02.who-may-change-a-request failed. The likely reason: a lawyer who is not the assignee and not a legal admin takes the assignee off the deal team through Change Deal Team (a hand call, or a future screen that sends it), which unassigns the request, an assign change only a legal admin may make. Guarded? no, only the screens guard it (rv1.03).
- It is 3 months later and dec.2026-11-19.side-and-level-roles-given-by-six-teams failed for this slice. The likely reason: the settings row's `legalAccess.legalSideRoleIds` is empty or wrong on a tenant after a changeset import, so the picker offers nobody and every assign is refused. Guarded? yes: the rule says an empty or unreadable setting refuses everybody and the menu says "Could not read who is on the legal side. Try again later.", which fails safe as point 3 asks; the proof for it is owed (rv1.05).
