---
id: dec.2026-11-12.the-counterparty-list-is-stored-names
kind: decision
title: The counterparty list is a stored list of names only, never removed
status: agreed
---

# The counterparty list is a stored list of names only, never removed

## 1. Question
The details page's Counterparty dropdown offers the company-wide list of counterparties, and a person may type a new name. The first answer made the list the names in use across Repository documents and Intake requests. A later answer said a name stays after its last record is deleted, so the list has to be kept somewhere. What is it?

## 2. Choice

```decision
id: dec.2026-11-12.the-counterparty-list-is-stored-names
question: What is the company-wide counterparty list, and how does a name outlive its last record?
options: [a stored list of names only, with no link to any document or request, fed by every action that sets a counterparty name, and never removed; the names in use, worked out when read, so a name leaves with its last record; the OBJ_lb_counterparty register record]
chosen: a stored list of names only, with no link to any document or request, fed by every action that sets a counterparty name, and never removed
reason: Hitansh Chandra answered in chat on 2026-11-12: pm:request-2026-11-12-repository.md "For now make the list with the Counterparty names present across documents in Repository, playbook and Intake section documents, requests etc"; pm:request-2026-11-12-repository.md "No, it stays"; pm:request-2026-11-12-repository.md "Store names only"; and pm:request-2026-11-12-repository.md "Also if user edits and writes a new name then add that in the list", with pm:request-2026-11-12-repository.md "First try to match, if you find an approximate match then don't create a new one".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: [q.obj-lb-counterparty-is-the-company-wide-list, q.legal-repository-document-counterparty-names-kept-after-delete]
changes: [legal-repository-document.r.the-counterparty-list-is-the-names-in-use, legal-repository-document.f.counterparty, legal-repository-document.r.a-name-outlives-its-records, legal-counterparty-name.r.names-only-never-removed, legal-counterparty-name.r.starts-with-every-name-in-use, legal-counterparty-name.add.r.a-new-name-is-stored-as-saved]
may_change_if: a settings screen groups related legal entities under one parent (feat.repository-list.scope.counterparty-parent-groups)
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). One-way: stored data shape. The list is its own record, legal-counterparty-name, in part-6-vault. It is not OBJ_lb_counterparty, which keeps its not-written row: the person said this part does not own that record. A document keeps its counterparty as text on its own row. The list shows nowhere but the dropdown, and Intake's own Counterparty field does not offer it.
