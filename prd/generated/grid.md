---
id: book.gen-grid
kind: generated
title: Grid
status: generated
---

# Grid

Made by `build.py`. Do not edit by hand.

Required pairs: 36. Full grid (every action x every link of its thing, in or out): 119 pairs, 98 not answered anywhere. The full grid is only counted.

| action | link, state or kind | why required | answer |
|---|---|---|---|
| legal-request.delete | legal-activity.l.request | end-of-life, link in | cascade legal-request.delete.r.takes-the-thread |
| legal-request.delete | legal-comment.l.request | end-of-life, link in | cascade legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract |
| legal-request.delete | legal-document.l.request | end-of-life, link in | cascade legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract |
| obj-lb-request.delete | obj-lb-request-activity.l.request | end-of-life, link in | cascade obj-lb-request.delete.r.takes-the-thread |
| legal-activity.legal-intake-add-note | legal-activity.l.request | touches | keep legal-activity.legal-intake-add-note.r.a-note-or-a-reply |
| legal-activity.legal-intake-change-deal-team | legal-activity.l.request | touches | keep legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once |
| legal-activity.legal-intake-change-deal-team | legal-request.l.assignee | touches | clear legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns |
| legal-activity.legal-intake-change-deal-team | legal-request.l.deal-team-member | touches | keep legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once |
| legal-activity.legal-intake-update-field | legal-activity.l.request | touches | keep legal-activity.legal-intake-update-field.r.one-named-field-and-a-line |
| legal-activity.legal-intake-update-field | legal-request.l.assignee | touches | keep legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name |
| legal-activity.legal-intake-update-field | legal-request.l.followers | touches | keep legal-activity.legal-intake-update-field.r.followers-is-the-whole-list |
| legal-intake-settings.legal-intake-create-request | legal-activity.l.request | touches | keep legal-intake-settings.legal-intake-create-request.r.writes-two-lines |
| legal-intake-settings.legal-intake-create-request | legal-request.l.templates | touches | keep legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path |
| legal-request.delete | legal-activity.l.request | touches | cascade legal-request.delete.r.takes-the-thread |
| legal-request.delete | legal-comment.l.request | touches | cascade legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract |
| legal-request.delete | legal-document.l.request | touches | cascade legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract |
| legal-request.legal-intake-update-draft | legal-request.l.draft-case | touches | keep legal-request.legal-intake-update-draft.r.one-draft-per-chat |
| legal-request.legal-intake-update-draft | legal-request.l.templates | touches | keep legal-request.legal-intake-update-draft.r.stores-the-facts-and-what-is-missing |
| obj-lb-request-activity.lb-intake-post-activity | obj-lb-request-activity.l.request | touches | keep obj-lb-request-activity.lb-intake-post-activity.r.writes-one-row |
| obj-lb-request-activity.lb-intake-post-activity | obj-lb-request-activity.l.who | touches | copy obj-lb-request-activity.lb-intake-post-activity.r.author-is-the-signed-in-member |
| obj-lb-request.assign | obj-lb-request.l.assignee | touches | new-for-all obj-lb-request.assign.r.points-it-at-the-person-picked |
| obj-lb-request.delete | obj-lb-request-activity.l.request | touches | cascade obj-lb-request.delete.r.takes-the-thread |
| obj-lb-request.lb-intake-check-details | obj-lb-request.l.deal | touches | keep obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.counterparty | touches | keep n/a: the counterparty row itself is not touched |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.deal | touches | keep n/a: the deal row itself is not touched |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.submitter | touches | keep n/a: the member row itself is not touched |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.thread | touches | keep n/a: the thread lives in the channel, not in this app |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.thread-message | touches | keep n/a: the message lives in the channel, not in this app |
| obj-lb-request.lb-intake-route-request | obj-lb-request.l.assignee | touches | new-for-all obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins |
| obj-lb-request.lb-intake-route-request | obj-lb-request.l.deal | touches | keep obj-lb-request.lb-intake-route-request.r.deal-value-needs-a-deal |
| obj-lb-request.lb-intake-route-request | obj-lb-request.l.rule | touches | new-for-all obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer |
| legal-activity.legal-intake-update-field | legal-request.s.waiting-on-counterparty | part-way | clear legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-activity.legal-intake-update-field | legal-request.s.waiting-on-legal | part-way | clear legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-activity.legal-intake-update-field | legal-request.s.waiting-on-requester | part-way | clear legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| obj-lb-request.lb-intake-change-status | obj-lb-request.s.waiting-for-legal | part-way | clear obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |
| obj-lb-request.lb-intake-change-status | obj-lb-request.s.waiting-for-requester | part-way | clear obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |
