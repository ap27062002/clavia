---
slice: slice.legal-request-assign-picker
kind: decision-review
round: 2
reviewer: decision-reviewer, round 2 of the second review (fresh agent; wrote no decision and no question of this slice)
judged: d3ca5a302361f8fe643ddbc97617acffa0d58bbf76233059000818958a6d5631
status: done
---

# Decision review, round 2: slice.legal-request-assign-picker

| measure | count |
|---|---|
| outcomes checked | 4 |
| reference quotes opened | 10 |
| two-way doors re-tested | 0 |
| pre-mortems written | 4 |

Outcomes checked: questions.md (one question, q.legal-request-assign-old-non-legal-owners, revised
after round 1), the person's book decision it reuses (dec.2026-10-29.only-the-legal-side-may-be-given-a-request),
and the two book decisions the slice relies on (dec.2026-11-02.who-may-change-a-request,
dec.2026-11-19.side-and-level-roles-given-by-six-teams; R9 lists none). The slice still has no decision
page of its own: blind_doors.py wrote 0 copies, so no two-way door is left to re-test. check.py (not
--final) had 0 blocking lines before this pass.

Quotes opened, each found word for word: pm:answers.md "any member on the legal side, and the picker
offers nobody else" (row q.obj-lb-request-assign-who-may-be-picked, Apoorva Ankit, 2026-10-29);
be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json "!(isAssignee || legalAdmin)";
fe:clavia/intake/assigneeRows.ts "on: p.id === assigneeId" (line 36) and "!legal.some((p) => p.id ===
rule.assign_to)" (line 56); dec.2026-10-29 "A request sitting with somebody who cannot work it";
be:docs/access-rollout/ledger.json Update Field v34 "a second fetch_users_roles step reads the new
assignee's roles"; legal-repository-document.r.no-owner-without-a-legal-assignee (read in full, see
rv2.08); legal-request.r.the-assignee-and-legal-admins-send-and-manage and
legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email (both on
legal-request/00-about.md, a page in the question's `read`); be:docs/access-rollout/before/6addd56ffabd1f57db884308_v36.ts
(Legal Intake | Signing) "(meId && str(r.assignee) == meId)".

Round 1 re-checked against the question as it reads now:
- rv1.01 fixed: the new first option, now recommended, keeps the name and refuses status, done and due
  while the owner is off the side.
- rv1.02 fixed: the ask names "A routing rule can also be owned by somebody off the Legal side", the
  recommended and keep-as-built options say what the picker shows for it, step 6 and step 10 cover it,
  and cases.md row legal-activity.legal-intake-update-field.k.holder-off-the-legal-side names it.
- rv1.03 fixed: that cases.md row now names "held by a lawyer who later leaves the side" and "what the
  picker shows".
- rv1.04 open (unclear): step 2 still has no count; R4 still lists the question.
- rv1.05 open (unclear): step 4 still proves today from the v33 copy; no v34 export is in the repo.
- rv1.06 fixed: step 6 names the document ripple and step 10 says what happens on the plain keep and
  clear options. But the words step 6 uses for the ripple are wrong (rv2.08), and step 10 is still
  mixed (rv2.09).

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

No two-way decision in this slice (blind_doors.py wrote 0 copies), so no blind row. The one open
question is one-way and stays so.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.legal-request-assign-old-non-legal-owners | missing-option | no option kept the off-side owner's name while stopping their rights. Now the first, recommended option: "keep the owner's name but refuse their status, done and due changes while they are off the side" | yes | fixed |
| rv1.02 | q.legal-request-assign-old-non-legal-owners | part-way-missed | routing rules owned off the side were not named. Now named in the ask, in two options, in step 6 ("A routing rule owned off the side suggests nobody either way"), in step 10 (RR-1) and in the cases.md row | yes | fixed |
| rv1.03 | q.legal-request-assign-old-non-legal-owners | unclear | the cases.md row reason now names later leavers and "what the picker shows" | no | fixed |
| rv1.04 | q.legal-request-assign-old-non-legal-owners | unclear | step 2 still says "not counted yet"; check.py R4 still lists the question. Neither the number of requests held off the side nor the number of routing rules owned off the side is on the card | no | open |
| rv1.05 | q.legal-request-assign-old-non-legal-owners | unclear | step 4 still quotes the v33 copy; QA runs v34 (ledger.json, deployed #26), and no v34 export is in backend/entities. The ledger says v34 only adds the new-assignee roles read, so the claim very likely holds | no | open |
| rv1.06 | q.legal-request-assign-old-non-legal-owners | unclear | step 6 now names legal-repository-document.r.no-owner-without-a-legal-assignee, and step 10 now says what the plain keep and clear options do | no | fixed |
| rv2.07 | q.legal-request-assign-old-non-legal-owners | part-way-missed | the ask and step 4 say the off-side owner keeps only status, done and due ("as the assignee they may still change its status, mark it done and move its due date"), and the recommended option stops only those three. But the request's assignee also holds the signature rights: legal-request.r.the-assignee-and-legal-admins-send-and-manage "let the request's assignee and the legal admins — and nobody else — press Send, and the same circle Remind a signer, Change a signer and Void an envelope". The code does this with no side test: be:docs/access-rollout/before/6addd56ffabd1f57db884308_v36.ts "(meId && str(r.assignee) == meId)". And legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email keeps emailing them. So under the recommended option, a requester or a lawyer who has left the side and still holds a request can still send a contract for signature, change a signer or void an envelope, and gets every signing email. The question's own "sends to real people: no" and "law or privacy: no" do not see this. The ask, step 4, step 6 and the recommended option must name the signature rights and signing emails, or say why they stay | yes | open |
| rv2.08 | q.legal-request-assign-old-non-legal-owners | quote-does-not-say-it | step 6: "a Clavia document that lands on such a request gets no owner until a Legal-side person holds it (legal-repository-document.r.no-owner-without-a-legal-assignee)". The rule says the opposite: "leave the document's owner empty for good, so only Legal Admins are its Editors". Its agreed proof checks "after None <tag> is assigned to actor.lawyer, None MSA <tag>'s owner is still blank" (prd/proofs.md, proof.repository-clavia-a-document-with-no-legal-assignee-has-no-owner). The PM is told a later hand-on fixes the document owner, and it does not. That makes waiting to hand on look cheaper than it is | yes | open |
| rv2.09 | q.legal-request-assign-old-non-legal-owners | unclear | step 10 tests only a status change. The recommended option also refuses done and due, and covers a lawyer who later leaves the side, so a build that refuses only status passes. Also, its first Then ("the header still names Rhea, the picker shows Rhea at the top marked not on the legal side") is true only for the recommended and keep-at-top options. It is false for keep as built (the picker shows nobody) and for clear (the header reads Unassigned). Acceptable while the proof row waits for the answer, but write-proofs must add done, due and a later leaver | no | open |

## Pre-mortems
- It is 3 months later and q.legal-request-assign-old-non-legal-owners failed. The likely reason: the PM picked the recommended option. Status, done and due were refused for off-side owners, but a requester who was given a request before LB-995 voided its envelope or sent the wrong draft for signature, because the signature rights also belong to "the request's assignee" with no side test, and they kept getting the signing emails. Or the PM waited to hand those requests on, thinking a later hand-on gives the landed documents an owner, and those documents stayed ownerless for good. Guarded? no (rv2.07, rv2.08).
- It is 3 months later and dec.2026-10-29.only-the-legal-side-may-be-given-a-request failed. The likely reason: a request was given to a requester by name only, through a direct call, which Update Field still stores without the side test. Guarded? partly: hp.name-only-assign-untested is sent to slice.legal-request-name-only-assign-gate, and the picker and v34 refuse an off-side user id.
- It is 3 months later and dec.2026-11-02.who-may-change-a-request failed. The likely reason: a lawyer who is not a legal admin unassigned a request through a direct call to Change Deal Team. Guarded? partly: the screen greys that Remove (0d237816), and the direct-call path is sent to slice.legal-request-deal-team-unassign-gate.
- It is 3 months later and dec.2026-11-19.side-and-level-roles-given-by-six-teams failed for this slice. The likely reason: after a changeset import, `legalAccess.legalSideRoleIds` was empty or held a shared Admin role. Guarded? yes: the rule fails safe on an empty setting, and hp.empty-legal-access-stops-assigning and hp.side-list-holds-shared-roles each owe a proof row.

## Open findings
| finding | what | why left open |
| --- | --- | --- |
| rv2.07 | the ask and step 4 say the off-side owner keeps only status, done and due ("as the assignee they may still change its status, mark it done and move its due date"), and the recommended option stops only those three. But the request's assignee also holds the signature rights: legal-request.r.the-assignee-and-legal-admins-send-and-manage "let the request's assignee and the legal admins — and nobody else — press Send, and the same circle Remind a signer, Change a signer and Void an envelope". The code does this with no side test: be:docs/access-rollout/before/6addd56ffabd1f57db884308_v36.ts "(meId && str(r.assignee) == meId)". And legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email keeps emailing them. So under the recommended option, a requester or a lawyer who has left the side and still holds a request can still send a contract for signature, change a signer or void an envelope, and gets every signing email. The question's own "sends to real people: no" and "law or privacy: no" do not see this. The ask, step 4, step 6 and the recommended option must name the signature rights and signing emails, or say why they stay | after round 2 the question now names the signing rights and signing emails, its door tests say yes for sends and law, and the recommended option stops both; the PM's answer closes it |
| rv2.08 | step 6: "a Clavia document that lands on such a request gets no owner until a Legal-side person holds it (legal-repository-document.r.no-owner-without-a-legal-assignee)". The rule says the opposite: "leave the document's owner empty for good, so only Legal Admins are its Editors". Its agreed proof checks "after None <tag> is assigned to actor.lawyer, None MSA <tag>'s owner is still blank" (prd/proofs.md, proof.repository-clavia-a-document-with-no-legal-assignee-has-no-owner). The PM is told a later hand-on fixes the document owner, and it does not. That makes waiting to hand on look cheaper than it is | after round 2 step 6 now says the document's owner stays empty for good and a later hand-on does not fill it, as the rule and its agreed proof say |
