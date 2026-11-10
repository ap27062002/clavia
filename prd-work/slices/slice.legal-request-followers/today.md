---
slice: slice.legal-request-followers
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb337
made_at: 2026-11-11T05:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: a request keeps two lists of people, and Update Field could still write the second one

The book was read as it is on `origin/main` (12858b89), before PR #291's book change. The code was
read on the PR branch, where `Legal Intake | Update Field` is version 12; version 11, which had the
`followers` case, is gone from disk because the PR replaced it.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| seed:legal-request-legal-request-keeps-the | rule-differs | legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | on main, Update Field v11 had a followers case that replaced the whole list, and the app's type listed followers as a field to set; on the PR branch v12 refuses it like any name it does not know (t.01), and the type no longer lists it (t.02) |

Seeds given to find_touched.py: legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both, legal-activity.legal-intake-update-field.r.followers-is-the-whole-list, legal-request.f.followers.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| kind.legal-request-handling.ai | part-4-requests/kinds-legal-request-handling.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-handling.ai-then-lawyer | part-4-requests/kinds-legal-request-handling.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-handling.lawyer | part-4-requests/kinds-legal-request-handling.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-paper.ours | part-4-requests/kinds-legal-request-paper.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-paper.theirs | part-4-requests/kinds-legal-request-paper.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-pipe.advice | part-4-requests/kinds-legal-request-pipe.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-pipe.draft | part-4-requests/kinds-legal-request-pipe.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-pipe.notice | part-4-requests/kinds-legal-request-pipe.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-pipe.review | part-4-requests/kinds-legal-request-pipe.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-pipe.sign | part-4-requests/kinds-legal-request-pipe.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-source.chat | part-4-requests/kinds-legal-request-source.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-source.form | part-4-requests/kinds-legal-request-source.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-source.gmail | part-4-requests/kinds-legal-request-source.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-source.jira | part-4-requests/kinds-legal-request-source.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-source.manual | part-4-requests/kinds-legal-request-source.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-source.outlook | part-4-requests/kinds-legal-request-source.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-source.salesforce | part-4-requests/kinds-legal-request-source.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-source.servicenow | part-4-requests/kinds-legal-request-source.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-source.slack | part-4-requests/kinds-legal-request-source.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-source.teams | part-4-requests/kinds-legal-request-source.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-type.advice | part-4-requests/kinds-legal-request-type.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-type.contract-review | part-4-requests/kinds-legal-request-type.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-type.drafting | part-4-requests/kinds-legal-request-type.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-type.nda | part-4-requests/kinds-legal-request-type.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-type.privacy | part-4-requests/kinds-legal-request-type.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-type.signature | part-4-requests/kinds-legal-request-type.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-type.termination | part-4-requests/kinds-legal-request-type.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-waiting-on.counterparty | part-4-requests/kinds-legal-request-waiting-on.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-waiting-on.legal | part-4-requests/kinds-legal-request-waiting-on.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| kind.legal-request-waiting-on.requester | part-4-requests/kinds-legal-request-waiting-on.md | not touched | a kind the run reads or sets; followers is none of them | n/a: the change takes out the followers case only |
| legal-activity | part-4-requests/legal-activity/00-about.md | reads | thing of the seed action | t.01 |
| legal-activity.c.requester-may-see | part-4-requests/legal-activity/00-about.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.history.thread | part-4-requests/legal-activity/00-about.md | reads | the run's history; refusing followers writes no line, as any refusal | t.01 |
| legal-activity.keep.with-request | part-4-requests/legal-activity/00-about.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.l.contract | part-4-requests/legal-activity/00-about.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.l.document | part-4-requests/legal-activity/00-about.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.l.request | part-4-requests/legal-activity/00-about.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.l.who | part-4-requests/legal-activity/00-about.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field | part-4-requests/legal-activity/legal-intake-update-field.md | changes | seed action; its front matter loses the followers field and link and gains `contact`, the field it takes and did not list | t.01, t.03 |
| legal-activity.legal-intake-update-field.k.call-fails | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.k.changed-while-open | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.k.copy | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.k.input-while-busy | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.k.outside | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.k.part-done | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.k.same-time | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.k.time | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.k.who-may | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.a-move-backwards-warns-first | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.a-move-into-done-masks-nothing | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.a-move-to-cancelled-or-signed-is-not-offered-an-undo | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request | part-4-requests/legal-activity/legal-intake-update-field.md | reads | a followers call now ends here: refused, nothing written, the request read back | t.01 |
| legal-activity.legal-intake-update-field.r.a-side-needs-the-waiting-status | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-at-a-time | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.a-status-may-follow-any-other-but-done-is-closed | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.a-type-change-leaves-the-request-on-the-old-ladder | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.any-signed-in-user-may-change | part-4-requests/legal-activity/legal-intake-update-field.md | reads | who may call the run is unchanged; a followers call is refused for everyone | t.01 |
| legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.cancelled-from-open-only | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other | part-4-requests/legal-activity/legal-intake-update-field.md | changes | the count of names the run knows: no followers, and contact counted | t.01, t.03 |
| legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.done-is-the-end | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.done-with-unsigned-documents-is-refused | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.followers-is-the-whole-list | part-4-requests/legal-activity/legal-intake-update-field.md | changes | seed; the run no longer takes the field, so the rule is removed and kept for its history | t.01, t.08 |
| legal-activity.legal-intake-update-field.r.following-puts-the-person-on-the-list | part-4-requests/legal-activity/legal-intake-update-field.md | reads | an older Follow rule; following is the deal team now (t.05), nothing here changes | t.05 |
| legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line | part-4-requests/legal-activity/legal-intake-update-field.md | changes | two of the twenty fields write no line; the count changes with t.03 | t.03 |
| legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it | part-4-requests/legal-activity/legal-intake-update-field.md | reads | the stale-write rule; its text no longer names a follower list, and the dead list check of t.08 sits in the same step | t.08 |
| legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.the-assignee-moves-it-by-hand | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.r.the-status-map-holds-seven-of-the-eight-stored-values | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.t.follow | part-4-requests/legal-activity/legal-intake-update-field.md | reads | the Follow words of the removed controls; no screen shows them | t.02 |
| legal-activity.legal-intake-update-field.t.row-mark-completed | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.t.row-reopen | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.t.status-option | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field.t.status-option-cancelled | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row of the run for another field or step | n/a: the change takes out the followers case only |
| legal-activity.legal-intake-update-field~legal-activity.l.request | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a ripple or part-way row of the run for another link or state | n/a: the followers case was not part of it |
| legal-activity.legal-intake-update-field~legal-activity.l.who | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a ripple or part-way row of the run for another link or state | n/a: the followers case was not part of it |
| legal-activity.legal-intake-update-field~legal-request.l.assignee | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a ripple or part-way row of the run for another link or state | n/a: the followers case was not part of it |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a ripple or part-way row of the run for another link or state | n/a: the followers case was not part of it |
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-counterparty | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a ripple or part-way row of the run for another link or state | n/a: the followers case was not part of it |
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-legal | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a ripple or part-way row of the run for another link or state | n/a: the followers case was not part of it |
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-requester | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a ripple or part-way row of the run for another link or state | n/a: the followers case was not part of it |
| legal-request | part-4-requests/legal-request/00-about.md | reads | thing of the seed rule and field | t.05, t.07 |
| legal-request.f.followers | part-4-requests/legal-request/00-about.md | changes | seed; still stored, and nothing writes it now | t.01, t.02, t.07 |
| legal-request.history.activity | part-4-requests/legal-request/00-about.md | reads | the request's history; a refused followers call adds no row | t.01 |
| legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | part-4-requests/legal-request/00-about.md | changes | seed and gap row; its note says the last write path of the second list is gone (the rule's words stay) | t.01, t.05, t.06 |
| screen.intake-list.assignee-option | screens/part-4-requests.md | not touched | a control that calls the run for another field | n/a: it never sends followers |
| screen.intake-list.due-button | screens/part-4-requests.md | not touched | a control that calls the run for another field | n/a: it never sends followers |
| screen.intake-list.row-follow | screens/part-4-requests.md | reads | the Follow item LB-90 took out; nothing on screen calls the field | t.02 |
| screen.intake-list.row-mark-completed | screens/part-4-requests.md | not touched | a control that calls the run for another field | n/a: it never sends followers |
| screen.intake-list.row-reopen | screens/part-4-requests.md | not touched | a control that calls the run for another field | n/a: it never sends followers |
| screen.intake-list.status-option | screens/part-4-requests.md | not touched | a control that calls the run for another field | n/a: it never sends followers |
| screen.request-page.assignee-option | screens/part-4-requests.md | not touched | a control that calls the run for another field | n/a: it never sends followers |
| screen.request-page.follow | screens/part-4-requests.md | reads | the Follow button LB-90 took out; nothing on screen calls the field | t.02 |
| screen.request-page.more-mark-completed | screens/part-4-requests.md | not touched | a control that calls the run for another field | n/a: it never sends followers |
| screen.request-page.more-message | screens/part-4-requests.md | not touched | a control that calls the run for another field | n/a: it never sends followers |
| screen.request-page.remove-stakeholder | screens/part-4-requests.md | not touched | a control that calls the run for another field | n/a: it never sends followers |
| screen.request-page.status-option-cancelled | screens/part-4-requests.md | not touched | a control that calls the run for another field | n/a: it never sends followers |
| legal-request.f.pipe | part-4-requests/legal-request/00-about.md | changes | added by reader: says how many fields the run can set | t.03 |
| legal-request.f.main-document-id | part-4-requests/legal-request/00-about.md | changes | added by reader: says it is one of the fields the run can set | t.03 |
| legal-request.f.contact | part-4-requests/legal-request/00-about.md | reads | added by reader: the field the run takes that its description leaves out | t.03 |
| legal-request.f.deal-team | part-4-requests/legal-request/00-about.md | reads | added by reader: the one list of people, written by Change Deal Team | t.05, t.06 |
| legal-request.l.followers | part-4-requests/legal-request/00-about.md | reads | added by reader: the link the run no longer touches | t.01 |
| legal-activity.legal-intake-change-deal-team | part-4-requests/legal-activity/legal-intake-change-deal-team.md | reads | added by reader: the only write path of the people on a request | t.05 |
| legal-activity.legal-intake-update-field.x.follow-adds-tom | part-4-requests/legal-activity/legal-intake-update-field.md | changes | added by reader: the removed rule's example now shows the refusal | t.01 |
| q.legal-activity-update-field-silent-changes | part-4-requests/legal-activity/legal-intake-update-field.md | changes | added by reader: its ask counts the fields that write a line | t.03 |
| kind.legal-activity-ev.field | part-4-requests/kinds-legal-activity-ev.md | changes | added by reader: its source quoted the v11 followers line | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_activity_1.json | 1 | 1 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | yes | Legal Intake \| Create Request: every new request starts with an empty followers list |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json | 11 | 12 | no | skipped: an older saved version; the highest is read where it matters |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | yes | Legal Intake \| Update Field v12: the field switch, its default refusal, the contact case and the dead follower check |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json | 16 | 30 | no | skipped: an older saved version; the highest is read where it matters |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_5.json | 5 | 7 | no | skipped: an older saved version; the highest is read where it matters |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json | 0 | 6 | no | skipped: an older saved version; the highest is read where it matters |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | yes | Legal Intake \| Change Deal Team: adds or removes one person on dealTeam |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json | 16 | 16 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_9.json | 9 | 16 | no | skipped: an older saved version; the highest is read where it matters |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_0.json | 0 | 0 | no | skipped: writes legal_intake_settings, which a seed or called automation reads (inventory version 0), and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 3); names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: writes legal_intake_settings, legal_request, which a seed or called automation reads (inventory version 7); names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 3), and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 4); names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 5); names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 1); names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_1.json | 1 | 2 | no | skipped: an older saved version; the highest is read where it matters |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_6.json | 6 | 10 | no | skipped: an older saved version; the highest is read where it matters |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 5); names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json | 12 | 12 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_5.json | 5 | 12 | no | skipped: an older saved version; the highest is read where it matters |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json | 3 | 3 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: names table legal_activity, and sets no follower field or line |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: names table legal_activity, and sets no follower field or line |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: names table legal_activity, and sets no follower field or line |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: names table legal_activity, and sets no follower field or line |
| fe:data/automationTypes.ts | n/a | n/a | yes | the app's field names and input type for Update Field |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_activity, and sets no follower field or line |
| fe:data/callables.ts | n/a | n/a | yes | the app's wrapper names for the automations; nothing sends followers |
| fe:data/contracts.ts | n/a | n/a | no | skipped: names table legal_activity, and sets no follower field or line |
| fe:data/intakeRecords.ts | n/a | n/a | yes | the Following view's filter on dealTeam, and the followers read type |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: names table legal_activity, and sets no follower field or line |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | yes | added by reader: Legal Intake \| Update Draft starts a draft with an empty followers list |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | yes | added by reader: Legal Intake \| List Requests, whose following view still filters on followers |
| fe:data/intakeActions.ts | n/a | n/a | yes | added by reader: the Change Deal Team wrapper and its comment |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Update Field v12 has no `followers` case: a grep of the file for `case 'followers'` finds nothing, so `field: followers` falls to the default of the field switch, which refuses it with "field followers cannot be changed here" and stores nothing. | legal-activity.legal-intake-update-field.r.followers-is-the-whole-list | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "default: errors << 'field ' + field + ' cannot be changed here'" | no |
| t.02 | The app's field type for Update Field no longer lists `followers`, so no app code can send it; the `followers` read type stays because the column is still stored. | legal-request.f.followers | fe:data/automationTypes.ts "export type LegalUpdateFieldName =" · fe:data/intakeRecords.ts "followers?: string[]" | yes |
| t.03 | The run's field switch has twenty cases. Its input description lists nineteen names; the twentieth, `contact`, who signs for the other side, is taken and writes a field line but is not in that list. | legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "case 'contact':" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "act('set who signs for them to '" | no |
| t.04 | The book's count of the fields the run takes comes from that description, so on main it said twenty (with followers, without contact); with followers gone and contact counted it is still twenty. | legal-request.f.pipe | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "case 'removed':" | no |
| t.05 | Change Deal Team takes one person and an op, add or remove, and is the one writer of the people on a request. | legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json "Map person = [userId: uid" · be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json "op == 'remove'" | yes |
| t.06 | The app's Following view filters on the deal team, not on followers. | legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | fe:data/intakeRecords.ts "property: 'properties.dealTeam.userId'" | yes |
| t.07 | The `followers` column is still stored: Create Request and Update Draft start every request with an empty list, and nothing else writes it. | legal-request.f.followers | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "followers: [], linkedTo: []" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json "followers: [], linkedTo: []" | yes |
| t.08 | Version 12 still has a stale-write check that compares follower lists. No case takes the field any more, so the check can never run. | none | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "if (field == 'followers' &&" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names legal_activity's `ref.docId` and `who.userId`; neither holds a follower, and `followers[]` is a list of platform user keys on the request with no JSON path of its own | 0 |
| used-by | grep for `followers` and `properties_followers` in app/src and backend/entities at the highest versions: Create Request, Update Draft, Update Field and List Requests | 1 |
| history | the followers case wrote a `field` line "changed who follows this"; v12 writes none, and the old lines stay on the thread | 0 |
| timer | none: no timer reads or writes followers | 0 |
| shared-code | Update Field is one run for every field; taking one case out leaves the other cases and the shared default as they were | 0 |
| copy | Create Request and Update Draft copy an empty list onto each new request (t.07); nothing copies a list from another request | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | Legal Intake \| List Requests v0 | legal-request followers | `followers[]` (the json paths `ref.docId` and `who.userId` hold no follower) | its `following` view filters on followers, which nothing writes, so a caller of it would see an empty Following list; nothing in app/src calls it | legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json "case 'following':  filters << [property: 'properties_followers'" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-activity.legal-intake-update-field.r.followers-is-the-whole-list | the follower list is replaced whole, and a stale list is refused | v12 refuses the field outright and stores nothing | wrong-fact |
| d.02 | t.03 | legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other | the run knows twenty names, followers among them | the run knows twenty names, `contact` among them and followers not | wrong-fact |
| d.03 | t.04 | legal-request.f.pipe | twenty fields, quoting the v11 list with followers | the v12 list has no followers, and contact is a twentieth | version-stale |
| d.04 | t.08 | none | nothing about the dead follower check | v12 keeps a follower-list check that never runs | missing-in-book |

## 7. Already true?
Answer: no
- On main the run still took followers and replaced the list whole (d.01). On the PR branch it refuses it (t.01), the app type drops it (t.02), and the deal team is the one list (t.05, t.06); the book changes with it.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open. Whether the stored `followers` column and the values in it are dropped is not open here:
q.legal-request-follower-is-the-stakeholder (answered, one-way) settles that the two lists are "a
duplication for the developers to close", and the PR closes it by taking out the last write path
(t.01, t.07). Dropping the stored values would delete data, which that answer does not name, so
decide-cases takes it as a hard part.
