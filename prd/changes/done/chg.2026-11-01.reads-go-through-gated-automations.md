---
id: chg.2026-11-01.reads-go-through-gated-automations
kind: change
title: The read test is enforced in gated automations, and then by the roles
status: open
---

# The read test is enforced in gated automations, and then by the roles

## 1. Why

LB-109. Who may read a request was decided on 2026-10-31; where the test runs was left to whoever
owns the tenant's roles. Sujal Aggarwal decided it on 2026-11-01: every read of a request, its
thread, its documents and its comments goes through a gated `Legal Intake` read automation that
tests the signed-in person at the server, and once the screens read only through those, direct
access to the legal objects is taken off every role but legal's. A read-only audit of the app's
roles that day found role permissions cannot express "only the requests I am on", which is why
the row test lives in the automations.

The app side has landed behind empty bindings (`app/src/data/gatedReads.ts`), so behaviour is
unchanged until the automations and their data sources exist. Quotes into `data/intakeRecords.ts`
that the change moved are re-pointed, and two whose lines were rewritten now quote the new line.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.a-read-asks-who-is-reading | changed | part-4-requests/legal-request/00-about.md | decided: gated automations, then roles |
| q.legal-request-read-boundary-mechanism-is-the-platforms-call | changed | part-4-requests/legal-request/00-about.md | answered, option 1 |

## 3. New and changed rows in full

The rows are written in full on their pages; this note lists them by id.

```change
id: chg.2026-11-01.reads-go-through-gated-automations
why: LB-109 — the read test's home is decided: gated automations, then object permissions
decisions: [dec.2026-11-01.reads-go-through-gated-automations]
added: []
changed: [legal-request.r.a-read-asks-who-is-reading, q.legal-request-read-boundary-mechanism-is-the-platforms-call]
removed: []
```
