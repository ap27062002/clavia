---
slice: slice.legal-request-assign-picker
kind: decision-review
round: 1
reviewer: decision-reviewer, round 1 of the third review (fresh agent; wrote no decision and no question of this slice)
judged: 6460f0e79a7236010c10d76dda21f94a631ae17a56d5aa181451da9064d7f323
status: done
---

# Decision review, round 1: slice.legal-request-assign-picker

| measure | count |
|---|---|
| outcomes checked | 4 |
| reference quotes opened | 11 |
| two-way doors re-tested | 0 |
| pre-mortems written | 4 |

Outcomes checked: questions.md (one question, q.legal-request-assign-old-non-legal-owners, reworked after
the second review handed rv2.07 and rv2.08 to the person), the person's book decision it reuses
(dec.2026-10-29.only-the-legal-side-may-be-given-a-request), and the two book decisions the slice relies
on (dec.2026-11-02.who-may-change-a-request, dec.2026-11-19.side-and-level-roles-given-by-six-teams;
R9 lists none). The slice still has no decision page of its own, so there is no blind copy and no
two-way door to re-test. The question's 7 door tests were re-run by hand: stored data, people part way,
deletes data (clear), sends, law and permissions are yes; money no. It is rightly one-way.

Before this pass, check.py (not --final) had 1 blocking line: D14, "step 8 names no law or duty, and
no 'n/a: <reason>'". The card says to start only at 0; the pass was run anyway as asked, and D14 is
written as rv1.03 below.

Quotes opened, each found word for word: pm:answers.md "any member on the legal side, and the picker
offers nobody else" (row q.obj-lb-request-assign-who-may-be-picked, Apoorva Ankit, 2026-10-29);
be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json "!(isAssignee || legalAdmin)" (gates
status, stage and due; assignee and removed are a legal admin's only); be:docs/access-rollout/before/6addd56ffabd1f57db884308_v36.ts
"(meId && str(r.assignee) == meId)"; fe:clavia/intake/assigneeRows.ts "on: p.id === assigneeId" (line 36);
be:docs/access-rollout/ledger.json Update Field "saved v34, deployed #26: a second fetch_users_roles
step reads the new assignee's roles"; legal-repository-document.r.no-owner-without-a-legal-assignee
"leave the document's owner empty for good, so only Legal Admins are its Editors";
legal-request.r.the-assignee-and-legal-admins-send-and-manage; legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email.
Extra pages opened for pass 5: legal-email.create.r.who-may, fe:data/members.ts canEmail "if (me.userId
&& assigneeUserId && me.userId === assigneeUserId) return true", legal-request.lift-out-joined-ask.r.who-may-lift-out.

Silent claim re-checked: grep of prd-work/pm for "assigned before", "already assigned", "existing
owner", "leaves the legal", "off the legal side", "reassign" finds only
q.legal-comment-a-non-legal-assignee-may-reply (comment threads) and a Phase 1 comments line. Silent holds.

The second review's last findings, judged as the question reads now:
- rv2.07 (signing rights and signing emails): fixed. The ask names "send its contract for signature,
  remind or change a signer, void an envelope, and they get every signing email"; step 4 quotes the v36
  signing check; the door tests now say yes for sends and law; the recommended option refuses signing
  actions and stops signing emails; step 10 tests Send. Brothers of this miss remain: rv1.01 and rv1.02.
- rv2.08 (document owner): fixed. Step 6 now says the document "gets no owner for good, so only Legal
  Admins are its Editors; a later hand-on does not fill it", as the rule says.
- rv2.09 (step 10 mixed): partly fixed. Done, due and Send are now in step 10, and each option's result
  is said. A later leaver is still not tested (rv1.06).
- Count (R4) and the v33 copy: still as they were, known and accepted (rv1.04, rv1.05).

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

