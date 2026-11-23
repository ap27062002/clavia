# gap-confirmer-lb1021-p4 notes

Code judged: Legal Intake | Change Deal Team, 6add009bf14ba609d4f885d9 v27 (highest saved), and app/src/clavia/intake/RequestPage.tsx on origin/main.

## Rows
- rule-differs:...r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes: confirmed, kind changed to access. One gate (assignee OR Legal side role) for add and remove (code lines 77-79); no submitter is read anywhere in the run. Severity left normal: every wrong call can be undone (re-add, re-remove). A reviewer may argue privacy, since a legal person not on the request can add anybody and so give them read of the request; I kept normal because the target also lets any deal-team member add anybody.
- rule-differs:...t.remove: confirmed. Assignee row Remove gated by canAssign and runs Update Field assign(r, null); tooltip names the admin gate.

## Book work
- The automation's own comment cites legal-activity.legal-intake-change-deal-team.r.only-legal-and-the-assignee-may-change-it, a rule id the book no longer has (the 2026-10-27 rule was withdrawn by dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away). The fix should rename the citation. The run's refusal words ("Only legal or the person this request is assigned to can change the deal team") will also need rewriting.
- The action page front matter `who_may: [actor.lawyer, actor.legal-admin]` no longer matches the decided rule (assignee / deal team add; assignee / legal requester remove; a legal admin as such is neither).
- The page's closing paragraph says "today anybody who can reach the run can remove anybody" (f.change-deal-team-has-no-caller-test). That is stale: v27 has a caller test (assignee or Legal side). The finding should be updated.
- The remove-tooltip row (t.remove) cites rule r.removing-the-assignee-unassigns; its gate fault really belongs to r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes. Kept on its own id.

## Other gaps seen, not added (outside this run's one rule)
- legal-activity.legal-intake-change-deal-team.r.a-removal-takes-the-request-away (decided, book says not built, f.2026-11-23-a-deal-team-removal-leaves-the-request-readable): needs the request read gates, not this automation. Not judged here.
- Other add starters (dealTeamStep.tsx addThenSend, wordTagPrompt.tsx add) call the same run and inherit the same gate; no separate row.

## Ids not placed
None.
