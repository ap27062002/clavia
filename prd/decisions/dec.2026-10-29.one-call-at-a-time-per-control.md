---
id: dec.2026-10-29.one-call-at-a-time-per-control
kind: decision
title: Each Intake control runs one call at a time, and a second press while it runs is dropped
status: agreed
---

# Each Intake control runs one call at a time, and a second press while it runs is dropped

## 1. Question
Every write from an Intake screen leaves the browser and takes time. What the screen did with a second
press meanwhile differed from control to control: Add a stakeholder made the whole sub-form go dead, Submit and
the requester view's Send turned the button off and tested the flag in the handler, Follow, Assign, the
status control and Check again turned their own button off but tested nothing in the handler, Re-route
turned nothing off and tested in the handler, and Mark as Completed on a list row did nothing at all. The
request page's composer turned its send button off but left the box and Enter live, so Enter pressed
during a post sent the same words twice. What should a screen do with new input while its own call is
still running?

## 2. Choice

```decision
id: dec.2026-10-29.one-call-at-a-time-per-control
question: What should an Intake screen, and a composer, do with a second press while its own call is still running?
options: [each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice; the whole record goes dead while any write on it runs, and the screen shows one busy state rather than each control showing its own; new input is held and sent when the call ends, so nothing a person did is lost and nothing is sent twice; nothing changes: a second press starts a second call, and the automations are left to make a repeat harmless]
chosen: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice
reason: the option both questions mark recommended, taken as the brief for LB-127 says for a two-way door. The flag the handler tests is set before the call starts, not read from the next render, because two presses inside one frame both read a render-time flag as clear. For the composer the matching option of q.obj-lb-request-activity-input-while-a-call-runs is taken too: the box and Enter go dead with the button while the post runs, and the handler tests the flag, so one press is one row.
door: two-way
decided_by: build agent for LB-127 (delegated by Sujal Aggarwal, 2026-10-29); step: recommended
date: 2026-10-29
answers: [q.obj-lb-request-input-while-a-call-runs, q.obj-lb-request-activity-input-while-a-call-runs]
changes: [legal-activity.legal-intake-update-field.k.input-while-busy, legal-request.delete.k.input-while-busy]
door_tests:
- stored data: no, nothing new is stored; a second call that is dropped writes nothing
- people part way: no, nobody's state changes; a press is dropped before it leaves the browser
- deletes data: no
- sends to real people: no; it can only prevent a duplicate reply reaching a requester, never add one
- money: no
- law or privacy: no
- permissions: no, the same people may press the same controls
may_change_if: people say a dropped press loses work they expected to be queued
```

## 3. Why
The recommended option keeps what each control already shows and closes the one hole the five
behaviours share: a press that reaches the handler while the call runs. It is a screen-only change and
can be undone by taking the gate out again, so it is a two-way door.

Built in LB-127 as one helper, `app/src/clavia/shared/oneAtATime.ts`, used by Add a stakeholder, Submit,
the requester view's Send, Follow, Assign, the status move (the status menu and a list row's Mark as
Completed share it), Check again, Re-route and the request page's composer. The composer's box is
read-only and its reply/note switch is off while a post runs.
