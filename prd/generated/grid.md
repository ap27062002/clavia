---
id: book.gen-grid
kind: generated
title: Grid
status: generated
---

# Grid

Made by `build.py`. Do not edit by hand.

Required pairs: 32. Full grid (every action x every link of its thing, in or out): 110 pairs, 89 not answered anywhere. The full grid is only counted.

| action | link, state or kind | why required | answer |
|---|---|---|---|
| chat-thread.remove | chat-turn.l.artifact-thread | end-of-life, link in | cascade chat-thread.remove.r.takes-its-turns |
| obj-lb-request.delete | obj-lb-request-activity.l.request | end-of-life, link in | cascade obj-lb-request.delete.r.takes-the-thread |
| canvas.close | canvas.l.playbook | touches | clear canvas.close.r.closing-records-nothing-and-asks-nothing |
| canvas.close | canvas.l.request-draft | touches | clear canvas.close.r.closing-records-nothing-and-asks-nothing |
| canvas.open-playbook | canvas.l.playbook | touches | keep canvas.r.the-frame-never-checks-what-it-points-at |
| canvas.open-request | canvas.l.request-draft | touches | keep canvas.r.the-frame-never-checks-what-it-points-at |
| canvas.set-version | canvas.l.playbook | touches | keep canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it |
| chat-thread.playbook-thread | chat-thread.l.playbook | touches | new-for-all chat-thread.playbook-thread.r.one-conversation-for-each-playbook |
| chat-thread.remove | chat-turn.l.artifact-thread | touches | cascade chat-thread.remove.r.takes-its-turns |
| chat-thread.request-thread | chat-thread.l.draft | touches | new-for-all chat-thread.request-thread.r.the-draft-comes-first-and-names-the-conversation |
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
| chat-thread.ask | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.playbook-thread | chat-turn.s.running | part-way | keep n/a: the existing conversation is returned before anything is written, and no turn of any conversation is read |
| chat-thread.remove | chat-turn.s.running | part-way | cascade chat-thread.remove.r.takes-its-turns |
| chat-thread.rename | chat-turn.s.running | part-way | keep n/a: the write replaces one piece of text on the conversation and leaves the turn list as the same list |
| chat-thread.request-thread | chat-turn.s.running | part-way | keep n/a: this action puts a finished reply in a new conversation and reads no turn of any other |
| chat-thread.seed | chat-turn.s.running | part-way | keep n/a: the write puts a whole conversation in front of the list and reads no turn of any other; the conversation it adds carries no running flag on any turn |
| chat-thread.start | chat-turn.s.running | part-way | keep n/a: nothing in this action reads or writes another conversation's turns; the write it makes puts a conversation in front of the list and touches no turn in any other |
| obj-lb-request.lb-intake-change-status | obj-lb-request.s.waiting-for-legal | part-way | clear obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |
| obj-lb-request.lb-intake-change-status | obj-lb-request.s.waiting-for-requester | part-way | clear obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |
