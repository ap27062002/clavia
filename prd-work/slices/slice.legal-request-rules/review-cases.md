---
slice: slice.legal-request-rules
round: 2
status: done
checked: [legal-activity.legal-intake-change-deal-team~legal-activity.history.thread, legal-document.update.k.a-draft-is-read-by, legal-activity.legal-intake-change-deal-team~legal-activity.l.request, legal-activity.legal-intake-change-deal-team~legal-request.l.deal-team-member, legal-activity.legal-intake-change-deal-team~legal-request.l.assignee, legal-document.update.k.ungated-reads-follow-the-rule]
skill_version: git:746d10f0 files:882d9a07
---

# Review of cases: slice.legal-request-rules

Rows checked: 6 (one-way rows checked: 2; round 1 sample kept, and the one row the decider changed re-read). The section 4 line says no one is part way through, so no part-way rows to check.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-document.update.k.ungated-reads-follow-the-rule | should-be-unknown | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json "(isDraft ? (legal \|\| mine) : (seesAll \|\| mine \|\| team))" | yes | fixed |

## Notes
- r1.01 fixed: the row now says a draft through the three ungated reads is not decided here and waits on q.legal-request-who-reads-a-draft. That question now names Get Request (not gated), Request Summary and Refresh Summary and has an option for them (be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_16.json "isDraft ? (legal \|\| mine) : (seesAll \|\| mine \|\| team))" still holds in the code). The submitted-request answer new-for-all applies the decided level rule (dec.2026-11-23.a-level-narrows-which-requests-a-person-reads), so two-way holds for the row.
- One-way rows re-read: the history row and the draft row are one-way, each with its question, and hold.
- The deal team and assignee ripple rows and the request link row were re-read and still hold.
