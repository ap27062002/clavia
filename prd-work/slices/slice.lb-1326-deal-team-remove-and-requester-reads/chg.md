---
id: chg.2026-11-30.lb-1326-deal-team-remove-and-requester-reads
kind: change
title: Only the assignee or a legal requester removes from a deal team, removing the assignee clears the stored name, and a deal-team member reads legal's reply (LB-1326, LB-1337, LB-1161, LB-1291)
slice: slice.lb-1326-deal-team-remove-and-requester-reads
status: open
---

# Only the assignee or a legal requester removes from a deal team, removing the assignee clears the stored name, and a deal-team member reads legal's reply

## 1. Why
The automated QA run of 2026-11-28 filed four tickets against two Legal Intake automations on QA:
- LB-1326, LB-1337: `Legal Intake | Change Deal Team` let a Legal Admin who was neither assignee nor requester, and a lawyer on the team who did not own the request, take somebody off a deal team. The book rule was right (decided 2026-11-23 from PM answers); the code ran one legal-side test for add and remove. Code error.
- LB-1161: the same run cleared the assignee key and left `assigneeName` when the assignee was taken off. The book said "clears the request's assignee" and not that the stored name goes with it, so the case was the only statement of it. Code error, with a book row made more exact.
- LB-1291: `Legal Intake | List Activity (gated)` let a deal-team member in but asked for the requester's rows only for the person who asked. The book (PM) says a member reads the requester's side as freely as the person who asked. Code error.

Engineering (Harshal Kotti) decided each one on its ticket on 2026-11-30 and built and deployed them on QA the same day. This change records those decisions in the book; the book found LB-1326, LB-1337 and LB-1291, and LB-1161 was found by the QA case.

## 2. Rows

```change
id: chg.2026-11-30.lb-1326-deal-team-remove-and-requester-reads
why: Change Deal Team v44 lets only the assignee or a legal requester remove and clears the stored assignee name with the key; List Activity (gated) v32 gives a deal-team member the requester's rows
decisions: [dec.2026-11-30.only-the-assignee-or-a-legal-requester-removes, dec.2026-11-30.removing-the-assignee-clears-the-stored-name, dec.2026-11-30.a-deal-team-member-reads-the-requesters-rows]
added: [proof.lb1326-only-the-assignee-or-a-legal-requester-removes, proof.lb1291-a-deal-team-member-reads-legals-reply]
changed: [legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes, legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns, legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own, legal-activity.legal-intake-change-deal-team~legal-request.l.assignee]
removed: []
```

| id | added, changed or removed | what |
|---|---|---|
| legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes | changed | removal half built (v44 quotes); add half and requester guard still not built, so it stays decided |
| legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | changed | clears the stored key and the stored name; decision dec.2026-11-30.removing-the-assignee-clears-the-stored-name |
| legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own | changed | read half built (List Activity (gated) v32 quote) |
| legal-activity.legal-intake-change-deal-team~legal-request.l.assignee | changed | ripple says the name is cleared too |
| proof.lb1326-only-the-assignee-or-a-legal-requester-removes, proof.lb1291-a-deal-team-member-reads-legals-reply | added | draft proof rows |
