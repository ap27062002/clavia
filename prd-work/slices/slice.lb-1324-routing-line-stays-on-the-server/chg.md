---
id: chg.2026-12-01.lb-1324-routing-line-stays-on-the-server
kind: change
title: The routing line never leaves the server for a reader outside legal
slice: slice.lb-1324-routing-line-stays-on-the-server
status: open
---

# The routing line never leaves the server for a reader outside legal

## 1. Why
`Legal Intake | List Activity (gated)` returned to a reader outside legal every line that reader wrote,
or that Clavia wrote for them, whatever its internal mark. The routing line is marked internal and is
saved with the person who asked as its writer (or as the person Clavia wrote it for), so their own
read carried it (Atlas LB-1324, QA case qa.api.intake-triage.requester-activity-read-holds-no-internal-routing-line).
The PM decided the requester view's read asks the server for marked rows only
(pm:answers.md "the read for the requester view asks the server for marked rows only"). The rule now says
the line is not sent outside legal, and the automation follows it: an internal line a reader outside
legal wrote comes back only when it is their reply under a line, which
legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names keeps for its writer. No app code changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.r.the-routing-line-is-kept-and-not-shown | changed | part-4-requests/legal-activity/00-about.md | the sentence gains: the line is never sent to a reader outside legal; sources gain the PM answer and the v35 export; why: rule-differs:legal-activity.r.the-routing-line-is-kept-and-not-shown.lb-1324, d.01, t.01 |
| legal-activity.x.the-routing-line-never-reaches-the-person-who-asked | added | part-4-requests/legal-activity/00-about.md | the example of the read for the person who asked and for legal; why: d.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1324-routing-line-stays-on-the-server
why: the requester's activity read carried the routing line marked internal; the rule now says it never leaves the server for a reader outside legal, and the automation follows it
decisions: []
added: [legal-activity.x.the-routing-line-never-reaches-the-person-who-asked]
changed: [legal-activity.r.the-routing-line-is-kept-and-not-shown]
removed: []
```

### part-4-requests/legal-activity/00-about.md, 9. Always-true rules

#### legal-activity.r.the-routing-line-is-kept-and-not-shown · The routing step's line is kept on the record and left off the timeline
**While** Part 1 ships with the routing rules switched off, **the system shall** keep the line the routing step writes at submit (routed this request, or could not route this request) on the request's record and **shall not** show it on the request page's Activity tab; a line a person's own Assign writes is still shown. **The system shall not** send that line, which is marked internal, to any reader outside legal — the person who asked included, though the line is saved with them as its writer or as the person Clavia wrote it for — so it never leaves the server for them.

```example
id: legal-activity.x.the-routing-line-never-reaches-the-person-who-asked
rules: [legal-activity.r.the-routing-line-is-kept-and-not-shown]
case: not-allowed
states: []
given:
  - Priya, who holds no Legal access role, submitted RQ-1950 with no routing rule switched on, and its record holds the routing line "could not route this request", marked internal, written by Clavia for Priya
  - Grace, a lawyer, wrote an internal note on RQ-1950 that names Priya, and Priya replied under it
when: Priya opens RQ-1950 in the requester view, and Grace opens it on the request page
then:
  - the read Priya's page makes returns her submitted line, her reply and Grace's note that names her, and no routing line
  - read back: the stored thread of RQ-1950 still holds the routing line
  - the read Grace's page makes returns every line of RQ-1950, the routing line included, and her Activity tab still does not show it
proof: none
```
