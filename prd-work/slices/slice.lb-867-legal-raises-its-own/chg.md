---
id: chg.2026-11-17.lb-867-legal-raises-its-own
kind: change
title: A request somebody on the legal team raises is theirs, and is not routed
slice: slice.lb-867-legal-raises-its-own
status: open
---

# A request somebody on the legal team raises is theirs, and is not routed

## 1. Why
LB-867: every request was routed, so a lawyer's own request could wait in Unassigned (t.01, t.02).
The PM ruled the raiser holds it, whoever the submitter is, and routing leaves it entirely alone
(pm:answers.md "the person who raised it gets it if they are from legal team"; "routing leaves a
request legal raised entirely alone"). The gated Create Request checks the caller's teams and, for
the Legal team, writes the owner and skips Route Request. The confirmation reads the owner from the
stored row when routing did not run.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | the raiser on the Legal team owns it, whoever the submitter is; why: request |
| legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | decided: no routing rule runs; why: request |
| q.legal-intake-settings-create-request-what-else-routing-gives-a-legal-raised-request | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | answered; why: request |
| q.legal-intake-settings-create-request-a-legal-member-files-for-somebody-else | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | answered; why: request |
| legal-intake-settings.legal-intake-create-request.x.a-legal-admin-files-for-a-business-person | added | part-9-settings/legal-intake-settings/legal-intake-create-request.md | the example for filing on somebody's behalf; why: request |
| proof.legal-intake-a-lawyer-raises-her-own-request-and-holds-it | added | proofs.md | why: t.01, t.02, t.04 |
| proof.legal-intake-a-legal-admin-filing-for-a-business-person-holds-it | added | proofs.md | why: t.02 |
| proof.legal-intake-a-request-legal-raises-is-not-routed | added | proofs.md | why: t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-17.lb-867-legal-raises-its-own
why: Every request was routed, so a request somebody on the legal team raised could wait in Unassigned or go to somebody else
decisions: []
added: [legal-intake-settings.legal-intake-create-request.x.a-legal-admin-files-for-a-business-person, proof.legal-intake-a-lawyer-raises-her-own-request-and-holds-it, proof.legal-intake-a-legal-admin-filing-for-a-business-person-holds-it, proof.legal-intake-a-request-legal-raises-is-not-routed]
changed: [legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once, legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing, q.legal-intake-settings-create-request-what-else-routing-gives-a-legal-raised-request, q.legal-intake-settings-create-request-a-legal-member-files-for-somebody-else]
removed: []
```

The rows read as they are now written on their pages.
