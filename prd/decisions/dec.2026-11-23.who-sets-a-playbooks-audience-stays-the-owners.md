---
id: dec.2026-11-23.who-sets-a-playbooks-audience-stays-the-owners
kind: decision
title: Who can view a playbook, and its link name, stay the owner's alone — the one thing a Legal Admin does not do on every playbook
status: agreed
---

# Who can view a playbook, and its link name, stay the owner's alone — the one thing a Legal Admin does not do on every playbook

## 1. Question
Who may pick who can view a playbook, and set its link name?

## 2. Choice

```decision
id: dec.2026-11-23.who-sets-a-playbooks-audience-stays-the-owners
question: Who may pick who can view a playbook, and set its link name?
options: [the owner and a Legal Admin, matching who may publish it | the owner alone, so an Admin may publish a playbook but never change who it is shared with | any editor of the playbook]
chosen: the owner alone, so an Admin may publish a playbook but never change who it is shared with
reason: pm:answers.md "leave it as it is today: the owner alone sets who can view a playbook and its link name, and a legal admin who is not the owner does not, though that admin may publish it"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-23
answers: [q.obj-lb-playbook-who-sets-the-audience]
changes: [obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view]
may_change_if: the PM wants an Admin able to fix who a playbook reaches, as they can already publish it
```

## 3. Why
Apoorva Ankit chose this on 2026-11-23, in her own words, "leave it as it is today". It was asked on 2026-11-17 together with who may publish, and only the publishing half was answered then: a Legal Admin may publish any playbook. The audience half stayed open for six days with the code deciding it by default.

**Nothing is built or unbuilt by this.** `obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view` already refuses everyone but the owner, and the rule moves from `unknown` to `today` rather than changing. This is the cheapest of the three options and the only one that needs no work.

**One other rule gains a note, and does not change.** obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook is not in the changes list above, because what an Admin may do is exactly what it already was; only its heading needed a line read against it.

**That heading overstated.** `obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook` says an Admin does every action on every playbook, and lists see, edit, publish, archive and delete. The audience was never in that list, but the heading reads as though it were, so the rule now names this as its one exception. The odd shape left standing is deliberate and worth seeing plainly: an Admin may publish somebody else's playbook to everyone at the workspace, and may not afterwards change who it reaches.

**The widest option was rejected without being asked twice.** Letting any editor set the audience would have given a Contributor on one playbook's chat the power to publish it workspace-wide, since `obj-lb-playbook.c.may-edit` counts a chat's Contributor as an editor.
