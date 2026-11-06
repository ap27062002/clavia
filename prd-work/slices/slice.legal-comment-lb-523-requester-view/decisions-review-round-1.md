---
slice: slice.legal-comment-lb-523-requester-view
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent; wrote no decision and no question of this slice)
judged: ee3611c3aff13d82cf2e753530ee48568350a977c2758c65d7f9f281cbf0697e
status: done
---

# Decision review, round 1: slice.legal-comment-lb-523-requester-view

| measure | count |
|---|---|
| outcomes checked | 2 |
| reference quotes opened | 6 |
| two-way doors re-tested | 0 |
| pre-mortems written | 2 |

Outcomes: q.legal-comment-a-non-legal-assignee-may-reply and q.legal-comment-a-doc-comment-tag-outside-the-deal-team. The slice has no decision page and `blind-doors/` is empty, so there is no two-way door to re-test blind. I re-ran the 7 door tests on both questions myself: each has at least one `yes` (law or privacy, permissions, people part way), so one-way is right for both.

Quotes opened: pm:request-2026-11-07-lb-523-requester-view.md line 15 "when a non legal signed person is tagged / assigned they are not yet able to respond" (says it); pm:answers.md:187 "Someone from legal who tags someone outside the deal team gets an alert to add them to the deal team" (says it; given to the activity-note question, as step 3 reads it); be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json node `n_9x041` filter `properties_mentions_userId` "Only the threads that mention the caller, newest first" (says it); same file node `n_qb0zj` output `allowed` (says it); fe:clavia/intake/RequestPage.tsx:1888 "const gate = mentionGate(named, r, { legal: legalView })" (says it); prd/answers/legal-document-download.md q.legal-document-download-assignee-reads-all (about the request's assignee, as step 4 says).

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

None: the slice has no two-way decision (blind-doors/ is empty).

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.legal-comment-a-non-legal-assignee-may-reply | missed-reference-page | Step 3 says "The PM's ticket words are the only source". But pm:answers.md:185 (q.legal-comment-role-visibility) "all the items they are tagged in on the request as well as comments in the doc" and pm:answers.md:186 (q.legal-activity-messages-column-by-role) already say what a Non-Legal reader sees: only what they are tagged in. The decided rule legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags (prd/part-4-requests/legal-comment/00-about.md:674) says "A mention stays the one mechanism that grants a Non-Legal person sight of a comment". A yes widens a decided rule that the PM set on 2026-11-01. The ask does not tell her this, and step 3 should quote these lines | yes | open |
| rv1.02 | q.legal-comment-a-non-legal-assignee-may-reply | part-way-missed | pm:answers.md:173 "the assignee field is the task: resolving a thread clears legal-comment.f.assignee". With yes, the assignee's sight depends on a field that resolve clears and a reassign changes. So the thread leaves the assignee's view as soon as legal resolves or reassigns it, even while they are writing a reply. Step 6 says "Nothing they already see goes away", which is not true under yes. The question must say whether the assignee keeps the thread after a resolve or a reassign | yes | open |
| rv1.03 | q.legal-comment-a-non-legal-assignee-may-reply | missing-option | One option is left out: assigning a thread to a Non-Legal person also mentions them, so the mention stays the one grant of sight (legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags is kept) and the sight survives a resolve (see rv1.02). Since Change Comment v15 a mention no longer sets the assignee (step 2), so this option is the other half of the same link. It matters because it fixes the reported case without widening a decided privacy rule | yes | open |
| rv1.04 | q.legal-comment-a-non-legal-assignee-may-reply | missing-option | The gated read lets in only legal, the submitter and the deal team (node `n_qb0zj` output `allowed`). So a Non-Legal assignee who is off the deal team still gets "Request not found" under yes. The ask, the options and the step 10 proof cover only Mei, "a Non-Legal deal-team member". The question must say whether yes also opens the request to an assignee off the deal team, or whether it follows q.legal-comment-a-doc-comment-tag-outside-the-deal-team (add them to the deal team first). Without that, the PM's "assigned ... not yet able to respond" stays true for this group | yes | open |
| rv1.05 | q.legal-comment-a-non-legal-assignee-may-reply | unclear | pm:answers.md:185 "A junior non-legal can see only their own messages and comments". With yes, it is not said whether a thread assigned to a Junior Non-Legal counts as "their own". Nothing stores Junior or Senior today (hp.junior-senior-not-built), so this has no effect now | no | open |
| rv1.06 | q.legal-comment-a-doc-comment-tag-outside-the-deal-team | weak-proof | Step 10 checks only Ana's alert and Raj's sight once he is added. The recommended pick also says "a Non-Legal writer cannot tag someone off the deal team". The note rule it copies also says "if Grace declines the add, no tag lands on the line" (legal-activity.legal-intake-add-note.x.a-tag-outside-the-deal-team). The proof has no Then for either case, so a build that skips the Non-Legal refusal or stores the tag after a decline still passes | yes | open |
| rv1.07 | q.legal-comment-a-doc-comment-tag-outside-the-deal-team | unclear | The `reference:` line is `pm:answers.md "Someone from legal ..."` with no line number. The house form is `pm:answers.md:<line>`; the line is 187. Step 3 already cites pm:answers.md:187 | no | open |

## Pre-mortems
- It is 3 months later and q.legal-comment-a-non-legal-assignee-may-reply failed. The likely reason: the PM answered yes, it was built on `assignee`, and assignees then complained that threads "vanished" when legal resolved or reassigned them. Assignees off the deal team still got "Request not found". A privacy review also flagged that yes overrode the decided "a mention is the one grant of sight" rule without saying so. Does the outcome guard against it? no (rv1.01, rv1.02, rv1.04).
- It is 3 months later and q.legal-comment-a-doc-comment-tag-outside-the-deal-team failed. The likely reason: the comment composer got the legal alert, but the Non-Legal refusal and the "declined, so no tag lands" half were never built, because no proof asked for them. A Non-Legal replier's tag of someone off the deal team was stored and reached nobody, as before. Does the outcome guard against it? no (rv1.06).