No two-way decision in this slice (blind_doors.py wrote 0 copies), so no blind row. The one open
question is one-way and stays so.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.legal-request-assign-old-non-legal-owners | part-way-missed | the ask lists the off-side owner's rights as status, done, due, Send, Remind, Change signer, Void and signing emails, and the recommended option refuses only those. The assignee holds more: legal-email.create.r.who-may "let the Open in Outlook handoff run only for the person the request is assigned to, or a legal admin", built with no side test (fe:data/members.ts canEmail "if (me.userId && assigneeUserId && me.userId === assigneeUserId) return true"); legal-request.lift-out-joined-ask.r.who-may-lift-out "the lawyer the request is assigned to, or a legal admin" (makes a new request); legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up shows the add-to-deal-team pop-up to "the assignee". So under the recommended option an off-side owner can still email the contract out of the app through Outlook and lift lines into new requests. Same kind of miss as rv2.07. The ask, step 4, step 6 and the recommended option must name every assignee right (or say "every right the assignee holds"), or say why these stay | yes | open |
| rv1.02 | q.legal-request-assign-old-non-legal-owners | part-way-missed | the recommended option says "send them no signing emails". But legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email tells "the assignee and the requester". An off-side owner is often a requester (the ask: "given before LB-995, when the picker offered every user"), and may be the requester of that same request. The option does not say if such a person loses the signing emails they get as the requester, which a decided rule gives them. The option must say "no signing emails as the assignee; as the requester they still get them" (or the other way, as the PM picks) | yes | open |
| rv1.03 | q.legal-request-assign-old-non-legal-owners | law-missed | step 8: "who may bind the company to a contract is a law question for the PM", but it names no law or duty, and check.py D14 blocks on it. The option keeps or stops an off-side person's power to send, change signers on and void a DocuSign envelope (e-signature audit trail: ESIGN Act / eIDAS, who acted on the envelope) and keeps or stops signing emails and Outlook handoffs carrying contract text and signer names to someone outside legal (GDPR Art. 5(1)(c) data minimisation and 5(1)(f) confidentiality). Step 8 must name what it checked, or say "n/a: <reason>" | yes | open |
| rv1.04 | q.legal-request-assign-old-non-legal-owners | unclear | step 2 still has no count; check.py R4 lists the question. Known and accepted: the count needs a tenant read and goes on the card when the PM is asked | no | open |
| rv1.05 | q.legal-request-assign-old-non-legal-owners | unclear | step 4 quotes the v33 copy while QA runs v34 (ledger.json, deployed #26); no v34 export is in the repo. The ledger says v34 only adds the new-assignee roles read, so the status, done and due claim very likely holds. Known and accepted | no | open |
| rv1.06 | q.legal-request-assign-old-non-legal-owners | unclear | step 10 tests only Rhea, a requester given the request before LB-995. The recommended option also covers "a lawyer who later leaves the Legal side through their team", and no Given has one. Its first Then says "the picker shows Rhea at the top", but the recommended option says only "marked not on the legal side"; "at the top" is the third option's words. Fine while the proof row waits for the answer; write-proofs should add a later leaver, the Outlook handoff (rv1.01) and drop "at the top" unless picked | no | open |

## Pre-mortems
- It is 3 months later and q.legal-request-assign-old-non-legal-owners failed. The likely reason: the PM picked the recommended option; status, done, due and signing were refused for off-side owners, but a requester who still held a request opened Outlook from it and emailed the draft contract to the counterparty, because the document email right is "the person the request is assigned to" with no side test; or a requester who also held their own request stopped hearing that it was signed. Guarded? no (rv1.01, rv1.02, rv1.03).
- It is 3 months later and dec.2026-10-29.only-the-legal-side-may-be-given-a-request failed. The likely reason: a request was given to a requester by name only, through a direct call, which Update Field still stores without the side test. Guarded? partly: hp.name-only-assign-untested is sent to slice.legal-request-name-only-assign-gate, and the picker and v34 refuse an off-side user id.
- It is 3 months later and dec.2026-11-02.who-may-change-a-request failed. The likely reason: a lawyer who is not a legal admin unassigned a request through a direct call to Change Deal Team. Guarded? partly: the screen greys that Remove (0d237816), and the direct-call path is sent to slice.legal-request-deal-team-unassign-gate.
- It is 3 months later and dec.2026-11-19.side-and-level-roles-given-by-six-teams failed for this slice. The likely reason: after a changeset import, `legalAccess.legalSideRoleIds` was empty or held a shared Admin role. Guarded? yes: the rule fails safe on an empty setting, and hp.empty-legal-access-stops-assigning and hp.side-list-holds-shared-roles each owe a proof row.
