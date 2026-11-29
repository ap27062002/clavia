---
id: dec.2026-11-30.the-server-refuses-a-legal-admin-on-who-can-view
kind: decision
title: The server refuses anyone but the owner, a Legal Admin included, who sets who can view a playbook or its link name
status: agreed
---

# The server refuses anyone but the owner, a Legal Admin included, who sets who can view a playbook or its link name

## 1. Question
The PM decided on 2026-11-23 that only the owner sets who can view a playbook and its link name, and
that a Legal Admin who is not the owner does not (dec.2026-11-23.who-sets-a-playbooks-audience-stays-the-owners).
The screen followed it, but the QA run of 2026-11-28 found a Legal Admin's direct call still answered
Saved (Atlas LB-1294, LB-1344, LB-1356): `LB | playbook.edit` let a Legal Admin in as an editor and
then let every editor's `set_audience` and `set_link_name` through. Engineering had to say how the
server refuses, and with what words.

## 2. Choice

```decision
id: dec.2026-11-30.the-server-refuses-a-legal-admin-on-who-can-view
question: How does the server hold the PM's rule that only the owner sets who can view a playbook and its link name?
options: [the playbook edit automation refuses set_audience and set_link_name from anyone who is not the owner, a Legal Admin included, writes nothing, and says Refused: Only the owner of this playbook can change who can view it or its link name. Nothing was written. (recommended); leave the server open and rely on the screen hiding the controls]
chosen: the playbook edit automation refuses set_audience and set_link_name from anyone who is not the owner, a Legal Admin included, writes nothing, and says Refused: Only the owner of this playbook can change who can view it or its link name. Nothing was written.
reason: Harshal Kotti decided this for engineering on 2026-11-30, on Atlas LB-1294 ("refuse the who can view change from anyone but the owner. Refuse a link name change the same way, Admins included. Store nothing when it refuses."), built with LB-1344 and LB-1356. It builds the PM's answer pm:answers.md "leave it as it is today: the owner alone sets who can view a playbook and its link name, and a legal admin who is not the owner does not, though that admin may publish it"; the earlier first-link-name exception for a Legal Admin is removed. Built and deployed on QA the same day
door: one-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: []
changes: [obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view]
may_change_if: the PM lets a Legal Admin set who can view a playbook they do not own
```

## 3. Why
This is a permission, so a person decides it; the PM already did, and this page only records how the
server holds it. A Legal Admin who publishes someone else's first playbook now goes live with no link
name stored, because the dialog's `set_link_name` after the publish is refused; the dialog's half is
Atlas LB-1299's app change, not this one.
