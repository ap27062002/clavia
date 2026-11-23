---
slice: slice.legal-request-assign-picker
kind: decision-review
round: 2
reviewer: decision-reviewer, round 2 (fresh agent; wrote no decision and no question of this slice)
judged: a22587b92e81a9fd86ec48cd8a5d7e9d00a86c0d490609a0d1252c153fd8e7c9
status: done
skill_version: git:746d10f0 files:882d9a07
---

# Decision review, round 2: slice.legal-request-assign-picker

| measure | count |
|---|---|
| outcomes checked | 4 |
| reference quotes opened | 12 |
| two-way doors re-tested | 0 |
| pre-mortems written | 4 |

Outcomes checked: questions.md (one question, q.legal-request-assign-old-non-legal-owners, revised after
round 1), the person's book decision it reuses (dec.2026-10-29.only-the-legal-side-may-be-given-a-request),
and the two book decisions the slice relies on (dec.2026-11-02.who-may-change-a-request,
dec.2026-11-19.side-and-level-roles-given-by-six-teams; R9 lists none). No decision page names the slice
(grep of prd/decisions for the slice id: 0 hits), so there is no blind copy and no two-way door to
re-test. blind_doors.py was not run, as asked (it would move this started file into agreed/).

check.py (not --final) had 0 blocking lines before this pass; R4 (no count) is the only report on the
question.

The question's 7 door tests re-run by hand: stored data yes (clear rewrites assignee), people part way
yes, deletes data yes (clear), sends yes (signing emails, bell), money no, law or privacy yes (ESIGN /
eIDAS, GDPR 5(1)(c)/(f)), permissions yes. One-way, as written. Default is wait (D27).

