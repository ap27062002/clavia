---
id: book.gen-points-at-me
kind: generated
title: Points at me
status: generated
---

# Points at me

Made by `build.py`. Do not edit by hand.

For each thing: every link that points at it, what each end-of-life action does to that link, and every action row that reaches people in its part-way states.

## obj-lb-request
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| obj-lb-request-activity.l.request | obj-lb-request-activity | id only | cascade obj-lb-request.delete.r.takes-the-thread | n/a: a request has no archive and no archived state; it is moved to Done instead | n/a: requests are never merged; no inventory action merges one |

Actions that reach people in this thing's part-way states:

| part-way row | answer | rule |
|---|---|---|
| obj-lb-request.lb-intake-change-status~obj-lb-request.s.waiting-for-legal | clear | obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |
| obj-lb-request.lb-intake-change-status~obj-lb-request.s.waiting-for-requester | clear | obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |

## obj-lb-request-activity
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| obj-lb-request.delete~obj-lb-request-activity.l.request | cascade | obj-lb-request.delete.r.takes-the-thread |
