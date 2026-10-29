---
id: book.gen-points-at-me
kind: generated
title: Points at me
status: generated
---

# Points at me

Made by `build.py`. Do not edit by hand.

For each thing: every link that points at it, what each end-of-life action does to that link, and every action row that reaches people in its part-way states.

## legal-activity
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-intake-settings.legal-intake-create-request~legal-activity.l.request | keep | legal-intake-settings.legal-intake-create-request.r.writes-two-lines |
| legal-request.delete~legal-activity.l.request | cascade | legal-request.delete.r.takes-the-thread |

## legal-comment
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-request.delete~legal-comment.l.request | cascade | legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract |

## legal-document
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| legal-comment.l.document | legal-comment | id only | n/a: no automation in the export deletes a document; taking one off sets its `removed` flag and keeps the row | n/a: a document has no archived state | n/a: documents are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-request.delete~legal-document.l.request | cascade | legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract |

## legal-intake-settings
None.

## legal-request
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| legal-activity.l.request | legal-activity | id only | cascade legal-request.delete.r.takes-the-thread | n/a: a request has no archived state | n/a: requests are never merged |
| legal-comment.l.request | legal-comment | id only | cascade legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract | n/a: a request has no archived state | n/a: requests are never merged |
| legal-document.l.request | legal-document | id only | cascade legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract | n/a: a request has no archived state | n/a: requests are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-activity.legal-intake-change-deal-team~legal-request.l.assignee | clear | legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns |
| legal-activity.legal-intake-change-deal-team~legal-request.l.deal-team-member | keep | legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once |
| legal-activity.legal-intake-update-field~legal-request.l.assignee | keep | legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name |
| legal-activity.legal-intake-update-field~legal-request.l.followers | keep | legal-activity.legal-intake-update-field.r.followers-is-the-whole-list |
| legal-intake-settings.legal-intake-create-request~legal-request.l.templates | keep | legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path |

Actions that reach people in this thing's part-way states:

| part-way row | answer | rule |
|---|---|---|
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-counterparty | clear | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-legal | clear | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-requester | clear | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |

## legal-template
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| legal-request.l.templates | legal-request | id only | n/a: no automation deletes a template; the one that touches the table only lists it | n/a: a template has no archived state; `live` false is the nearest, and nothing sets it | n/a: templates are never merged |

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

## service-hub-message
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| obj-lb-request.l.thread-message | obj-lb-request | id only | unknown q.intake-thread-ref-target | unknown q.intake-thread-ref-target | unknown q.intake-thread-ref-target |
