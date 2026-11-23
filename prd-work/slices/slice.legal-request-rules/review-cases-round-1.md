---
slice: slice.legal-request-rules
round: 1
status: done
checked: [legal-activity.legal-intake-change-deal-team~legal-activity.history.thread, legal-document.update.k.a-draft-is-read-by, legal-activity.legal-intake-change-deal-team~legal-activity.l.request, legal-activity.legal-intake-change-deal-team~legal-request.l.deal-team-member, legal-activity.legal-intake-change-deal-team~legal-request.l.assignee, legal-document.update.k.ungated-reads-follow-the-rule]
---

# Review of cases: slice.legal-request-rules

Rows checked: 6 (one-way rows checked: 2; sample: row 1 of 4 non-one-way rows, plus the other three read as well). The section 4 line says no one is part way through, so no part-way rows to check.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-document.update.k.ungated-reads-follow-the-rule | should-be-unknown | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json "(isDraft ? (legal \|\| mine) : (seesAll \|\| mine \|\| team))" | yes | open |

## Notes
- r1.01: the row says nothing new is chosen, but the ungated Get Request, Request Summary and Refresh Summary give a draft to the whole legal side. The row's answer new-for-all drops the legal side for a submitted request and is silent on a draft in these three reads. q.legal-request-who-reads-a-draft names only four reads (Get Request gated, List Activity, List Documents, List Comments), so it does not reach these three. The row should be unknown on drafts, or the question must name these three reads.
- Other rows hold. The deal team and assignee ripple rows match List Requests (v22 "properties_dealTeam_userId", "properties_assignee"). The history row is one-way and its question q.obj-lb-request-embedded-people-kept-for-ever is answered in the book. The draft row is correctly unknown and one-way.
