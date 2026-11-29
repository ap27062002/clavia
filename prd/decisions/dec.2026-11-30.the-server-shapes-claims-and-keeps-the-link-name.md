---
id: dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name
kind: decision
title: The server shapes a link name, claims it before a first publish writes the version, and never replaces a stored one
status: agreed
---

# The server shapes a link name, claims it before a first publish writes the version, and never replaces a stored one

## 1. Question
The QA run of 2026-11-28 filed three link name faults on the server: a direct call stored a name with
capitals and spaces (Atlas LB-1176), a second call replaced a stored name (LB-1175), and of two owners
who picked one name at once the loser was still made live, with a version and no name (LB-1299). The
book already decided the shape, that a name is set once, and that only one of two gets a name; it did
not say how the server holds each.

## 2. Choice

```decision
id: dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name
question: How does the server hold the link name rules for a direct call and for two owners at once?
options: [set_link_name shapes the name as the browser does (lower case, every run of other characters one dash, no dash at either end, at most 40) and stores that; once a name is stored a different one is refused and nothing is written, while the same name again answers ok; a first publish sent with a link name checks it, claims it and checks again before it writes the version, and when another playbook holds it writes no version, keeps the draft and says This URL is already taken. Try another slug. (recommended) | refuse a name outside the shape instead of shaping it, and keep claiming the name after the publish]
chosen: set_link_name shapes the name as the browser does (lower case, every run of other characters one dash, no dash at either end, at most 40) and stores that; once a name is stored a different one is refused and nothing is written, while the same name again answers ok; a first publish sent with a link name checks it, claims it and checks again before it writes the version, and when another playbook holds it writes no version, keeps the draft and says This URL is already taken. Try another slug.
reason: Harshal Kotti decided this for engineering on 2026-11-30, on Atlas LB-1176 ("clean the name before saving it"), LB-1175 ("refuses a different name when unique_name is already stored. When it refuses, it writes nothing. The same name sent again answers fine.") and LB-1299 ("claims the link name before it writes the version. If the name is taken, write no version and keep the draft."). Shaping and not refusing follows pm:answers.md "the server does the same small things the browser does today". Built and deployed on QA the same day in the playbook edit and publish automations
door: one-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: []
changes: [obj-lb-playbook.set-link-name.r.the-link-name-shape, obj-lb-playbook.set-link-name.r.the-link-name-is-set-once, obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact]
may_change_if: the link name must be unique across every kind of artifact on the server, or the PM wants an outside-the-shape name refused
```

## 3. Why
A stored name is what readers' copied links point at, so it is stored data and a person decides it.
Publish takes the name as an optional `link_name` input; without it a publish behaves as before. Until
the Publish dialog sends it on a first publish (the app half of Atlas LB-1299, in its own pull
request), the dialog still claims the name after the publish, so the race is closed on the server
only. A claim stays on a draft when the version write fails twice after it.