Quotes opened, each found word for word:
pm:answers.md "any member on the legal side, and the picker offers nobody else";
be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json "!(isAssignee || legalAdmin)";
be:docs/access-rollout/before/6addd56ffabd1f57db884308_v36.ts "(meId && str(r.assignee) == meId)";
fe:clavia/intake/assigneeRows.ts "on: p.id === assigneeId" (line 36);
be:docs/access-rollout/ledger.json "a second fetch_users_roles step reads the new assignee's roles" (Update Field, saved v34, deployed #26);
legal-repository-document.r.no-owner-without-a-legal-assignee (prd/part-6-vault);
legal-request.r.the-assignee-and-legal-admins-send-and-manage;
legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email;
legal-email.create.r.who-may and fe:data/members.ts canEmail "if (me.userId && assigneeUserId && me.userId === assigneeUserId) return true" (line 53);
legal-request.lift-out-joined-ask.r.who-may-lift-out "the lawyer the request is assigned to, or a legal admin";
legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up "only to legal, the legal admin, the assignee and the legal members of the deal team";
legal-request.r.who-may-read-a-request (reads are requester, deal team and legal; the assignee is not a read group, and
backend/docs/automations/gated-request-reads.md "A non-legal caller reads a request only when String(RUN.userId) == submitter.userId or is in dealTeam[].userId").

Extra pass-5 check, other assignee rights: fe:data/members.ts asksAboutWordTags already needs isLegalUser
("assignee is asked only while they are on the Legal side"); legal-comment.r.resolving-or-reopening-notifies-author-and-assignee
is about a comment thread's own assignee, not the request's. Neither is a missed right. Reading a request is not an
assignee right (rule and gated reads above), so "every other right a rule gives the assignee" does not take reading
away from an off-side owner who is the requester or on the deal team. The option holds.

Silent claim re-checked: grep of prd-work/pm for "assigned before", "already assigned", "existing owner",
"leaves the legal", "off the legal side", "reassign" finds only comment-thread lines. Silent holds.

Round 1 findings, re-checked against the question as it reads now:
- rv1.01 fixed: the ask names Open in Outlook and lift out and ends "every right a rule gives the assignee"; the
  recommended option and the options list say "none of the assignee's rights or messages while they are off the
  side (status, done, due, signing, Open in Outlook, lift out, signing emails and every other right a rule gives
  the assignee)". The deal-team pop-up is covered by the catch-all. Step 4 still quotes no code for Outlook or lift
  out (rv2.01, non-blocking).
- rv1.02 fixed: the option says "while what they get as the requester stays"; step 8 names the requester rule;
  step 10 says a signing event "emails Rhea only if she is RQ-A's requester".
- rv1.03 fixed: step 8 names GDPR Art. 5(1)(c) and 5(1)(f) and the ESIGN Act and eIDAS, each tied to what the
  keep options leave open. check.py D14 is 0. No option erases personal data (clear keeps a history line), so no
  GDPR erase duty is missed.
- rv1.04, rv1.05: still as they were, known and accepted.
- rv1.06: "at the top" is gone from step 10's first Then. A later leaver and the Outlook and lift-out refusals are
  still not in step 10; still non-blocking, for write-proofs.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

No two-way decision in this slice (no decision page names it), so no blind row. The one open question is
one-way and stays so.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.legal-request-assign-old-non-legal-owners | part-way-missed | round 1: the option refused only status, done, due and signing, while legal-email.create.r.who-may and legal-request.lift-out-joined-ask.r.who-may-lift-out also give the assignee rights. Now questions.md recommended: "none of the assignee's rights or messages while they are off the side (status, done, due, signing, Open in Outlook, lift out, signing emails and every other right a rule gives the assignee)", and the ask lists the same | yes | fixed |
| rv1.02 | q.legal-request-assign-old-non-legal-owners | part-way-missed | round 1: "send them no signing emails" left the requester's own emails (legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email) unsaid. Now questions.md: "while what they get as the requester stays"; step 10: "emails Rhea only if she is RQ-A's requester" | yes | fixed |
| rv1.03 | q.legal-request-assign-old-non-legal-owners | law-missed | round 1: step 8 named no law (D14). Now step 8: "GDPR Art. 5(1)(c) and 5(1)(f) (data minimisation and confidentiality)" and "ESIGN Act and eIDAS (who acted on an envelope)"; check.py D14 0 | yes | fixed |
| rv1.04 | q.legal-request-assign-old-non-legal-owners | unclear | step 2 still has no count; check.py R4 lists the question. Known and accepted: the count needs a tenant read and goes on the card when the PM is asked | no | open |
| rv1.05 | q.legal-request-assign-old-non-legal-owners | unclear | step 4 quotes the v33 copy while QA runs v34 (ledger.json "saved v34, deployed #26"); no v34 export of 6adca4097922217b4163b717 is in the repo. The ledger says v34 only adds the new-assignee roles read and the caller check on the new assignee, so the status, done and due claim very likely holds. Known and accepted | no | open |
| rv1.06 | q.legal-request-assign-old-non-legal-owners | unclear | "at the top" is now gone from step 10. Still: step 10 tests only Rhea (a requester given RQ-A before LB-995) and refuses status, done, due and Send; the recommended option also covers "a lawyer who later leaves the Legal side through their team" and refuses Open in Outlook and Lift out, and no Given or When has those. Fine while the proof row waits for the answer; write-proofs should add a later leaver and the Outlook and Lift out refusals | no | open |
| rv2.01 | q.legal-request-assign-old-non-legal-owners | unclear | the ask says the off-side owner may "draft its email through Open in Outlook, lift lines out into new requests", and that is true today (fe:data/members.ts canEmail line 53 "me.userId === assigneeUserId" with no side test; legal-request.lift-out-joined-ask.r.who-may-lift-out), but step 4 quotes code only for status, done, due and signing, and step 5's first option and step 6 ("can no longer move the request or act on its signing") leave out the catch-all "every other right a rule gives the assignee" that the block's option has. The block, questions.md table and cases.md section 8 agree, so the card the PM sees is right; step 4 and 6 only lag it | no | open |
| rv2.02 | q.legal-request-assign-old-non-legal-owners | unclear | step 10's Given calls Rhea "a requester with no Legal access role" but does not say whether she is RQ-A's own requester, so its signing-email Then ("emails Rhea only if she is RQ-A's requester") has two expected results. Testable either way, but write-proofs should fix one: Rhea as RQ-A's requester (gets the requester emails) and a second off-side owner who is not (gets none) | no | open |

## Pre-mortems
- It is 3 months later and q.legal-request-assign-old-non-legal-owners failed. The likely reason: the PM picked the recommended option, and the build gated status, done, due and signing on the side but missed a right only the catch-all names (the Open in Outlook handoff in canEmail, Lift out, the deal-team pop-up), so an off-side requester who still held a request opened Outlook from it and mailed the draft out. Guarded? yes for the card: the ask and option now name Outlook, lift out and "every other right a rule gives the assignee"; the build side waits on write-proofs adding a row per right (rv1.06, rv2.01, non-blocking).
- It is 3 months later and dec.2026-10-29.only-the-legal-side-may-be-given-a-request failed. The likely reason: a request was given by name only, through a direct call, which Update Field still stores without the side test. Guarded? partly: hp.name-only-assign-untested is sent to slice.legal-request-name-only-assign-gate, and the picker and Update Field v34 refuse an off-side user id.
- It is 3 months later and dec.2026-11-02.who-may-change-a-request failed. The likely reason: a lawyer who is not a legal admin unassigned a request through a direct call to Change Deal Team. Guarded? partly: the screen greys that Remove (0d237816), and the direct-call path is sent to slice.legal-request-deal-team-unassign-gate.
- It is 3 months later and dec.2026-11-19.side-and-level-roles-given-by-six-teams failed for this slice. The likely reason: after a changeset import, `legalAccess.legalSideRoleIds` was empty or held a shared Admin role. Guarded? yes: the rule fails safe on an empty setting, and hp.empty-legal-access-stops-assigning and hp.side-list-holds-shared-roles each owe a proof row.
