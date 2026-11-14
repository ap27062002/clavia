---
id: dec.2026-11-14.repository-reads-go-through-gated-automations
kind: decision
title: Repository reads and writes go through gated automations too, then the roles take direct access away
status: agreed
---

# Repository reads and writes go through gated automations too, then the roles take direct access away

## 1. Question
[legal-repository-document.r.only-legal-roles-use-the-repository](../part-6-vault/legal-repository-document/00-about.md)
hides the Repository from a Non-legal role in the rail; [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md)
says the check also runs at the server, on every read and write of a document, a custom field or an
import. How that server check is built was left open: the objects' own permissions, hiding in the
browser only, or the gated-automation shape already chosen for the request, activity, document and
comment objects in [dec.2026-11-01.reads-go-through-gated-automations](dec.2026-11-01.reads-go-through-gated-automations.md).

## 2. Choice

```decision
id: dec.2026-11-14.repository-reads-go-through-gated-automations
question: How is "Legal roles only" enforced at the server for legal_repository_document, legal_counterparty_name and legal_repository_import?
options: [as dec.2026-11-01.reads-go-through-gated-automations option 1: every read and write goes through a gated automation, and the objects are taken off Non-legal roles; the objects' own role permissions only; hidden in the browser only, for now]
chosen: as dec.2026-11-01.reads-go-through-gated-automations option 1: every read and write goes through a gated automation, and the objects are taken off Non-legal roles
reason: pm:answers.md "as dec.2026-11-01.reads-go-through-gated-automations option 1: every read and write goes through a gated automation, and the objects are taken off Non-legal roles"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-14
answers: [q.legal-repository-document-reads-are-gated]
changes: [legal-repository-document.r.every-call-is-checked-at-the-server]
may_change_if: the platform gains record-level read rules on objects, which could replace the automations
```

## 3. Why

This repeats the shape already agreed for `legal_request`, `legal_activity`, `legal_document` and
`legal_comment` in dec.2026-11-01.reads-go-through-gated-automations, so the Repository's objects
(`legal_repository_document`, `legal_counterparty_name`, `legal_repository_import`) are checked the
same way instead of a second mechanism: every read and write of a document, a custom field or an
import goes through a gated Legal Intake automation, and only once that ships are the objects taken
off every role but Legal's.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
