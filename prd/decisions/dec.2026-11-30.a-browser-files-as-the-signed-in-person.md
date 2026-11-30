---
id: dec.2026-11-30.a-browser-files-as-the-signed-in-person
kind: decision
title: A submitter name and email sent by the caller are kept only on a channel call; a browser call is filed as the signed-in person
status: agreed
---

# A submitter name and email sent by the caller are kept only on a channel call; a browser call is filed as the signed-in person

## 1. Question
The gated submit passed the caller's own `submitterName` and `submitterEmail` on to Create Request,
which stored them over the signed-in person's name. So a browser call could file a request in another
person's name (Atlas LB-1140, LB-1141). Whose name and email does a request get?

## 2. Choice

```decision
id: dec.2026-11-30.a-browser-files-as-the-signed-in-person
slice: slice.lb-1157-gated-submit-and-route-fixes
question: Whose name and email does the gated submit pass on as the submitter?
options: [the caller's words only when the run resolved the caller as a channel call, else the signed-in person's own name and contact email; the caller's words whenever they are sent, as before; refuse any call that sends a submitter name or email from a browser]
chosen: the caller's words only when the run resolved the caller as a channel call, else the signed-in person's own name and contact email
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1140. The book already refuses a caller who files for somebody who is not themselves (legal-intake-settings.legal-intake-create-request.r.the-run-resolves-who-is-calling-and-refuses-a-stranger), and a channel's sender is the one case where the run files for somebody else on purpose. Built and deployed on QA on 2026-11-30 (Create Request (gated) v74): test run 6b0c925da101da58109cfff6 (RQ-2749) sent submitterName 'Dan Spoofed' from a browser call and the request was filed as the signed-in person.
door: one-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: []
changes: [legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person]
door_tests:
- stored data: no, the submitter field keeps its shape; only whose name goes in it on a browser call changes
- people part way: no, requests already made keep their submitter
- deletes data: no, nothing is removed
- sends to real people: no, no message goes out
- money: no, nothing is charged
- law or privacy: no, it stops a browser naming another person; nobody gains sight of anything
- permissions: yes, who may file in another person's name is a permission; engineering (Harshal Kotti) decided to file every browser call as the signed-in person, which also stops a legal admin filing for a business person, so q.legal-intake-settings-create-request-a-legal-admin-files-in-another-name asks the PM whether anyone is allowed
may_change_if: a browser screen is built that files for somebody else on purpose, such as a legal admin filing for a business person
```

## 3. Why
Who a request is filed as is a permission door, so one-way, and a person decided it. The PM's rule refuses a
caller who files for somebody else unless that caller is allowed; the build does not refuse, and allows nobody:
it files the call as the caller. That stops a legal admin filing for a business person, which
proof.legal-intake-a-legal-admin-filing-for-a-business-person-holds-it still expects, so that row fails on QA
until the PM answers q.legal-intake-settings-create-request-a-legal-admin-files-in-another-name.
Left as it was: the user key sent on a call that is not a channel call is still passed on by the run
(`submitterUserId`), which this decision does not cover; Create Request itself is unchanged.
