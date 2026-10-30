---
id: kind.legal-document-kind
kind: kinds
title: Kinds of document on a request
of: legal_document.kind
closed: yes
status: draft
---

# Kinds of document on a request

## 1. What the list is
The two kinds of thing a document row on a request can be: a document, or a comparison of two
versions of one. The value is stored in `kind`.

It decides one behaviour, and that behaviour is a refusal: a comparison takes no new version, and
the automation that adds a version says so in its own words
(`be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1088 "a comparison is read-only: it takes no new version"`).
A comparison is also left out when the automations look for the request's real paper.

The list is closed by the write itself. Every automation that creates a document row coerces the
value to one of the two, so there is nothing to refuse
(`be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1571 "kind: str(p.kind) == 'comparison' ? 'comparison' : 'document'"`).

**Documents came back into scope on 2026-10-30** under dec.2026-10-30.intake-documents-back-in, which replaced the decision that had put them out, and the seven
automations that write this table are still recorded as not-written rows on the features page, each saying its page is owed. The table is
written all the same — the create automation adds a document row per attachment — so the list is
recorded here rather than left out, and every row below names the automation that writes it in its
source instead of an action id.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-document-kind.document | `document` | Document | built | n/a: a stored value starts no action, and the document actions that write it are not-written rows on the features page whose pages are owed under dec.2026-10-30.intake-documents-back-in | n/a: the row's request id and its editor are fields of the document record, whose page this change note adds | no | n/a: a document kind is not a trigger | be:entities/ENTITY_TYPE/legal_document_4.json:82 "document" · be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json:730 "kind: 'document'" |
| kind.legal-document-kind.comparison | `comparison` | Comparison | built | n/a: a stored value starts no action, and the document actions that write it are not-written rows on the features page whose pages are owed under dec.2026-10-30.intake-documents-back-in | n/a: the row's request id and the two versions it compares are fields of the document record, whose page this change note adds | no | n/a: a document kind is not a trigger | be:entities/ENTITY_TYPE/legal_document_4.json:86 "comparison" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1088 "a comparison is read-only: it takes no new version" |

## 3. Open questions
None about the values. Whether the documents feature is in scope was settled on 2026-10-30 by
dec.2026-10-30.intake-documents-back-in, which replaced the decision of 2026-10-28 and brought documents back in; the seven action pages
are owed by a pass of their own.
