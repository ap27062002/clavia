---
id: service-hub-message
kind: thing
title: Chat message
part: part-1-chat
features: []
stored_as: service_hub_message
parent: none
held_by: []
runs: no
status: planned
old_ids: []
---

# Chat message

## 1. What it is
One message in a platform chat case. The app does not define the record: it belongs to the platform's chat, and `Legal Intake | Before Turn` reads it before the assistant answers (be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_0.json:390 "service_hub_message"). This page is planned so that a link can name it; nothing in the app writes a message, and the Chat part is not written.

<!-- made by build.py: start. Do not edit by hand. -->

## Points at me (made by the script)

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| obj-lb-request.l.thread-message | [obj-lb-request](../../part-4-requests/obj-lb-request/00-about.md) | id only | unknown q.intake-thread-ref-target | unknown q.intake-thread-ref-target | unknown q.intake-thread-ref-target |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (obj-lb-request). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| obj-lb-request.lb-intake-create-request (Submit a request) | obj-lb-request.l.thread-message | keep | nothing of this app is written: the message handle is stored on the request as it was given | n/a: the message lives in the channel, not in this app | [open](../../answers/obj-lb-request-lb-intake-create-request.md) |
| obj-lb-request.lb-intake-change-status (Move a request's status or stage) | obj-lb-request.s.waiting-for-legal | clear | legal is shown as the side being waited on, and the mark is cleared when the status leaves Waiting | obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side | [open](../../answers/obj-lb-request-lb-intake-change-status.md) |
| obj-lb-request.lb-intake-change-status (Move a request's status or stage) | obj-lb-request.s.waiting-for-requester | clear | the person who asked is put into the wait when the move names them, and taken out of it when the status leaves Waiting; their own view of the request changes with it | obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side | [open](../../answers/obj-lb-request-lb-intake-change-status.md) |

<!-- made by build.py: end -->
