---
id: kind.legal-document-kind
kind: kinds
title: Legal document kinds
of: legal_document.kind
closed: yes
status: draft
---

# Legal document kinds

## 1. What the list is
The closed list of what a document row is: a document, or a comparison of two versions. The value is stored on a document in `kind`, whose pick list declares both.

Until 2026-11-04 it decided one behaviour: the automation that adds a version refused a comparison one. The PM ruled the other way: a comparison takes new versions like any document (legal-document.add.r.a-comparison-takes-new-versions, answering q.legal-document-comparisons-stay-editable), and since 2026-11-05 (LB-480) the code agrees: nothing refuses a comparison a new version, a new comparison gets an editable doc of its own, and it is compared like any version (`be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json "a comparison is compared like any version once it has text"`). The stored value decides nothing about editing. A comparison is still left out when the automations look for the request's real paper.

The list is closed by the write itself. Every automation that creates a document row coerces the value to one of the two, so there is nothing to refuse (`be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json "kind: str(p.kind) == 'comparison' ? 'comparison' : 'document'"`).

**Documents are in scope again** under dec.2026-10-30.intake-documents-back-in. [overview.md](../part-0-front/overview.md) is where that stands, and it is not restated here. What it means for this page: the automations that write this table are still recorded as not-written rows on the features page, each saying its page is owed, so every row below names the automation that writes it in its source instead of an action id.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-document-kind.document | `document` | Document | built | n/a: a stored value calls nothing, and the document actions that write it are not-written rows on the features page whose pages are owed under dec.2026-10-30.intake-documents-back-in | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_document_14.json "document" · be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json "kind: 'document'" |
| kind.legal-document-kind.comparison | `comparison` | Comparison | built | n/a: a stored value calls nothing, and the document actions that write it are not-written rows on the features page whose pages are owed under dec.2026-10-30.intake-documents-back-in | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_document_14.json "comparison" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json "kind: str(p.kind) == 'comparison' ? 'comparison' : 'document'" |

## 3. Open questions
None: the list is closed: the store declares every value in its pick list. Whether the documents feature is in scope was settled on 2026-10-30 by dec.2026-10-30.intake-documents-back-in, and the document action pages are owed by a pass of their own.
