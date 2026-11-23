---
id: hard-parts.slice.legal-activity-legal-intake-change-deal-team
kind: hard-parts
slice: slice.legal-activity-legal-intake-change-deal-team
change: chg.2026-11-24.change-deal-team-caller-test
status: done
skill_version: git:746d10f0 files:882d9a07
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-activity-legal-intake-change-deal-team/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-activity-legal-intake-change-deal-team

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 10 |
| code | the code of the touched actions, at the newest version | finders/code.md | 9 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 5 |
| findings | the findings file of bugs already written down | finders/findings.md | 9 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.requester-kept-by-email | the never-remove-the-requester test cannot match a requester kept by email only | the guard is new in v29; the user lookup reads no email, so on a Slack or email request the requester can be removed unless their username is that email | code.1, findings.9 | be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "if (op == 'remove' && isRequester(uid, [u.email, u.username]))" | legal-activity.legal-intake-change-deal-team.k.a-requester-kept-by-email; proof: a requester kept by email only is refused removal whoever calls | kept |
| hp.screen-and-run-read-legal-access-differently | the screen counts a legal requester by any Legal side role, the run also needs all five legalAccess lists filled | with one list empty the screen offers Remove and the run refuses it, so the person is told yes then no | code.2 | be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "ACCESS_SET_T = !LEGAL_SIDE_T.isEmpty()" | proof: with one legalAccess list empty a legal requester sees Remove greyed and the run refuses the same remove | kept |
| hp.repo-export-behind-qa | the repo export of Change Deal Team is v27 while QA runs v29 and the screen assumes v29 | a changeset or re-import from the repo puts the old single test back under the new screen gates | code.3 | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_27.json "boolean callerIsAssignee = meId && meId" | proof: after the release the repo export of Change Deal Team holds the add and remove tests of v29 | kept |
| hp.legal-writer-offered-a-refused-add | the comment step, the Word-tag prompt and the channel pop-up offer the add to legal writers and admins whom v29 refuses | four rules and two PM answers hand the add to legal people off the team; their comment or hand-over is not saved | book.2, code.4, findings.2, reference.3, reference.4 | fe:clavia/intake/dealTeamStep.tsx "const gate = request ? mentionGate(named, request, { legal })" | legal-activity.legal-intake-change-deal-team.k.a-legal-writer-who-may-not-add; q.legal-activity-change-deal-team-a-legal-writer-who-may-not-add | kept |
| hp.non-legal-member-refused-elsewhere | a non-legal deal-team member may add on the Deal Team tab but add-note, a comment thread's hand-over (legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them) and the channel pop-up still refuse them | the same add is allowed in one place and refused in two others | book.3 | legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them | out of slice: slice.legal-activity-legal-intake-add-note-deal-team-tags | kept |
| hp.requester-cannot-add | the person who raised the request may not add unless they also have an entry | the Deal Team tab draws the requester as a team row, yet the add test reads only the assignee and the list, as the decided rule says | book.4, code.5 | be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "if (op == 'add' && !callerIsAssignee && !callerOnTeam)" | proof: a requester with no entry who is not the assignee is refused an add and nothing is written | kept |
| hp.stale-proof-and-who-may | an agreed proof expects a legal admin off the team to add, and who_may still names only lawyer and legal admin | the proofs and the page front matter were written under the 2026-10-27 single test | book.1, book.5 | proof.lb995-a-known-user-joins-the-deal-team-once | proof: the lb995 deal-team proofs are written again for the split test, with the adder the assignee or on the deal team; out of slice: slice.legal-activity-legal-intake-change-deal-team-book-who-may | kept |
| hp.assignee-takes-themselves-off | the assignee may take themselves off, which unassigns the request, although assigning is a legal admin's only | on a request a non-legal person raised nobody may then remove anybody until it is assigned again; the example x.priya-is-taken-off has somebody with no named part remove the assignee | book.6, code.6 | be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "boolean takesAssignee = uid == str(r.assignee)" | legal-activity.legal-intake-change-deal-team.k.the-assignee-takes-themselves-off; q.legal-activity-change-deal-team-the-assignee-takes-themselves-off | kept |
| hp.same-time-loses-a-change | two changes to one deal team at once lose one | the run writes the whole list from its first read; adding is open to more people now; a second add of one person shows as a failure on the tab | book.7, code.7, findings.5 | be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "setValue: team + [person]" | out of slice: slice.legal-activity-legal-intake-change-deal-team-same-time | kept |
| hp.whom-a-member-may-add | adding gives the person added the request to read, and a non-legal deal-team member may now add any user | the split widened who adds without saying whom; that widens who reads | book.8, reference.5 | legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own | legal-activity.legal-intake-change-deal-team.k.whom-a-member-may-add; q.legal-activity-change-deal-team-whom-a-deal-team-member-may-add | kept |
| hp.whose-side | whose side an entry carries: the caller's (book, proof) or the person's side role (code) | the side decides which thread lines read as the requester's side | book.9 | be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "LEGAL_SIDE_T) ? 'legal' : 'business'" | legal-activity.legal-intake-change-deal-team.k.whose-side; q.legal-activity-change-deal-team-whose-side-an-entry-carries | kept |
| hp.removal-does-not-take-the-request-away | a legal-side person taken off keeps reading the request | the gated read lets the whole legal side read every request; that is the reads slice | book.10, code.8, findings.3 | be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_23.json "boolean legal = legalIn == true" | out of slice: slice.legal-request-rules | kept |
| hp.old-rows-keep-assignee-name | requests unassigned by older versions keep assigneeName with no assignee | v29 clears the name only on new removals; old rows fall outside Unassigned and Assigned to; fixing them is a data move | code.9, findings.4 | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_27.json "ups << [actionType: 'UNSET', fieldName: 'properties.assignee']" | out of slice: slice.legal-request-unassigned-name-left | kept |
| hp.three-updates-unproven | removing the assignee now makes three updates in one save, never proven on orbit | the Deal Team tab takes this path for every assignee Remove | findings.1 | findings:before-2026-11-15.md "removing the assignee is unverified" | proof: removing the assignee saves the deal team, clears the assignee and clears assigneeName together | kept |
| hp.word-tag-list-after-removal | a person taken off is not listed again as a Word tag off the team until the file is read again | removals now come from fewer people, and the list lags | findings.6 | findings:before-2026-11-15.md "removed from the deal team after the read" | out of slice: slice.legal-comment-word-tags-and-deal-team | kept |
| hp.title-has-no-source | a deal-team entry's title has no source since member rows stopped being read | one of the slice's gap rows cannot be built without a new answer, which write-prd must ask | findings.7 | findings:before-2026-11-15.md "stopped every read of member rows" | out of slice: slice.legal-activity-legal-intake-change-deal-team-title | kept |
| hp.tooltip-words | the Remove and Add tooltips are the developers' words, and the PM approves them | t.remove shipped before its words were approved | findings.8 | findings:part-4-requests.md "the words are the PM's to approve" | legal-activity.legal-intake-change-deal-team.k.remove-and-add-words; q.legal-activity-change-deal-team-remove-and-add-words | kept |
| hp.pm-answers-pull-apart | an answer of 2026-11-21 says only legal people on the deal team update it, and the add half of the split has no PM answer row of its own | the slice builds the 2026-11-23 split; whether the 2026-11-21 answer is withdrawn is for write-prd to ask | reference.1, reference.2 | pm:answers.md "requester who is a legal team member" | out of slice: slice.legal-activity-legal-intake-change-deal-team-pm-answers | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.whose-side, hp.old-rows-keep-assignee-name, hp.three-updates-unproven, hp.repo-export-behind-qa |
| Scale and read limits | does not apply: v29 reads the request, the user and the settings row by id with limit 1; the scale finder found no limit this change reaches |
| Abuse | hp.whom-a-member-may-add, hp.requester-kept-by-email |
| Who may do it | hp.legal-writer-offered-a-refused-add, hp.non-legal-member-refused-elsewhere, hp.requester-cannot-add, hp.assignee-takes-themselves-off, hp.screen-and-run-read-legal-access-differently, hp.stale-proof-and-who-may, hp.pm-answers-pull-apart |
| How it reaches people | hp.tooltip-words, hp.legal-writer-offered-a-refused-add |
| Links to other things | hp.removal-does-not-take-the-request-away, hp.word-tag-list-after-removal |
| History that must survive a delete | does not apply: the change writes the same team line as before and deletes nothing; the thread row is legal-activity.legal-intake-change-deal-team~legal-activity.history.thread |
| People part way through | does not apply: the action page says the deal team changes nobody's wait, and nothing holds a run between steps |
| Different behaviour per kind | hp.title-has-no-source, hp.whose-side |
| Two things at the same time | hp.same-time-loses-a-change |
| A trigger or timer that runs twice | does not apply: no trigger or timer starts this run; only the four screen controls do |
| Old data and the move to the new rule | hp.old-rows-keep-assignee-name, hp.repo-export-behind-qa |
