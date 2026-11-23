---
slice: slice.legal-activity-legal-intake-change-deal-team
kind: decision-review
round: 2
reviewer: decision-reviewer (fresh agent, S3 step 6 round 2; wrote no decision and no question of this slice)
judged: add9c2f287a9a09532ecabe9a4ee982bed30249b9d78ee82110d8ad41527b48c
status: done
skill_version: git:746d10f0 files:882d9a07
---

# Decision review, round 2: slice.legal-activity-legal-intake-change-deal-team

Outcomes judged: the 5 open one-way questions in questions.md, and the person's book decision dec.2026-10-29.kept-for-ever-and-only-free-text-masked that the history row leans on. The slice wrote no decision page. The v29 run was read at `git show 274b9388:backend/docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts` (removed from the branch by 3053136f; known, not a finding). Round 1 is kept as decisions-review-round-1.md.

| measure | count |
|---|---|
| outcomes checked | 6 |
| reference quotes opened | 14 |
| two-way doors re-tested | 0 |
| pre-mortems written | 6 |

Quotes opened: pm:answers.md "Someone from legal who tags someone outside the deal team gets an alert to add them to the deal team" (q.legal-activity-mention-outside-the-deal-team); pm:answers.md "Lawyer admin and assignee" (q.legal-comment-word-tag-who-is-asked); pm:answers.md "the pop-up is shown to the legal admin, the assignee and the deal team" (q.legal-request-channel-who-sees-the-deal-team-pop-up); pm:answers.md "requester who is a legal team member" (with dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away, whose reason it is); pm:answers.md "carrying the part they play"; pm:answers.md q.obj-lb-request-embedded-people-kept-for-ever; pm:request-2026-11-02-who-may-change-a-request.md "Assigned to >> legal admin only"; v29 "LEGAL_SIDE_T) ? 'legal' : 'business'", "if (op == 'add' && !callerIsAssignee && !callerOnTeam)", "boolean takesAssignee = uid == str(r.assignee)", "can add to the deal team, so nothing was changed"; fe:clavia/intake/RequestPage.tsx "'Only the person this request is assigned to, or a legal requester, can remove people.'"; fe:clavia/intake/dealTeamStep.tsx "const gate = request ? mentionGate(named, request, { legal })"; prd/part-4-requests/legal-activity/take-channel-reply.md legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up. Each is at its file and says what the step citing it says.

## Blind door tests
No rows: the slice has no two-way decision (blind_doors.py has no copies). All 5 questions are one-way; their door tests were re-run against the book. One door cell is wrong but does not change the door (rv2.03).

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.legal-activity-change-deal-team-a-legal-writer-who-may-not-add | missed-reference-page | Fixed: reference is now pm:answers.md "Someone from legal who tags someone outside the deal team gets an alert to add them to the deal team", reference_option is the widen-again option, and differs_from_reference names the four earlier answers and dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away. | yes | fixed |
| rv1.02 | q.legal-activity-change-deal-team-a-legal-writer-who-may-not-add | missing-option | Fixed: option 1 now covers "the step, the Word-tag prompt and the pop-up", and option 4 is the earlier answers' way. (Its scope is a new fault, rv2.01.) | yes | fixed |
| rv1.03 | q.legal-activity-change-deal-team-a-legal-writer-who-may-not-add | weak-proof | Fixed: step 10 now has Amit's comment, Omar's Word tag and a channel reply, and each Then fails on today's build (the step offers Add and post; the Word prompt asks legal admins per legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them; the pop-up shows to the legal admin per legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up). | yes | fixed |
| rv1.04 | q.legal-activity-change-deal-team-whom-a-deal-team-member-may-add | part-way-missed | Fixed: door_tests "people part way: yes, people members have already added since v29 went live on QA keep or lose the request under a narrower option"; step 6 names kept, taken off, or held, with kept recommended if narrowed. (The card does not carry that sub-choice: rv2.02.) | yes | fixed |
| rv1.05 | q.legal-activity-change-deal-team-remove-and-add-words | weak-proof | Fixed: step 10 now checks the Remove item, the Add a stakeholder button and "each refusal of the run returns the PM's words and writes nothing". | yes | fixed |
| rv1.06 | q.legal-activity-change-deal-team-whose-side-an-entry-carries | unclear | Fixed: the third option "the caller's side when one is sent, else the person's side role" is in the options (and in cases.md section 8), and step 10's hand call for Nick with side legal saved as business tells it apart from option 1. | no | fixed |
| rv1.07 | dec.2026-10-29.kept-for-ever-and-only-free-text-masked | unclear | Unchanged: cases.md's history row still cites only this page for "kept for ever"; its masking half is replaced by dec.2026-10-29.nothing-is-masked-access-is-the-protection. The retention half stands, so the copy is right. | no | open |
| rv2.01 | q.legal-activity-change-deal-team-a-legal-writer-who-may-not-add | missing-option | Option 1 (recommended) offers the step, the Word-tag prompt and the pop-up "only to people who may add". Under dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away a non-legal deal-team member may add, so option 1 as worded also shows them the pop-up and the Word prompt. That reverses dec.2026-11-21.only-legal-acts-on-the-deal-team-pop-up (legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up: "shall not show it to a deal-team member who is no[t legal]") and pm:answers.md "Lawyer admin and assignee", while hard-parts.md hp.non-legal-member-refused-elsewhere sends exactly that half out of slice to slice.legal-activity-legal-intake-add-note-deal-team-tags. differs_from_reference does not name dec.2026-11-21.only-legal-acts-on-the-deal-team-pop-up, and step 10 tests only Amit. A PM "yes" would decide the other slice's question unseen. Needed: option 1 scoped to legal people who may add (the assignee and the legal members of the deal team), with non-legal members left to the other slice, or the reversal named in differs_from_reference and a Then for a non-legal member. | yes | open |
| rv2.02 | q.legal-activity-change-deal-team-whom-a-deal-team-member-may-add | unclear | Step 6 says what happens to people already added "is part of the PM's answer", but the ask and options do not carry it, so a PM answering on a card who picks option 2 or 3 leaves it unsaid. Not blocking: the recommended option keeps them all, and step 6 names "kept as they are" as the default if narrowed. | no | open |
| rv2.03 | q.legal-activity-change-deal-team-whom-a-deal-team-member-may-add | unclear | door_tests "stored data: no, the entry keeps its shape", but step 7 says "Option 3 would need a waiting state, a new stored value". The cell should be yes; the door is one-way already, so it changes nothing. | no | open |
| rv2.04 | q.legal-activity-change-deal-team-whose-side-an-entry-carries | unclear | The options block now has three options, but step 5 still lists two ("1. The added person's own side role ... 2. The side the caller gives") and step 7 says "under both options". The PM reading the page sees two. Not blocking: the card carries three. | no | open |

