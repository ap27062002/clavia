---
slice: slice.legal-request-assign-picker
round: 1
status: done
checked: [obj-lb-request.assign~obj-lb-request.l.assignee, legal-activity.legal-intake-update-field~legal-request.l.assignee, legal-activity.legal-intake-update-field.k.holder-off-the-legal-side, legal-activity.legal-intake-update-field~legal-activity.l.who, legal-activity.legal-intake-change-deal-team.k.assignee-under-another-name]
skill_version: git:746d10f0 files:882d9a07
---

# Case review: slice.legal-request-assign-picker, round 1

Rows checked: 5. One-way rows checked: 3 of 3. Section 1 has no `no one is part way through` line.
Sample: 14 other rows in file order from section 3 to section 7; numbers 5
(legal-activity.legal-intake-update-field~legal-activity.l.who) and 10
(legal-activity.legal-intake-change-deal-team.k.assignee-under-another-name). Rows read outside the
sample while checking brothers: k.side-read-answers-empty, k.side-changes-while-menu-open,
k.more-than-200-users, k.picker-and-server-disagree.

What held:
- obj-lb-request.assign~obj-lb-request.l.assignee: the pointer only moves to a Legal-side user or is
  cleared; the name-only path unsets the handle (`unset('assignee'); set('assigneeName', ...)` in the
  v33 copy), so it never points at somebody off the side. Decision dec.2026-10-29 is agreed,
  decided_by Apoorva Ankit.
- legal-activity.legal-intake-update-field~legal-request.l.assignee: the v34 behaviour is read from the
  ledger entry and its test runs (three ids refused, two saved); the v34 export is not in the repo,
  which hp.export-older-than-qa already turns into a proof, so it is not a case fault.
- legal-activity.legal-intake-update-field~legal-activity.l.who: the v33 run copies `who` into each
  line and v34 adds only the assignee roles read; a refused pick writes no line.
- legal-activity.legal-intake-change-deal-team.k.assignee-under-another-name: HEAD's RequestPage
  drops any deal-team entry whose `user_id` equals `assignee_user_id`, and `teamRemove` greys the
  assignee row's Remove unless `canAssign`.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-activity.legal-intake-update-field.k.holder-off-the-legal-side | unclear | be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json "!(isAssignee || legalAdmin)" - a kept owner off the Legal side still passes the assignee gate, so they can change the status, mark it done and move the due date; the row's reason and q.legal-request-assign-old-non-legal-owners speak only of the picker and the header, so the PM is not told that the kept owner keeps working rights. Answer `keep` and door `one-way` hold; the question text should say this. | no | open |
| r1.02 | legal-activity.legal-intake-update-field.k.picker-and-server-disagree | unclear | be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json "app-7d0745e1e831" - outside sample. The reason says both gates read `legalAccess.legalSideRoleIds` from the settings row, which is true, but the role read's app id differs: the browser uses the build's `VITE_APPLICATION_ID`, the run uses the settings row's `legalAccess.applicationId` with a shipped fallback. Answer `block` holds (the server is the last gate, and the QA proof guards the drift); the reason should name the app id as a second place they can disagree. | no | open |
