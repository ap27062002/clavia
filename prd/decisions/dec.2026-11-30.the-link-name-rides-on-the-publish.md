---
id: dec.2026-11-30.the-link-name-rides-on-the-publish
kind: decision
title: The owner's first publish carries the link name, and claims it before any version is written
status: agreed
---

# The owner's first publish carries the link name, and claims it before any version is written

## 1. Question
The automated QA run of 2026-11-28 filed Atlas LB-1299 from the case
qa.flow.playbooks-publish.two-pick-one-name: two owners pressed Publish with one link name at once.
Only one got the name, but the other's playbook was still made live with a version and no link name,
because the Publish dialog published first and sent `set_link_name` after. The book already said a
taken name refuses the publish (obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact);
how the app keeps that promise was not said. The same run filed LB-1356 and LB-1294: a Legal Admin who
is not the owner could set the link name and the audience by a direct call, which
obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view refuses.

## 2. Choice

```decision
id: dec.2026-11-30.the-link-name-rides-on-the-publish
question: How does a first publish claim its link name so that a taken name refuses the whole publish, and who sends the name?
options: [the owner's first publish sends the link name inside the publish call, which claims it before any version is written, and a viewer who is not the owner sends none (recommended); keep publishing first and set_link_name after, and take a lost race back by hand]
chosen: the owner's first publish sends the link name inside the publish call, which claims it before any version is written, and a viewer who is not the owner sends none
reason: Harshal Kotti decided this for engineering on 2026-11-30, on Atlas LB-1299, LB-1356 and LB-1294. the publish automation takes an optional link_name and refuses a taken one before it writes a version, saying "This URL is already taken. Try another slug. Nothing was written."; the playbook edit automation refuses set_link_name and set_audience for every non-owner, Legal Admin included. set_link_name stays only for an owner whose press publishes nothing (a live playbook with no link yet)
door: two-way
decided_by: engineering
date: 2026-11-30
answers: []
changes: [obj-lb-playbook.set-link-name.t.available, obj-lb-playbook.set-link-name.t.taken, obj-lb-playbook.set-link-name.t.copy-waits, obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact, obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link, obj-lb-playbook.set-link-name.r.the-link-name-is-set-once, obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view]
may_change_if: the link name gets its own claim step that holds the name before the publish, or the PM lets a Legal Admin name the link
```

## 3. Why
What the person sees and what is stored do not change: the rules already said a taken name refuses
the publish and only the owner names the link. Only the order of the writes changes, so the promise
holds under a race; it is undone by a code change with no loss. Who may set the link name is the PM's
answer of 2026-11-23 (q.obj-lb-playbook-who-sets-the-audience), not decided here.
