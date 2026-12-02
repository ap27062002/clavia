---
slice: slice.lb-1324-routing-line-stays-on-the-server
kind: decision-review
round: 1
reviewer: lb-build
status: done
---

# Decision review, round 1: slice.lb-1324-routing-line-stays-on-the-server

| measure | count |
|---|---|
| outcomes checked | 2 |
| two-way doors re-tested | 0 |

No new decision. The PM decided that an unmarked row never leaves the server
(pm:answers.md "the read for the requester view asks the server for marked rows only", on
q.obj-lb-request-activity-portal-is-the-only-boundary), and that a reply reaches its writer
(legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names). The change carries out both
and narrows what a reader outside legal is sent; it widens nothing.

## Findings
| id | outcome | kind | evidence | blocking |
|---|---|---|---|---|
| r.01 | an internal Clavia note written for a person outside legal, naming nobody, is no longer sent to them | follows the PM's answer and the add-note rule (a person outside legal whom a note does not name is not shown it) | A: L8 not sent; the requester view never drew it (reachesViewer needs reply_to) | no |
| r.02 | a Non-Legal assignee cannot read the activity at all | pre-existing, out of scope | hp.assignee-not-read | no: listed for the caller |
