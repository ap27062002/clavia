# gap-confirmer-intake-seeded-2

List: prd-work/gaps/todo/intake-seeded-2.json (22 seeded rows, all legal-activity).
Code read today (2026-11-03): Add Note version 5, Update Field version 11, Change Deal Team version 0, app/src.

Result: 10 confirmed, 12 dropped, 0 added. No one-way-door row.

## Fixed since the finding (dropped)
- Update Field version 11 now has: Done is the end, one rung per stage move, a stale-move refusal, the assignee or legal admin gate, and a side kept only while Waiting.
- The app's Delete no longer sends the soft-delete flag.
- Add Note version 5 has no member gate, so the deal team may post (f.the-deal-team-cannot-post-on-a-request-it-is-on is closed).
- The newest exports are no longer older than the member change.

## Seeded twice (one kept, one dropped as the same)
- seed:legal-activity-a-deal-team-entry-dec-2026-10 kept; seed:legal-activity-a-deal-team-entry-legal-activity-legal dropped.
- seed:legal-activity-the-requester-view-s-dec-2026-11 kept; seed:legal-activity-the-requester-view-s-legal-activity-r dropped.
- seed:legal-activity-no-reply-path-exists-legal-activity-legal kept; seed:legal-activity-no-reply-path-exists-legal-activity-r dropped.

## Pairs with part-4-requests candidates
- None found. No candidate in prd-work/gaps/todo/part-4-requests-*.json has the same book id as a confirmed row here.

## Book work
- q.legal-activity-update-field-silent-changes is answered ("yes, both should write a line"), but
  legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line is still a
  today rule with no decided rule beside it. A decided rule should carry the answer.
- legal-activity.r.a-request-delete-takes-the-whole-thread says "no automation on disk deletes an
  activity line at all". A delete automation now exists (fe:data/intakeActions.ts). Someone should
  check if it takes the thread, and fix the sentence. That belongs to the legal-request.delete agent.
- legal-activity.r.the-thread-must-page-to-its-end says the thread is met. It is met on the request
  page and the requester view, but not on the contract detail page (fe:clavia/requests/RequestDetailPage.tsx),
  which reads only the newest 50 lines. That screen is in part-7-contracts; the row is placed on the
  part-4 rule because the rule lives there.
- msg and via: both questions were answered as the developers' call with no target, so no rule exists
  for the code to break. If the team wants a target, it is book work.

## Notes on single rows
- seed:legal-activity-add-a-stakeholder-fails: the proof is a run refused on orbit UAT on 2026-10-31.
  The code cannot show platform permissions. Change Deal Team is still version 0 and still uses the
  Fetch User step, so I kept it. A person should retry it on UAT before a ticket.
- seed:legal-activity-legal-activity-mentions-is: kind changed to privacy. The fix needs a stored
  shape change on legal_activity (drop and add the field), which is a one-way door for whoever builds it.

## Ids I could not place
- None.
