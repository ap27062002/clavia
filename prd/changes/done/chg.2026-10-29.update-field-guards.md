---
id: chg.2026-10-29.update-field-guards
kind: change
title: Update Field holds the decided status, stage and waiting rules, and refuses a change made from a stale copy
status: open
---

# Update Field holds the decided status, stage and waiting rules, and refuses a change made from a stale copy

## 1. Why

LB-88 and LB-127. Both land on `Legal Intake | Update Field` (6adca4097922217b4163b717), deployed as
definition 3, and on the Intake screens.

**The server (LB-88).** The rules the PM decided for status and stage moves had no code. The run now
refuses any move off Done, Cancelled included; moves a stage one rung forward or back and never off the
last rung; refuses a side to wait on unless the request is Waiting; and, when a request leaves Waiting,
clears whichever side was stored and writes a second line saying who is no longer waited on
(dec.2026-10-29.leaving-waiting-clears-any-side). A caller may send `expected`, the status, stage or
follower list it saw, and the run refuses when the stored value differs. Separately, it reads the
request again just before the write and refuses when the status, stage, side or followers moved since
its first read.

**The screens (LB-88, LB-127).** The status menu sends `expected` and, for a move back (to New, or to
In progress from a later stage), asks first. A done request's status button does not open. Follow sends
the list it saw, so a stale follow is refused rather than dropping someone
(dec.2026-10-29.a-stale-write-is-refused). Every Intake control that writes runs one call at a time and
drops a second press (dec.2026-10-29.one-call-at-a-time-per-control).

**What this note does not change.** Clavia moving the status when it starts work
(…r.clavia-moves-it-when-it-starts-work) is not built: the moment Clavia starts is in the assistant's
tools, which the agent team owns (LB-68). The In progress mapping is the book's: Drafting, Negotiation
and Out for signature show as In progress, and In progress is sent as Drafting. No screen moves a stage
or names a side on its own, and the book names no such control, so those two rules hold at the server
only. The clear-finish-time branch named on the removed `obj-lb-request.lb-intake-change-status` page
has no counterpart in `Legal Intake | Update Field`: legal_request has no finish time, so there is no
branch to remove.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.legal-intake-update-field | changed | part-4-requests/legal-activity/legal-intake-update-field.md | §1 names `expected` and the second read; ripple rows for a wait on legal and on the other side are now clear; the two busy and stale cases name their decisions; q.legal-activity-update-field-other-waits answered |
| legal-activity.legal-intake-update-field.r.a-status-may-follow-any-other-but-done-is-closed | changed | part-4-requests/legal-activity/legal-intake-update-field.md | a move to the status the request already has is refused |
| legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step | changed | part-4-requests/legal-activity/legal-intake-update-field.md | leaving Waiting clears any side; the stage no longer takes any rung |
| legal-activity.legal-intake-update-field.r.followers-is-the-whole-list | changed | part-4-requests/legal-activity/legal-intake-update-field.md | a list sent with the list the caller saw is refused when the stored one changed |
| legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it | changed | part-4-requests/legal-activity/legal-intake-update-field.md | "Today" says what the run and the status menu do; code sources added. Still `decided` |
| legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-at-a-time | changed | part-4-requests/legal-activity/legal-intake-update-field.md | "Today" sentence and code sources. Still `decided` |
| legal-activity.legal-intake-update-field.r.a-move-backwards-warns-first | changed | part-4-requests/legal-activity/legal-intake-update-field.md | "Today" sentence and screen sources. Still `decided` |
| legal-activity.legal-intake-update-field.r.a-side-needs-the-waiting-status | changed | part-4-requests/legal-activity/legal-intake-update-field.md | "Today" sentence and code source. Still `decided` |
| legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | changed | part-4-requests/legal-activity/legal-intake-update-field.md | "Today" sentence and code source. Still `decided` |
| legal-activity.legal-intake-update-field.r.done-is-the-end | changed | part-4-requests/legal-activity/legal-intake-update-field.md | "Today" sentence and code sources. Still `decided` |
| legal-activity.legal-intake-update-field.r.cancelled-from-open-only | changed | part-4-requests/legal-activity/legal-intake-update-field.md | "Today" sentence and code source. Still `decided` |
| legal-activity.legal-intake-update-field.r.the-assignee-moves-it-by-hand | changed | part-4-requests/legal-activity/legal-intake-update-field.md | "Today" sentence: nothing else moves the status |
| legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work | changed | part-4-requests/legal-activity/legal-intake-update-field.md | says why it is not built here |
| legal-request.s.done | changed | part-4-requests/legal-request/00-about.md | Update Field now refuses every move off Done |
| q.obj-lb-request-input-while-a-call-runs | changed | part-4-requests/obj-lb-request/00-about.md | answered by dec.2026-10-29.one-call-at-a-time-per-control; two stale code quotes kept as plain words |
| q.obj-lb-request-another-writer-changes-it-while-open | changed | part-4-requests/obj-lb-request/00-about.md | answered by dec.2026-10-29.a-stale-write-is-refused |
| q.obj-lb-request-activity-input-while-a-call-runs | changed | part-4-requests/obj-lb-request-activity/00-about.md | answered by dec.2026-10-29.one-call-at-a-time-per-control |

## 3. New and changed rows in full

The rows are written in full on their pages; this note lists them by id. The proof is
`tests/automations/6adca4097922217b4163b717.json`, 19 rows run by `run_tests.py`. The first 16 were
written before the build: on definition 1, 6 pass and 10 fail. Three more came from the fresh review
(u17-u19); u19 failed on definition 2. On definition 3, now deployed, all 19 pass.

```change
id: chg.2026-10-29.update-field-guards
why: LB-88 built the decided status, stage and waiting rules into Legal Intake | Update Field; LB-127 gave every Intake control one answer to a second press and made the server refuse a change made from a stale copy
decisions: [dec.2026-10-27.pm-is-the-reference, dec.2026-10-29.one-call-at-a-time-per-control, dec.2026-10-29.a-stale-write-is-refused, dec.2026-10-29.leaving-waiting-clears-any-side]
added: []
changed: [legal-activity.legal-intake-update-field, legal-activity.legal-intake-update-field.r.a-status-may-follow-any-other-but-done-is-closed, legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step, legal-activity.legal-intake-update-field.r.followers-is-the-whole-list, legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it, legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-at-a-time, legal-activity.legal-intake-update-field.r.a-move-backwards-warns-first, legal-activity.legal-intake-update-field.r.a-side-needs-the-waiting-status, legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries, legal-activity.legal-intake-update-field.r.done-is-the-end, legal-activity.legal-intake-update-field.r.cancelled-from-open-only, legal-activity.legal-intake-update-field.r.the-assignee-moves-it-by-hand, legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work, legal-request.s.done]
removed: []
```
