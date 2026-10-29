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
The closed list of what a document row is: a document, or a comparison of two versions. The value is stored on a document in `kind`, whose pick list declares both. Documents are out of this run (dec.2026-10-28.intake-documents-out).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-document-kind.document | `document` | Document | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_document_4.json:82 "document" |
| kind.legal-document-kind.comparison | `comparison` | Comparison | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_document_4.json:86 "comparison" |

## 3. Open questions
None: the list is closed: the store declares every value in its pick list.