## Pre-mortems
- It is 3 months later and q.legal-activity-change-deal-team-a-legal-writer-who-may-not-add failed. The likely reason: the PM said yes to option 1, the build showed the channel pop-up and the Word prompt to sales deal-team members too, undoing the PM's 2026-11-21 "only legal acts on the pop-up" answer nobody named on this card. Guarded? no (rv2.01).
- It is 3 months later and q.legal-activity-change-deal-team-whom-a-deal-team-member-may-add failed. The likely reason: the PM narrowed whom a member may add on the card, and nobody recorded what happens to outsiders already added, so they kept reading the deal. Guarded? partly: step 6 names the choice and a default; the card does not ask it (rv2.02).
- It is 3 months later and q.legal-activity-change-deal-team-the-assignee-takes-themselves-off failed. The likely reason: requests sat unassigned after assignees took themselves off. Guarded? yes: the ask states the lock and the proof checks the Unassigned view lists the request.
- It is 3 months later and q.legal-activity-change-deal-team-whose-side-an-entry-carries failed. The likely reason: entries saved before the answer keep the other side, so the thread labels the same kind of person two ways. Guarded? yes: step 7 says entries already saved keep their side and a move is its own question.
- It is 3 months later and q.legal-activity-change-deal-team-remove-and-add-words failed. The likely reason: one of the three word sets kept old words. Guarded? yes: step 10 now checks all three.
- It is 3 months later and dec.2026-10-29.kept-for-ever-and-only-free-text-masked failed for this slice. The likely reason: a removed person asks to have their name taken off the "removed <name>" thread line. Guarded? yes: the PM accepted the wider exposure (q.obj-lb-request-embedded-people-kept-for-ever), and this slice writes the same line as before.

## Open findings
| finding | what | why left open |
| --- | --- | --- |
| rv2.01 | Option 1 (recommended) offers the step, the Word-tag prompt and the pop-up "only to people who may add". Under dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away a non-legal deal-team member may add, so option 1 as worded also shows them the pop-up and the Word prompt. That reverses dec.2026-11-21.only-legal-acts-on-the-deal-team-pop-up (legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up: "shall not show it to a deal-team member who is no[t legal]") and pm:answers.md "Lawyer admin and assignee", while hard-parts.md hp.non-legal-member-refused-elsewhere sends exactly that half out of slice to slice.legal-activity-legal-intake-add-note-deal-team-tags. differs_from_reference does not name dec.2026-11-21.only-legal-acts-on-the-deal-team-pop-up, and step 10 tests only Amit. A PM "yes" would decide the other slice's question unseen. Needed: option 1 scoped to legal people who may add (the assignee and the legal members of the deal team), with non-legal members left to the other slice, or the reversal named in differs_from_reference and a Then for a non-legal member. | round 2 was the last round; the PM should see that option 1 of q.legal-activity-change-deal-team-a-legal-writer-who-may-not-add would also offer the pop-up and Word prompt to non-legal deal-team members, reversing dec.2026-11-21.only-legal-acts-on-the-deal-team-pop-up, a case this slice sends to slice.legal-activity-legal-intake-add-note-deal-team-tags |
