---
id: kind.legal-request-paper
kind: kinds
title: Whose paper a legal request is on
of: legal_request.paper
closed: yes
status: draft
---

# Whose paper a legal request is on

## 1. What the list is
The closed list of whose template the work starts from. The value is stored on a request in `paper`, and their paper sends a request down the review path. Its two values come from the pick list of `paper` in `legal_request_1.json`, read by hand since the inventory lists no `paper` values.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-paper.ours | `ours` | Ours | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:589 "ours" |
| kind.legal-request-paper.theirs | `theirs` | Theirs | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:593 "theirs" |

## 3. Open questions
None: the list is closed: the store declares every value in its pick list.
